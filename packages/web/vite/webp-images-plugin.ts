import { promises as fs } from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";

// Builds compact WebP copies of selected public/ images (PNG/JPEG masters).
// Sources stay in public/ as masters; the build output gets only the WebP file
// and the source copy is removed from dist so it is never served.
// The dev server converts the same files on request.

type Job = {
  source: string; // path under public/
  output: string; // path under public/ (and dist/)
  width?: number; // max width in px; omitted = keep original size
  quality: number;
};

const JOBS: Job[] = [
  { source: "images/ashton-red.png", output: "images/ashton-red.webp", quality: 70 },
  { source: "images/ashton-white.png", output: "images/ashton-white.webp", quality: 70 },
  { source: "images/mcgregor-red.png", output: "images/mcgregor-red.webp", quality: 70 },
  { source: "images/mcgregor-white.png", output: "images/mcgregor-white.webp", quality: 70 },
  { source: "images/brand-logo.png", output: "images/brand-logo.webp", width: 400, quality: 75 },
  { source: "images/red-bottle.png", output: "images/red-bottle.webp", quality: 90 },
  { source: "images/red-can.png", output: "images/red-can.webp", quality: 90 },
  { source: "images/celebration.jpg", output: "images/celebration.webp", quality: 85 },
  { source: "images/celebration.jpg", output: "images/celebration-1024.webp", width: 1024, quality: 85 },
  { source: "images/celebration.jpg", output: "images/celebration-640.webp", width: 640, quality: 85 },
];

async function convert(publicDir: string, job: Job): Promise<Buffer> {
  const sharp = (await import("sharp")).default;
  sharp.concurrency(1);
  sharp.cache(false);
  let pipeline = sharp(path.join(publicDir, job.source), { failOn: "none" });
  if (job.width) pipeline = pipeline.resize({ width: job.width, withoutEnlargement: true });
  return pipeline.webp({ quality: job.quality, effort: 6 }).toBuffer();
}

export default function webpImagesPlugin(): Plugin {
  let config: ResolvedConfig;
  const devCache = new Map<string, Buffer>();

  return {
    name: "webp-images-plugin",
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const publicDir = config.publicDir || path.resolve(config.root, "public");
      const outDir = path.resolve(config.root, config.build.outDir);
      for (const job of JOBS) {
        const dest = path.join(outDir, job.output);
        await fs.mkdir(path.dirname(dest), { recursive: true });
        const buffer = await convert(publicDir, job);
        await fs.writeFile(dest, buffer);
        // Never serve the large PNG source; only the WebP copy.
        await fs.rm(path.join(outDir, job.source), { force: true });
        const source = await fs.stat(path.join(publicDir, job.source)).catch(() => null);
        const saved = source ? Math.round((1 - buffer.length / source.size) * 100) : 0;
        config.logger.info(
          `[webp-images] ${job.output}: ${(buffer.length / 1024).toFixed(1)}KB` +
            (source ? ` (${saved}% smaller than PNG)` : ""),
        );
      }
    },
    configureServer(server) {
      const publicDir = config.publicDir || path.resolve(config.root, "public");
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url || "").split("?")[0].replace(/^\//, "");
        const job = JOBS.find((j) => j.output === urlPath);
        if (!job) return next();
        const cached = devCache.get(job.output);
        if (cached) {
          res.setHeader("Content-Type", "image/webp");
          res.end(cached);
          return;
        }
        convert(publicDir, job)
          .then((buffer) => {
            devCache.set(job.output, buffer);
            res.setHeader("Content-Type", "image/webp");
            res.end(buffer);
          })
          .catch(next);
      });
    },
  };
}

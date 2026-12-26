import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import Index from "./pages/index";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";
import "./footer-map.css";
import "./estimator.css";
import "./hero-collection.css";

// The home page loads with the main bundle. Other pages load on demand so the
// home page does not parse code it never runs.
const Legal = lazy(() => import("./pages/legal"));
const Weddings = lazy(() => import("./pages/weddings"));
const Faq = lazy(() => import("./pages/faq"));
const Recipes = lazy(() => import("./pages/recipes"));
const About = lazy(() => import("./pages/about"));
const NotFound = lazy(() => import("./pages/not-found"));

function App() {
  return (
    <Provider>
      <Suspense fallback={null}>
        <Switch>
          <Route path="/">
            <Index />
          </Route>
          <Route path="/weddings-events">
            <Weddings />
          </Route>
          <Route path="/faq">
            <Faq />
          </Route>
          <Route path="/recipes-and-pairings">
            <Recipes />
          </Route>
          <Route path="/about">
            <About />
          </Route>
          <Route path="/terms-of-service">
            <Legal kind="terms" />
          </Route>
          <Route path="/shipping-policy">
            <Legal kind="shipping" />
          </Route>
          <Route path="/returns-and-refunds">
            <Legal kind="returns" />
          </Route>
          <Route path="/privacy-policy">
            <Legal kind="privacy" />
          </Route>
          <Route>
            <NotFound />
          </Route>
        </Switch>
      </Suspense>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
    </Provider>
  );
}

export default App;

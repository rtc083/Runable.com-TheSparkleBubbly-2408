import { useMutation } from "@tanstack/react-query";
import type { client } from "../lib/api";

// Loading the oRPC client on demand keeps it out of the entry bundle.
type SubscribeInput = Parameters<typeof client.leads.subscribe>[0];
type ContactInput = Parameters<typeof client.leads.contact>[0];

export const useSubscribe = () =>
  useMutation({
    mutationFn: async (input: SubscribeInput) =>
      (await import("../lib/api")).client.leads.subscribe(input),
  });

export const useContact = () =>
  useMutation({
    mutationFn: async (input: ContactInput) =>
      (await import("../lib/api")).client.leads.contact(input),
  });

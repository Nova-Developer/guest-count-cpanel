import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// Runtime base path used by client-side routing. Matches Vite `base` without trailing slash.
export const BASE_PATH = import.meta.env.VITE_CPANEL_BUILD === 'true' ? '/Banquet-Pax-Count' : '/';

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};

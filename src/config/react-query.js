import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // useQuery uchun
      staleTime: 1000 * 60, // 1 minut
      gcTime: 1000 * 60 * 5, // cache qancha vaqt saqlansin
      refetchOnWindowFocus: false,
      retry: 1,
      retryDelay: 1000,
    },
    mutations: {
      // useMutation uchun
      retry: 0,
    },
  },
});

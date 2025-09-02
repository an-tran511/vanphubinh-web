import { MutationCache, QueryClient, matchQuery } from "@tanstack/react-query";

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: true,
			staleTime: 10000,
		},
	},
	mutationCache: new MutationCache({
		onSuccess: (_data, _variables, _context, mutation) => {
			queryClient.invalidateQueries({
				predicate: (query) =>
					(mutation.meta?.invalidates as Array<string> | undefined)?.some(
						(queryKey: string) => matchQuery({ queryKey: [queryKey] }, query),
					) ?? true,
			});
		},
	}),
});

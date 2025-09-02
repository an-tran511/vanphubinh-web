import { createAPIClient } from "@/api";
import { queryClient } from "@/libs/query-client";
import { requestFn } from "@openapi-qraft/react";

export const qraft = createAPIClient({
	requestFn,
	queryClient,
	baseUrl: "/api",
});

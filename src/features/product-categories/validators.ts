import { number, object, optional, string } from "valibot";

export const ListProductCategoriesParamsSchema = object({
	page: optional(number(), 1),
	per_page: optional(number(), 30),
	search: optional(string(), ""),
});

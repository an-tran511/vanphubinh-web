import { minLength, number, object, optional, pipe, string } from "valibot";

export const ListUomsParamsSchema = object({
	page: optional(number(), 1),
	per_page: optional(number(), 30),
	search: optional(string(), ""),
});

export const CreateUnitSchema = object({
	name: pipe(string(), minLength(1, "Tên đơn vị tính không được để trống")),
});

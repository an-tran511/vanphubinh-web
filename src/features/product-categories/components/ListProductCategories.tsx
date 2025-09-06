import { DataTable } from "@/components/ui/DataTable";
import { qraft } from "@/libs/qraft";
import { generatePagination } from "@/libs/utils";
import { getRouteApi, useNavigate } from "@tanstack/react-router";

const productCategoriesRouteApi = getRouteApi(
	"/_layout/products/product_categories/",
);

export const ListProductCategories = () => {
	const navigate = useNavigate({ from: "/products/product_categories" });
	const queryParams = productCategoriesRouteApi.useSearch();
	const { data: productCategories, isPending } =
		qraft.productCategories.listProductCategories.useQuery({
			query: queryParams,
		});

	const pagination = generatePagination({
		navigate,
		isPending,
		meta: productCategories?.meta,
	});
	return (
		<>
			<DataTable
				data={productCategories?.data ?? []}
				isPending={isPending}
				columns={[{ header: "Tên", accessorKey: "name" }]}
				pagination={pagination}
			/>
		</>
	);
};

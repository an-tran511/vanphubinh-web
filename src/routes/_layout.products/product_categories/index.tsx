import { ListProductCategories } from "@/features/product-categories/components/ListProductCategories";
import { ListProductCategoriesParamsSchema } from "@/features/product-categories/validators";
import { Card, Text } from "@mantine/core";
import { createFileRoute, retainSearchParams } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/products/product_categories/")({
	component: RouteComponent,
	validateSearch: ListProductCategoriesParamsSchema,
	search: {
		middlewares: [retainSearchParams(["page", "per_page", "search"])],
	},
	loaderDeps: ({ search }) => search,
	loader: ({ context: { qraft }, deps }) =>
		qraft.productCategories.listProductCategories.ensureQueryData({
			parameters: {
				query: deps,
			},
		}),
});

function RouteComponent() {
	return (
		<Card
			withBorder
			shadow="xs"
			padding="0"
			className="h-[calc(100vh-var(--app-shell-header-height,0px)-var(--app-shell-footer-height,0px)-var(--app-shell-padding)*2)]"
		>
			<div className="flex items-center justify-between px-10 py-2 border-b border-gray-200">
				<Text size="sm" fw={600}>
					Danh mục sản phẩm
				</Text>
			</div>
			<ListProductCategories />
		</Card>
	);
}

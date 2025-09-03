import { ListUnits } from "@/features/units/components/ListUnits";
import { ListUomsParamsSchema } from "@/features/units/validators";
import { Button, Card, Text } from "@mantine/core";
import { createFileRoute, retainSearchParams } from "@tanstack/react-router";
import { Plus } from "iconoir-react";

export const Route = createFileRoute("/_layout/inventory/units/")({
	component: RouteComponent,
	validateSearch: ListUomsParamsSchema,
	search: {
		middlewares: [retainSearchParams(["page", "per_page", "search"])],
	},
	loaderDeps: ({ search }) => search,
	loader: ({ context: { qraft }, deps }) =>
		qraft.units.listUnits.ensureQueryData({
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
					Đơn vị tính
				</Text>
				<Button size="compact-sm" leftSection={<Plus fontSize={10} />}>
					Tạo
				</Button>
			</div>
			<ListUnits />
		</Card>
	);
}

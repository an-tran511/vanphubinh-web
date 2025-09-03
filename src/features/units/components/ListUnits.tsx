import { DataTable } from "@/components/ui/DataTable";
import { qraft } from "@/libs/qraft";
import { generatePagination } from "@/libs/utils";
import { getRouteApi, useNavigate } from "@tanstack/react-router";

const uomListRouteApi = getRouteApi("/_layout/inventory/units/");

export const ListUnits = () => {
	const navigate = useNavigate({ from: "/inventory/units" });
	const queryParams = uomListRouteApi.useSearch();
	const { data: units, isPending } = qraft.units.listUnits.useQuery({
		query: queryParams,
	});

	const pagination = generatePagination({
		navigate,
		isPending,
		meta: units?.meta,
	});
	return (
		<>
			<DataTable
				data={units?.data ?? []}
				isPending={isPending}
				columns={[{ header: "Tên", accessorKey: "name" }]}
				pagination={pagination}
			/>
		</>
	);
};

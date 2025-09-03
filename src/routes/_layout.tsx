import { AppShell } from "@mantine/core";
import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<AppShell
			navbar={{
				width: 235,
				breakpoint: "sm",
			}}
			padding="sm"
			bg="gray.0"
		>
			<AppShell.Navbar bg="gray.0" className="border-none" />

			<AppShell.Main>
				<Outlet />
			</AppShell.Main>
		</AppShell>
	);
}

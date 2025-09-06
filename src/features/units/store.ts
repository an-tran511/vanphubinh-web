import { createStore } from "@xstate/store";

export const createUnitModalStore = createStore({
	context: {
		opened: false,
	},
	on: {
		open: (context) => ({
			...context,
			opened: true,
		}),
		close: (context) => ({
			...context,
			opened: false,
		}),
	},
});

import TextInput from "@/components/form/TextInput";
import { createFormHook } from "@tanstack/react-form";
import { fieldContext, formContext } from "./form-context";

export const { useAppForm, withForm } = createFormHook({
	fieldComponents: {
		TextInput,
	},
	formComponents: {},
	fieldContext,
	formContext,
});

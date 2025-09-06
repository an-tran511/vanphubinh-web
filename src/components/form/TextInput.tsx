import { useFieldContext } from "@/libs/form-context";
import { TextInput as $TextInput } from "@mantine/core";
import type { TextInputProps } from "@mantine/core";
import { useStore } from "@tanstack/react-form";

export default function TextInput(
	props: Omit<TextInputProps, "value" | "defaultValue">,
) {
	const field = useFieldContext<string>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<$TextInput
			value={field.state.value}
			error={errors[0]?.message}
			onChange={(e) => field.handleChange(e.target.value)}
			{...props}
		/>
	);
}

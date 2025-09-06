import { createUnitModalStore } from "@/features/units/store";
import { CreateUnitSchema } from "@/features/units/validators";
import { useAppForm } from "@/libs/form";
import { qraft } from "@/libs/qraft";
import { Button } from "@mantine/core";
import { toast } from "sonner";

export function CreateUnitForm() {
	const { mutate } = qraft.units.createUnit.useMutation();

	const form = useAppForm({
		defaultValues: {
			name: "",
		},
		onSubmit: ({ value }) => {
			mutate(
				{ body: value },
				{
					onSuccess: () => {
						toast.success("Tạo đơn vị tính thành công");
						createUnitModalStore.trigger.close();
					},
					onError: () => {
						toast.error("Tạo đơn vị tính thất bại");
					},
				},
			);
		},
		validators: {
			onBlur: CreateUnitSchema,
		},
	});

	return (
		<form
			className="grid grid-cols-[max-content_1fr] items-baseline gap-x-4 gap-y-3"
			onSubmit={(e) => {
				e.preventDefault();
				form.handleSubmit();
			}}
		>
			{/* Input: Tên */}
			<label htmlFor="name" className="truncate text-sm font-medium">
				Tên<span className="text-red-500">*</span>
			</label>
			<form.AppField name="name">
				{(field) => (
					<field.TextInput
						id={field.name}
						placeholder="Nhập tên đơn vị tính"
						variant="underline"
					/>
				)}
			</form.AppField>

			{/* Submit row */}
			<div className="col-span-2 flex justify-end">
				<form.Subscribe selector={(state) => state.isSubmitting}>
					{(isSubmitting) => (
						<Button type="submit" loading={isSubmitting}>
							Tạo
						</Button>
					)}
				</form.Subscribe>
			</div>
		</form>
	);
}

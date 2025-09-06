import buttonClasses from "@/components/ui/Button/Button.module.css";
import inputClasses from "@/components/ui/Input/Input.module.css";
import { Button, TextInput, createTheme, rem } from "@mantine/core";

const theme = createTheme({
	colors: {
		deepBlue: [
			"#eef3ff",
			"#dce4f5",
			"#b9c7e2",
			"#94a8d0",
			"#748dc1",
			"#5f7cb8",
			"#5474b4",
			"#44639f",
			"#39588f",
			"#2d4b81",
		],
	},
	primaryColor: "deepBlue",
	components: {
		Button: Button.extend({
			classNames: buttonClasses,
			defaultProps: {
				size: "sm",
			},
			vars: (_, props) => {
				if (
					props.size === "compact-sm" ||
					props.size === "compact-xs" ||
					props.size === "compact-md" ||
					props.size === "compact-lg"
				) {
					return {
						root: {
							"--button-fz": rem(12),
						},
					};
				}

				return { root: {} };
			},
		}),
		TextInput: TextInput.extend({
			classNames: inputClasses,
		}),
	},
});

export default theme;

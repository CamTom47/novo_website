import type { ButtonHTMLAttributes } from "react";

interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "color"> {
	checked: boolean;
	onChange: (checked: boolean) => void;
	/** Track color when on, as a hex code */
	color?: string;
	/** Height in pixels; width scales with it */
	size?: number;
}

export default function Toggle({
	checked,
	onChange,
	color = "#34C759",
	size = 31,
	disabled,
	style,
	onClick,
	...props
}: ToggleProps) {
	const width = size * (51 / 31);
	const gap = size * (2 / 31);
	const knob = size - gap * 2;

	return (
		<button
			{...props}
			type='button'
			role='switch'
			aria-checked={checked}
			disabled={disabled}
			onClick={(event) => {
				onClick?.(event);
				if (!event.defaultPrevented) onChange(!checked);
			}}
			style={{
				position: "relative",
				display: "inline-block",
				flexShrink: 0,
				width,
				height: size,
				padding: 0,
				border: "none",
				borderRadius: size,
				backgroundColor: checked ? color : "#E9E9EA",
				cursor: disabled ? "not-allowed" : "pointer",
				opacity: disabled ? 0.5 : 1,
				transition: "background-color 0.25s ease",
				WebkitTapHighlightColor: "transparent",
				...style,
			}}>
			<span
				aria-hidden='true'
				style={{
					position: "absolute",
					top: gap,
					left: gap,
					width: knob,
					height: knob,
					borderRadius: "50%",
					backgroundColor: "#FFFFFF",
					boxShadow: "0 3px 8px rgba(0,0,0,0.15), 0 1px 1px rgba(0,0,0,0.16)",
					transform: `translateX(${checked ? width - size : 0}px)`,
					transition: "transform 0.25s ease",
				}}
			/>
		</button>
	);
}

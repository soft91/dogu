import type { PlaygroundFunction } from "../catalog";
import { GlobalSearch } from "./GlobalSearch";

type HeaderProps = { onSelect: (item: PlaygroundFunction) => void };

export function Header({ onSelect }: HeaderProps) {
	return (
		<header className="topbar">
			<div className="brand">
				<svg
					className="mark"
					viewBox="0 0 32 32"
					fill="none"
					aria-hidden="true"
				>
					<rect width="32" height="32" rx="6" />
					<path
						d="M10 8.5v15h5.5a7.5 7.5 0 0 0 0-15H10Z"
						strokeWidth="3"
						strokeLinejoin="round"
					/>
				</svg>
				<span>Dogu</span>
			</div>
			<GlobalSearch onSelect={onSelect} />
		</header>
	);
}

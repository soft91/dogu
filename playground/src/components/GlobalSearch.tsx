import { useMemo, useState } from "react";
import { functions, type PlaygroundFunction } from "../catalog";

type GlobalSearchProps = {
	onSelect: (item: PlaygroundFunction) => void;
};

export function GlobalSearch({ onSelect }: GlobalSearchProps) {
	const [searchQuery, setSearchQuery] = useState("");

	const query = searchQuery.trim().toLocaleLowerCase();

	const searchResults = useMemo(() => {
		if (!query) return [];
		return functions.filter((item) =>
			`${item.name} ${item.description}`.toLocaleLowerCase().includes(query),
		);
	}, [query]);

	const selectResult = (item: PlaygroundFunction) => {
		onSelect(item);
		setSearchQuery("");
	};

	return (
		<div className="global-search">
			<div className="global-search-input">
				<svg
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.75"
					strokeLinecap="round"
					aria-hidden="true"
				>
					<circle cx="7" cy="7" r="4.5" />
					<path d="m10.5 10.5 3.5 3.5" />
				</svg>
				<input
					type="search"
					value={searchQuery}
					onChange={(event) => setSearchQuery(event.target.value)}
					placeholder="함수명 또는 설명으로 검색"
					aria-label="함수명 또는 설명으로 검색"
				/>
				{searchQuery && (
					<button
						type="button"
						onClick={() => setSearchQuery("")}
						aria-label="검색어 지우기"
					>
						×
					</button>
				)}
			</div>
			{query && (
				<div className="global-search-results" aria-live="polite">
					{searchResults.length ? (
						searchResults.map((item) => (
							<button
								type="button"
								key={item.name}
								onClick={() => selectResult(item)}
							>
								<span>
									<b>{item.name}</b>
									<small>{item.description}</small>
								</span>
								<em>{item.category}</em>
							</button>
						))
					) : (
						<p>일치하는 함수가 없습니다.</p>
					)}
				</div>
			)}
		</div>
	);
}

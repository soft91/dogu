import { useEffect, useRef } from "react";
import { categories, functions, type PlaygroundFunction } from "../catalog";

type CategoryNavProps = {
	selected: PlaygroundFunction;
	isGettingStarted: boolean;
	onOpenGettingStarted: () => void;
	onSelectCategory: (category: string) => void;
	onSelectFunction: (item: PlaygroundFunction) => void;
};

export function CategoryNav({
	selected,
	isGettingStarted,
	onOpenGettingStarted,
	onSelectCategory,
	onSelectFunction,
}: CategoryNavProps) {
	const functionListRef = useRef<HTMLUListElement>(null);

	// 모바일의 가로 목록에서 선택한 함수가 화면 밖에 있지 않게 합니다.
	useEffect(() => {
		const list = functionListRef.current;
		const current = list?.querySelector<HTMLElement>("[aria-current]");
		if (!list || !current) return;
		const listBox = list.getBoundingClientRect();
		const currentBox = current.getBoundingClientRect();
		list.scrollLeft +=
			currentBox.left -
			listBox.left -
			(listBox.width - currentBox.width) / 2;
	}, [selected, isGettingStarted]);

	return (
		<nav className="sidebar" aria-label="유틸리티 함수">
			<button
				type="button"
				className="nav-start"
				aria-current={isGettingStarted ? "page" : undefined}
				onClick={onOpenGettingStarted}
			>
				시작하기
			</button>
			<ul className="category-list">
				{categories.map((category) => {
					const items = functions.filter(
						(item) => item.category === category,
					);
					const isOpen =
						!isGettingStarted && category === selected.category;
					return (
						<li key={category}>
							<button
								type="button"
								className="nav-category"
								aria-expanded={isOpen}
								onClick={() => onSelectCategory(category)}
							>
								<span>{category}</span>
								<small>{items.length}</small>
							</button>
							{isOpen && (
								<ul className="function-list" ref={functionListRef}>
									{items.map((item) => (
										<li key={item.name}>
											<button
												type="button"
												className="nav-function"
												aria-current={
													item === selected ? "page" : undefined
												}
												onClick={() => onSelectFunction(item)}
											>
												{item.name}
											</button>
										</li>
									))}
								</ul>
							)}
						</li>
					);
				})}
			</ul>
		</nav>
	);
}

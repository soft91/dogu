import { useState } from "react";
import type { PlaygroundFunction } from "./catalog";
import { CategoryNav } from "./components/CategoryNav";
import { FunctionRunner } from "./components/FunctionRunner";
import { GettingStarted } from "./components/GettingStarted";
import { Header } from "./components/Header";
import { usePlayground } from "./usePlayground";

export function App() {
	const [page, setPage] = useState<"playground" | "getting-started">(
		"playground",
	);
	const playground = usePlayground();

	const openCategory = (category: string) => {
		playground.selectCategory(category);
		setPage("playground");
	};

	const openFunction = (item: PlaygroundFunction) => {
		playground.selectFunction(item);
		setPage("playground");
	};

	return (
		<main>
			<Header onSelect={openFunction} />

			<section className="workspace">
				<CategoryNav
					selected={playground.selected}
					isGettingStarted={page === "getting-started"}
					onOpenGettingStarted={() => setPage("getting-started")}
					onSelectCategory={openCategory}
					onSelectFunction={openFunction}
				/>

				{page === "getting-started" ? (
					<GettingStarted />
				) : (
					<FunctionRunner
						selected={playground.selected}
						input={playground.input}
						result={playground.result}
						error={playground.error}
						onInputChange={playground.setInput}
						onRun={() => void playground.run()}
					/>
				)}
			</section>

			<footer>
				<span>
					dogu <b>v0.1.0</b>
				</span>
				<a href="https://github.com/soft91/Dogu">GitHub ↗</a>
			</footer>
		</main>
	);
}

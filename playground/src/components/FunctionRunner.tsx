import { useEffect } from "react";
import type { PlaygroundFunction } from "../catalog";
import { FunctionDocs } from "./FunctionDocs";

type FunctionRunnerProps = {
	selected: PlaygroundFunction;
	input: string;
	result: string;
	error: string;
	onInputChange: (input: string) => void;
	onRun: () => void;
};

export function FunctionRunner({
	selected,
	input,
	result,
	error,
	onInputChange,
	onRun,
}: FunctionRunnerProps) {
	useEffect(() => {
		const runOnShortcut = (event: KeyboardEvent) => {
			if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) return;
			event.preventDefault();
			if (!event.repeat) onRun();
		};
		document.addEventListener("keydown", runOnShortcut);
		return () => document.removeEventListener("keydown", runOnShortcut);
	}, [onRun]);

	const status = error ? "오류" : result ? "실행 완료" : "실행 전";

	return (
		<article className="content">
			<header className="function-head">
				<h1>{selected.name}</h1>
				<p>{selected.description}</p>
			</header>

			<div className="runner">
				<div className="panel">
					<div className="panel-head">
						<label htmlFor="runner-input">입력</label>
						<small>JSON 인수 배열</small>
						<button type="button" className="run" onClick={onRun}>
							실행 <kbd>⌘ ↵</kbd>
						</button>
					</div>
					<textarea
						id="runner-input"
						value={input}
						onChange={(event) => onInputChange(event.target.value)}
						spellCheck={false}
					/>
				</div>
				<div className={`panel output ${error ? "has-error" : ""}`}>
					<div className="panel-head">
						<span>결과</span>
						<small>{status}</small>
					</div>
					<pre
						aria-live="polite"
						className={error || result ? "" : "empty"}
					>
						{error || result || "실행하면 결과가 여기에 표시됩니다."}
					</pre>
				</div>
			</div>

			<FunctionDocs selected={selected} />
		</article>
	);
}

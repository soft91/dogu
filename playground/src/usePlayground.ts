import { useState } from "react";
import { functions, type PlaygroundFunction } from "./catalog";

const DEFAULT_FUNCTION =
	functions.find((item) => item.name === "slugify") ?? functions[0]!;

const stringify = (value: unknown) => {
	if (value === undefined) return "undefined";
	if (value instanceof Date) return value.toISOString();
	return JSON.stringify(value, null, 2);
};

const functionsIn = (category: string) =>
	functions.filter((item) => item.category === category);

/** 선택된 함수와 그 입력·실행 결과를 관리합니다. */
export function usePlayground() {
	const [selected, setSelected] = useState(DEFAULT_FUNCTION);
	const [input, setInput] = useState(() => stringify(selected.example));
	const [result, setResult] = useState("");
	const [error, setError] = useState("");

	const selectFunction = (item: PlaygroundFunction) => {
		// 같은 함수를 다시 고르면 편집 중인 입력을 유지합니다.
		if (item === selected) return;
		setSelected(item);
		setInput(stringify(item.example));
		setResult("");
		setError("");
	};

	const selectCategory = (next: string) => {
		if (next !== selected.category) selectFunction(functionsIn(next)[0]!);
	};

	const run = async () => {
		try {
			const args: unknown = JSON.parse(input);
			if (!Array.isArray(args))
				throw new Error("입력 최상위 값은 인수 배열이어야 합니다.");
			const output = await selected.run(...args);
			setResult(stringify(output));
			setError("");
		} catch (cause) {
			setResult("");
			setError(cause instanceof Error ? cause.message : String(cause));
		}
	};

	return {
		selected,
		input,
		result,
		error,
		setInput,
		selectFunction,
		selectCategory,
		run,
	};
}

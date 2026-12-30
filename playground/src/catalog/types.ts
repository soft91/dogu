export type FunctionParameter = {
	/** `?`가 붙으면 선택 매개변수입니다. */
	name: string;
	/** `=` 뒤는 기본값입니다. */
	type: string;
	description: string;
};

export type PlaygroundFunction = {
	name: string;
	category: string;
	description: string;
	/** 입력창에 JSON으로 채워지는 실행 인수입니다. */
	example: unknown[];
	run: (...args: any[]) => unknown;
	/** 실행 인수와 별개인, 문서용 TypeScript 사용 예시입니다. */
	usage: string;
	parameters: FunctionParameter[];
	returnType: string;
};

export const defineCategory = (
	category: string,
	definitions: Array<Omit<PlaygroundFunction, "category">>,
): PlaygroundFunction[] =>
	definitions.map((definition) => ({ ...definition, category }));

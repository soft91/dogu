import { isNil, isEmpty } from "@dogu/type";
import { defineCategory } from "./types";

export const typeFunctions = defineCategory("Type", [
	{
		name: "isNil",
		description: "null 또는 undefined인지 확인",
		example: [null],
		run: isNil,
		usage: "if (isNil(user)) return <EmptyState />",
		parameters: [
			{
				name: "value",
				type: "unknown",
				description: "검사할 값입니다.",
			},
		],
		returnType: "value is null | undefined",
	},
	{
		name: "isEmpty",
		description: "값이 비어 있는지 확인",
		example: [{}],
		run: isEmpty,
		usage: "const showEmptyState = isEmpty(results)",
		parameters: [
			{
				name: "value",
				type: "unknown",
				description: "검사할 값입니다.",
			},
		],
		returnType: "boolean",
	},
]);

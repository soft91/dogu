import { cn } from "@dogu/css";
import { defineCategory } from "./types";

export const cssFunctions = defineCategory("CSS", [
	{
		name: "cn",
		description: "조건부 클래스 이름을 결합",
		example: ["button", { active: true, disabled: false }, ["large"]],
		run: cn,
		usage: 'const className = cn("button", { active: isActive, disabled: isDisabled })',
		parameters: [
			{
				name: "values",
				type: "...ClassValue[]",
				description:
					"문자열, 조건부 객체 또는 중첩 배열 형태의 클래스 값입니다.",
			},
		],
		returnType: "string",
	},
]);

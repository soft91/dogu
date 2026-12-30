import {
	unique,
	compact,
	chunk,
	range,
	difference,
	intersection,
} from "@dogu/array";
import { defineCategory } from "./types";

export const arrayFunctions = defineCategory("Array", [
	{
		name: "unique",
		description: "배열에서 중복 제거",
		example: [[1, 1, 2, 3, 3]],
		run: unique,
		usage: "const tagIds = unique(posts.map((post) => post.tagId))",
		parameters: [
			{
				name: "array",
				type: "readonly T[]",
				description: "중복을 제거할 배열입니다.",
			},
		],
		returnType: "T[]",
	},
	{
		name: "compact",
		description: "배열에서 false 및 빈 값 제거",
		example: [[0, 1, false, 2, "", 3, null]],
		run: compact,
		usage: "const labels = compact([title, subtitle, description])",
		parameters: [
			{
				name: "array",
				type: "readonly (T | null | undefined | false | 0 | '')[]",
				description: "false 값을 제거할 배열입니다.",
			},
		],
		returnType: "T[]",
	},
	{
		name: "chunk",
		description: "배열을 지정한 크기로 분할",
		example: [[1, 2, 3, 4, 5, 6, 7], 3],
		run: chunk,
		usage: "const pages = chunk(products, 20)",
		parameters: [
			{
				name: "array",
				type: "readonly T[]",
				description: "나눌 배열입니다.",
			},
			{
				name: "size",
				type: "number",
				description: "각 묶음의 크기입니다. 0보다 커야 합니다.",
			},
		],
		returnType: "T[][]",
	},
	{
		name: "range",
		description: "숫자 범위 배열 생성",
		example: [1, 10, 2],
		run: range,
		usage: "const pageNumbers = range(1, totalPages + 1)",
		parameters: [
			{
				name: "start",
				type: "number",
				description:
					"끝값을 생략하면 시작값(0부터 생성), 지정하면 시작값입니다.",
			},
			{
				name: "end?",
				type: "number",
				description: "생성 범위의 끝값(미포함)입니다.",
			},
			{
				name: "step?",
				type: "number = 1",
				description: "증감 간격입니다. 0은 허용되지 않습니다.",
			},
		],
		returnType: "number[]",
	},
	{
		name: "difference",
		description: "두 배열의 차집합",
		example: [
			[1, 2, 3, 4],
			[2, 4],
		],
		run: difference,
		usage: "const removedIds = difference(previousIds, nextIds)",
		parameters: [
			{
				name: "array",
				type: "readonly T[]",
				description: "기준 배열입니다.",
			},
			{
				name: "values",
				type: "readonly T[]",
				description: "기준 배열에서 제외할 값입니다.",
			},
		],
		returnType: "T[]",
	},
	{
		name: "intersection",
		description: "두 배열의 교집합",
		example: [
			[1, 2, 3],
			[2, 3, 4],
		],
		run: intersection,
		usage: "const selectedVisibleIds = intersection(selectedIds, visibleIds)",
		parameters: [
			{
				name: "array",
				type: "readonly T[]",
				description: "기준 배열입니다.",
			},
			{
				name: "values",
				type: "readonly T[]",
				description: "기준 배열에서 포함할 값입니다.",
			},
		],
		returnType: "T[]",
	},
]);

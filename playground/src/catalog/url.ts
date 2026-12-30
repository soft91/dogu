import {
	stringifyQuery,
	parseQuery,
	parseQueryEntries,
	joinUrl,
	withQuery,
} from "@dogu/url";
import { defineCategory } from "./types";

export const urlFunctions = defineCategory("URL", [
	{
		name: "stringifyQuery",
		description: "객체를 쿼리 문자열로 변환",
		example: [{ page: 2, tag: ["ts", "react"], active: true }],
		run: stringifyQuery,
		usage: 'const query = stringifyQuery({ page: 1, tags: ["react", "ts"] })',
		parameters: [
			{
				name: "query",
				type: "Record<string, QueryValue | QueryValue[]>",
				description:
					"직렬화할 쿼리 객체입니다. null과 undefined는 제외됩니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "parseQuery",
		description: "쿼리 문자열을 객체로 변환",
		example: ["?page=2&tag=react"],
		run: parseQuery,
		usage: "const filters = parseQuery(location.search)",
		parameters: [
			{
				name: "url",
				type: "string",
				description:
					"전체 URL 또는 ? 포함 여부와 관계없는 쿼리 문자열을 넣습니다.",
			},
		],
		returnType: "Record<string, string | string[]>",
	},
	{
		name: "parseQueryEntries",
		description: "URL 쿼리를 key/value 객체 배열로 변환",
		example: ["/search?q=dogu&page=2"],
		run: parseQueryEntries,
		usage: 'const entries = parseQueryEntries("/search?q=dogu&page=2")',
		parameters: [
			{
				name: "url",
				type: "string",
				description: "전체 URL 또는 쿼리 문자열을 넣습니다.",
			},
		],
		returnType: "{ key: string; value: string }[]",
	},
	{
		name: "joinUrl",
		description: "URL 조각을 안전하게 연결",
		example: ["https://example.com/", "/users/", "dogu"],
		run: joinUrl,
		usage: 'const endpoint = joinUrl(API_URL, "v1", "users", userId)',
		parameters: [
			{
				name: "parts",
				type: "...(string | null | undefined)[]",
				description: "연결할 URL 조각들입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "withQuery",
		description: "URL에 쿼리 파라미터 추가",
		example: ["/search#result", { q: "dogu", page: 1 }],
		run: withQuery,
		usage: 'const href = withQuery("/search", { q: keyword, page: 1 })',
		parameters: [
			{
				name: "url",
				type: "string",
				description: "쿼리를 추가할 URL입니다.",
			},
			{
				name: "query",
				type: "QueryInput",
				description: "추가할 쿼리 객체입니다.",
			},
		],
		returnType: "string",
	},
]);

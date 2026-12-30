import {
	capitalize,
	camelCase,
	kebabCase,
	snakeCase,
	slugify,
	truncate,
	template,
	ensurePrefix,
	ensureSuffix,
} from "@dogu/string";
import { defineCategory } from "./types";

export const stringFunctions = defineCategory("String", [
	{
		name: "capitalize",
		description: "첫 글자를 대문자로 변환",
		example: ["dogu library"],
		run: capitalize,
		usage: 'const title = capitalize("dogu library")',
		parameters: [
			{
				name: "value",
				type: "string",
				description: "변환할 문자열입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "camelCase",
		description: "문자열을 camelCase로 변환",
		example: ["hello-dogu world"],
		run: camelCase,
		usage: 'const fieldName = camelCase("user-profile name")',
		parameters: [
			{
				name: "value",
				type: "string",
				description: "camelCase로 바꿀 문자열입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "kebabCase",
		description: "문자열을 kebab-case로 변환",
		example: ["helloDogu World"],
		run: kebabCase,
		usage: 'const slug = kebabCase("userProfile Name")',
		parameters: [
			{
				name: "value",
				type: "string",
				description: "kebab-case로 바꿀 문자열입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "snakeCase",
		description: "문자열을 snake_case로 변환",
		example: ["helloDogu World"],
		run: snakeCase,
		usage: 'const key = snakeCase("userProfile Name")',
		parameters: [
			{
				name: "value",
				type: "string",
				description: "snake_case로 바꿀 문자열입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "slugify",
		description: "URL에 적합한 슬러그 생성",
		example: ["Hello, Dogu Playground!"],
		run: slugify,
		usage: 'const slug = slugify("Hello, Dogu Playground!")',
		parameters: [
			{
				name: "value",
				type: "string",
				description: "URL 슬러그로 정규화할 문자열입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "truncate",
		description: "문자열을 지정 길이로 축약",
		example: ["Dogu makes utilities pleasant", 18],
		run: truncate,
		usage: 'const preview = truncate(article.body, 120, "…")',
		parameters: [
			{
				name: "value",
				type: "string",
				description: "줄일 문자열입니다.",
			},
			{
				name: "maxLength",
				type: "number",
				description: "반환 문자열의 최대 길이입니다.",
			},
			{
				name: "omission?",
				type: "string = '...'",
				description: "잘린 뒤 붙일 표시입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "template",
		description: "템플릿의 {{key}}를 데이터로 치환",
		example: ["안녕하세요, {{user.name}}님!", { user: { name: "Dogu" } }],
		run: template,
		usage: 'const message = template("안녕하세요, {{user.name}}님!", { user })',
		parameters: [
			{
				name: "input",
				type: "string",
				description: "{{key}} 자리표시자를 포함할 수 있는 템플릿입니다.",
			},
			{
				name: "data",
				type: "Record<string, unknown>",
				description: "템플릿에 주입할 데이터입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "ensurePrefix",
		description: "접두사가 없을 때 추가",
		example: ["dogu", "@"],
		run: ensurePrefix,
		usage: 'const handle = ensurePrefix(username, "@")',
		parameters: [
			{
				name: "value",
				type: "string",
				description: "확인할 문자열입니다.",
			},
			{
				name: "prefix",
				type: "string",
				description: "없을 때 앞에 붙일 접두사입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "ensureSuffix",
		description: "접미사가 없을 때 추가",
		example: ["README", ".md"],
		run: ensureSuffix,
		usage: 'const filename = ensureSuffix(name, ".json")',
		parameters: [
			{
				name: "value",
				type: "string",
				description: "확인할 문자열입니다.",
			},
			{
				name: "suffix",
				type: "string",
				description: "없을 때 뒤에 붙일 접미사입니다.",
			},
		],
		returnType: "string",
	},
]);

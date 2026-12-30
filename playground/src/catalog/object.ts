import { pick, omit, get, invert } from "@dogu/object";
import { defineCategory } from "./types";

export const objectFunctions = defineCategory("Object", [
	{
		name: "pick",
		description: "선택한 키만 포함하는 객체 생성",
		example: [
			{ name: "Dogu", version: "0.1.0", private: false },
			["name", "version"],
		],
		run: pick,
		usage: 'const payload = pick(user, ["name", "email"])',
		parameters: [
			{
				name: "obj",
				type: "T extends object",
				description: "키를 선택할 원본 객체입니다.",
			},
			{
				name: "keys",
				type: "readonly (keyof T)[]",
				description: "포함할 키 목록입니다.",
			},
		],
		returnType: "Pick<T, K>",
	},
	{
		name: "omit",
		description: "선택한 키를 제외한 객체 생성",
		example: [
			{ name: "Dogu", version: "0.1.0", private: false },
			["private"],
		],
		run: omit,
		usage: 'const publicUser = omit(user, ["passwordHash", "refreshToken"])',
		parameters: [
			{
				name: "obj",
				type: "T extends object",
				description: "키를 제외할 원본 객체입니다.",
			},
			{
				name: "keys",
				type: "readonly (keyof T)[]",
				description: "제외할 키 목록입니다.",
			},
		],
		returnType: "Omit<T, K>",
	},
	{
		name: "get",
		description: "중첩 경로의 값을 안전하게 조회",
		example: [
			{ user: { profile: { name: "Dogu" } } },
			"user.profile.name",
			"없음",
		],
		run: get,
		usage: 'const city = get<string>(response, "user.address.city", "Seoul")',
		parameters: [
			{
				name: "obj",
				type: "unknown",
				description: "탐색할 객체입니다.",
			},
			{
				name: "path",
				type: "string | readonly PathKey[]",
				description: "점 표기법 또는 키 배열 경로입니다.",
			},
			{
				name: "defaultValue?",
				type: "T",
				description: "경로가 없거나 값이 undefined일 때 반환할 값입니다.",
			},
		],
		returnType: "T | undefined",
	},
	{
		name: "invert",
		description: "객체의 키와 값을 뒤집기",
		example: [{ small: "S", medium: "M", large: "L" }],
		run: invert,
		usage: 'const sizeByCode = invert({ small: "S", medium: "M" })',
		parameters: [
			{
				name: "obj",
				type: "Record<string, string | number>",
				description: "키와 값을 뒤집을 객체입니다.",
			},
		],
		returnType: "Record<string, string>",
	},
]);

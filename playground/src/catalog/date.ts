import { formatDate } from "@dogu/date";
import { defineCategory } from "./types";

export const dateFunctions = defineCategory("Date", [
	{
		name: "formatDate",
		description: "날짜를 패턴에 맞게 표시",
		example: ["2026-08-23T14:30:00", "YYYY년 MM월 DD일 HH:mm"],
		run: formatDate,
		usage: 'const publishedAt = formatDate(post.createdAt, "YYYY.MM.DD HH:mm")',
		parameters: [
			{
				name: "value",
				type: "Date | number | string",
				description: "포맷할 날짜 입력입니다.",
			},
			{
				name: "pattern?",
				type: "string = 'YYYY-MM-DD'",
				description: "YYYY, MM, DD, HH, mm, ss 토큰을 쓸 수 있습니다.",
			},
		],
		returnType: "string",
	},
]);

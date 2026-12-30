import {
	clamp,
	inRange,
	round,
	formatNumber,
	formatCurrency,
	percent,
	sum,
	average,
} from "@dogu/number";
import { defineCategory } from "./types";

export const numberFunctions = defineCategory("Number", [
	{
		name: "clamp",
		description: "숫자를 min~max 범위로 제한",
		example: [120, 0, 100],
		run: clamp,
		usage: "const progress = clamp(completed / total, 0, 1)",
		parameters: [
			{
				name: "value",
				type: "number",
				description: "제한할 숫자입니다.",
			},
			{
				name: "min",
				type: "number",
				description: "허용 최솟값입니다.",
			},
			{
				name: "max",
				type: "number",
				description: "허용 최댓값입니다.",
			},
		],
		returnType: "number",
	},
	{
		name: "inRange",
		description: "숫자가 범위에 포함되는지 확인",
		example: [7, 1, 10],
		run: inRange,
		usage: "const isBusinessHour = inRange(hour, 9, 18)",
		parameters: [
			{
				name: "value",
				type: "number",
				description: "확인할 숫자입니다.",
			},
			{
				name: "start",
				type: "number",
				description: "범위의 시작값(포함)입니다.",
			},
			{
				name: "end",
				type: "number",
				description: "범위의 끝값(미포함)입니다.",
			},
		],
		returnType: "boolean",
	},
	{
		name: "round",
		description: "지정한 소수점 자리로 반올림",
		example: [3.141592, 3],
		run: round,
		usage: "const rating = round(rawRating, 1)",
		parameters: [
			{
				name: "value",
				type: "number",
				description: "반올림할 숫자입니다.",
			},
			{
				name: "precision?",
				type: "number = 0",
				description: "유지할 소수 자릿수입니다.",
			},
		],
		returnType: "number",
	},
	{
		name: "formatNumber",
		description: "로케일에 맞춰 숫자 표시",
		example: [1234567.89],
		run: formatNumber,
		usage: 'const label = formatNumber(viewCount, { notation: "compact" })',
		parameters: [
			{
				name: "value",
				type: "number",
				description: "표시할 숫자입니다.",
			},
			{
				name: "options?",
				type: "Intl.NumberFormatOptions",
				description: "Intl 숫자 포맷 옵션입니다.",
			},
			{
				name: "locale?",
				type: "string = 'ko-KR'",
				description: "BCP 47 로케일 문자열입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "formatCurrency",
		description: "통화 형식으로 표시",
		example: [125000, "KRW", "ko-KR"],
		run: formatCurrency,
		usage: 'const price = formatCurrency(amount, "KRW")',
		parameters: [
			{
				name: "value",
				type: "number",
				description: "표시할 금액입니다.",
			},
			{
				name: "currency?",
				type: "string = 'KRW'",
				description: "ISO 4217 통화 코드입니다.",
			},
			{
				name: "locale?",
				type: "string = 'ko-KR'",
				description: "BCP 47 로케일 문자열입니다.",
			},
		],
		returnType: "string",
	},
	{
		name: "percent",
		description: "전체 대비 비율 계산",
		example: [37, 80, 1],
		run: percent,
		usage: "const completion = percent(doneCount, totalCount)",
		parameters: [
			{
				name: "value",
				type: "number",
				description: "분자 값입니다.",
			},
			{
				name: "total",
				type: "number",
				description: "분모 값입니다. 0이면 0을 반환합니다.",
			},
			{
				name: "digits?",
				type: "number = 1",
				description: "반올림할 소수 자릿수입니다.",
			},
		],
		returnType: "number",
	},
	{
		name: "sum",
		description: "숫자 배열 합계",
		example: [[12, 18, 25, 45]],
		run: sum,
		usage: "const total = sum(cartItems.map((item) => item.price))",
		parameters: [
			{
				name: "values",
				type: "readonly number[]",
				description: "합계를 낼 숫자 배열입니다.",
			},
		],
		returnType: "number",
	},
	{
		name: "average",
		description: "숫자 배열 평균",
		example: [[12, 18, 25, 45]],
		run: average,
		usage: "const averageScore = average(reviews.map((review) => review.score))",
		parameters: [
			{
				name: "values",
				type: "readonly number[]",
				description: "평균을 낼 숫자 배열입니다. 빈 배열이면 0입니다.",
			},
		],
		returnType: "number",
	},
]);

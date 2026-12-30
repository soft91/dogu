import { arrayFunctions } from "./array";
import { cssFunctions } from "./css";
import { dateFunctions } from "./date";
import { numberFunctions } from "./number";
import { objectFunctions } from "./object";
import { stringFunctions } from "./string";
import { treeFunctions } from "./tree";
import { typeFunctions } from "./type";
import { urlFunctions } from "./url";
import type { PlaygroundFunction } from "./types";

export type { PlaygroundFunction } from "./types";

/** 배열 순서가 카테고리 메뉴에 표시되는 순서입니다. */
export const functions: PlaygroundFunction[] = [
	...stringFunctions,
	...arrayFunctions,
	...numberFunctions,
	...objectFunctions,
	...dateFunctions,
	...urlFunctions,
	...typeFunctions,
	...cssFunctions,
	...treeFunctions,
];

export const categories = [
	...new Set(functions.map(({ category }) => category)),
];

import { findBfs, findDfs } from "@dogu/tree";
import { defineCategory, type FunctionParameter } from "./types";

type ExampleTreeNode = { id: string; children?: ExampleTreeNode[] };

const exampleTree: ExampleTreeNode = {
	id: "root",
	children: [
		{ id: "left", children: [{ id: "deep-match" }] },
		{ id: "right", children: [{ id: "target" }] },
	],
};

/** JSON 인수로는 함수를 넘길 수 없어, 찾을 id만 받아 탐색 함수를 실행합니다. */
const searchById =
	(search: typeof findBfs | typeof findDfs) =>
	(root: ExampleTreeNode, id: string) =>
		search(
			root,
			(node) => node.children,
			(node) => node.id === id,
		);

const searchParameters: FunctionParameter[] = [
	{ name: "root", type: "T", description: "탐색을 시작할 루트 노드입니다." },
	{
		name: "getChildren",
		type: "(node: T) => readonly T[] | undefined",
		description: "현재 노드에서 다음에 탐색할 자식 목록을 반환합니다.",
	},
	{
		name: "predicate",
		type: "(node: T) => boolean",
		description: "찾으려는 노드이면 true를 반환합니다.",
	},
];

export const treeFunctions = defineCategory("Tree", [
	{
		name: "findBfs",
		description: "너비 우선으로 가장 가까운 일치 노드 찾기",
		example: [exampleTree, "target"],
		run: searchById(findBfs),
		usage: 'const result = findBfs(root, (node) => node.children, (node) => node.id === "target")',
		parameters: searchParameters,
		returnType: "T | undefined",
	},
	{
		name: "findDfs",
		description: "깊이 우선으로 첫 번째 일치 노드 찾기",
		example: [exampleTree, "target"],
		run: searchById(findDfs),
		usage: 'const result = findDfs(root, (node) => node.children, (node) => node.id === "target")',
		parameters: searchParameters,
		returnType: "T | undefined",
	},
]);

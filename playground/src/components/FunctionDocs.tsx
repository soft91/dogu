import type { PlaygroundFunction } from "../catalog";

type FunctionDocsProps = { selected: PlaygroundFunction };

export function FunctionDocs({ selected }: FunctionDocsProps) {
	return (
		<div className="docs">
			<section>
				<h2>사용법</h2>
				<pre className="snippet">
					{`import { ${selected.name} } from "dogu/${selected.category.toLowerCase()}";\n\n${selected.usage}`}
				</pre>
			</section>
			<section>
				<h2>매개변수</h2>
				<dl className="parameters">
					{selected.parameters.map((parameter) => (
						<div key={parameter.name}>
							<dt>
								<code>{parameter.name}</code>
								<code className="type">{parameter.type}</code>
							</dt>
							<dd>{parameter.description}</dd>
						</div>
					))}
				</dl>
			</section>
			<section>
				<h2>반환값</h2>
				<code className="type">{selected.returnType}</code>
			</section>
		</div>
	);
}

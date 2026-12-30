import { useState } from "react";

const INSTALL_COMMAND = "pnpm add dogu";

export function GettingStarted() {
	const [copied, setCopied] = useState(false);

	const copyInstallCommand = async () => {
		await navigator.clipboard.writeText(INSTALL_COMMAND);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1800);
	};

	return (
		<article className="content">
			<header className="function-head">
				<h1 className="prose-title">설치하고 사용하기</h1>
				<p>
					Dogu는 필요한 유틸리티만 가져와 사용할 수 있는 TypeScript
					유틸리티 모음입니다.
				</p>
			</header>
			<ol className="steps">
				<li>
					<h2>패키지 설치</h2>
					<div className="snippet">
						<code>{INSTALL_COMMAND}</code>
						<button
							type="button"
							onClick={() => void copyInstallCommand()}
						>
							{copied ? "복사됨" : "복사"}
						</button>
					</div>
				</li>
				<li>
					<h2>필요한 함수 가져오기</h2>
					<div className="snippet">
						<code>import {`{ unique }`} from "dogu/array"</code>
					</div>
				</li>
				<li>
					<h2>함수 사용</h2>
					<div className="snippet">
						<code>const values = unique([1, 1, 2])</code>
					</div>
				</li>
			</ol>
		</article>
	);
}

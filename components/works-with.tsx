"use client";

import Image from "next/image";

type Partner = {
	name: string;
	logo: string;
	wordmark?: boolean;
};

const partners: Partner[] = [
	{ name: "Claude Code", logo: "/logos/agents/claude.svg" },
	{ name: "Cursor", logo: "/logos/agents/cursor.svg" },
	{ name: "Codex", logo: "/logos/agents/openai.svg" },
	{ name: "GitHub Copilot", logo: "/logos/agents/copilot.svg" },
	{ name: "Windsurf", logo: "/logos/agents/windsurf.svg", wordmark: true },
];

export function WorksWith() {
	const loop = [...partners, ...partners];

	return (
		<div className="w-full">
			<p className="mb-6 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
				Works with the agents you already use
			</p>
			<div className="mask-fade-x relative overflow-hidden">
				<div className="animate-marquee flex w-max items-center gap-14 py-1">
					{loop.map((p, i) => (
						<div
							key={`${p.name}-${i}`}
							className="flex items-center gap-3 text-foreground/70"
							aria-label={p.name}
						>
							{p.wordmark ? (
								<Image
									src={p.logo}
									alt={p.name}
									width={150}
									height={20}
									className="h-5 w-auto opacity-70"
								/>
							) : (
								<>
									<Image
										src={p.logo}
										alt=""
										width={24}
										height={24}
										className="h-6 w-6 opacity-80"
									/>
									<span className="whitespace-nowrap text-sm font-medium tracking-tight text-foreground/80">
										{p.name}
									</span>
								</>
							)}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

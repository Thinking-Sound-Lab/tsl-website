"use client";

import { HeroAscii } from "@/components/hero-ascii";
import { WorksWith } from "@/components/works-with";
import { WAITLIST_URL } from "@/constants/site";

export function Hero() {
	return (
		<section className="relative flex min-h-[calc(100svh-3.25rem)] flex-col overflow-hidden bg-white pt-28 pb-10 md:pt-32 md:pb-14">
			<div className="hero-ascii-bg absolute inset-0 z-0 pointer-events-none overflow-hidden">
				<HeroAscii />
			</div>
			<div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-48 bg-gradient-to-b from-white to-transparent" />
			<div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 bg-gradient-to-t from-white to-transparent" />

			<div className="site-container relative z-10 flex flex-1 flex-col">
				<div className="flex flex-1 flex-col items-center justify-center text-center">
					<div className="mb-8 grid grid-cols-4 gap-1" aria-hidden>
						<span className="h-2 w-10 bg-[#37D7FA]" />
						<span className="h-2 w-10 bg-[#4B72FE]" />
						<span className="h-2 w-10 bg-[#FF8DF2]" />
						<span className="h-2 w-10 bg-[#FF8705]" />
					</div>
					<h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.055em] text-[#111111] text-balance sm:text-6xl lg:text-7xl">
						Searchable <span className="text-brand-gradient">media storage</span> for AI agents.
					</h1>

					<p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground text-balance">
						Upload your images and videos. Invook indexes every frame so agents can find the right asset with natural language.
					</p>

					<div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
						<a
							href={WAITLIST_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex h-11 items-center justify-center bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
						>
							Request Access
						</a>
						<a
							href="#how-it-works"
							className="inline-flex h-11 items-center justify-center px-5 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
						>
							Read how it works
						</a>
					</div>
				</div>

				<div className="mt-12 md:mt-16">
					<WorksWith />
				</div>
			</div>
		</section>
	);
}

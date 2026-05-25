"use client";

import { Archive, Film, LockKeyhole, Search, Sparkles, Tags } from "lucide-react";

export function FeaturesGrid() {
	return (
		<section className="bg-background">
			<div className="mb-10 max-w-2xl pl-4 md:pl-6">
				<p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
					Features
				</p>
				<h2 className="text-3xl tracking-tight text-foreground md:text-5xl">
					Make media searchable without slowing down production.
				</h2>
			</div>

			<div className="grid grid-cols-1 gap-3 md:grid-cols-4">
				<FeatureCard
					className="md:col-span-2 bg-[#FDEDBA]/60"
					icon={Search}
					title="Find assets the way you remember them."
					description="Search for “the rainy street shot,” “close-up with blue light,” or “wide beach clip” — no filename required."
				>
					<SearchVisual />
				</FeatureCard>

				<FeatureCard
					className="bg-[#96E7F9]/35"
					icon={Film}
					title="Search inside videos."
					description="Invook finds the exact moment in long clips, not just the file."
				>
					<VideoVisual />
				</FeatureCard>

				<FeatureCard
					className="bg-[#FFBFF8]/35"
					icon={Tags}
					title="Organized automatically."
					description="Scenes, moods, colors, products, people, and formats are grouped as you upload."
				>
					<TagsVisual />
				</FeatureCard>

				<FeatureCard
					className="bg-[#92AEFF]/30"
					icon={Sparkles}
					title="Context for creative agents."
					description="Plug Invook into agents so they can search, reuse, and create with your approved assets."
				>
					<AgentVisual />
				</FeatureCard>

				<FeatureCard
					className="bg-[#FAF5A8]/45"
					icon={Archive}
					title="Bring messy folders."
					description="Campaign exports, references, edits, thumbnails, B-roll — all become one searchable library."
				>
					<FolderVisual />
				</FeatureCard>

				<FeatureCard
					className="md:col-span-2 bg-[#FFBD74]/35"
					icon={LockKeyhole}
					title="Your creative memory stays yours."
					description="Built for private libraries in beta, with a workflow designed around teams that ship visual work."
				>
					<MemoryVisual />
				</FeatureCard>
			</div>
		</section>
	);
}

type Icon = React.ComponentType<{ className?: string }>;

interface FeatureCardProps {
	title: string;
	description: string;
	icon: Icon;
	className?: string;
	children: React.ReactNode;
}

function FeatureCard({
	title,
	description,
	icon: Icon,
	className = "",
	children,
}: FeatureCardProps) {
	return (
		<div
			className={`relative flex min-h-[280px] flex-col overflow-hidden border border-border/70 bg-secondary/70 p-6 text-foreground ${className}`}
		>
			<div className="brand-hairline absolute inset-x-0 top-0 h-0.5 opacity-80" />
			<div className="mb-8 flex items-center justify-between">
				<div className="flex h-10 w-10 items-center justify-center border border-border/70 bg-white/75 backdrop-blur">
					<Icon className="h-5 w-5 text-foreground" />
				</div>
			</div>
			<h3 className="text-xl font-medium tracking-tight">{title}</h3>
			<p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
				{description}
			</p>
			<div className="mt-auto pt-8">{children}</div>
		</div>
	);
}

function SearchVisual() {
	return (
		<div className="border border-border/70 bg-white/75 p-3">
			<div className="border border-border/70 bg-white/70 px-3 py-2 text-sm text-foreground">
				find the product shot on white
			</div>
			<div className="mt-3 grid grid-cols-3 gap-2">
				<div className="h-16 bg-[linear-gradient(135deg,rgba(55,215,250,0.16),rgba(255,255,255,0.75))]" />
				<div className="h-16 bg-[linear-gradient(135deg,rgba(255,141,242,0.22),rgba(255,255,255,0.7))]" />
				<div className="h-16 bg-[linear-gradient(135deg,rgba(255,135,5,0.18),rgba(255,255,255,0.75))]" />
			</div>
		</div>
	);
}

function VideoVisual() {
	return (
		<div className="space-y-2">
			<div className="h-14 border border-border/70 bg-[linear-gradient(90deg,rgba(75,114,254,0.16),rgba(255,141,242,0.16),rgba(255,255,255,0.7))]" />
			<div className="grid grid-cols-5 gap-1">
				{Array.from({ length: 10 }).map((_, index) => (
					<div
						key={index}
						className="h-8 border border-border/60 bg-white/70"
						style={{ opacity: 0.35 + (index % 5) * 0.12 }}
					/>
				))}
			</div>
		</div>
	);
}

function TagsVisual() {
	return (
		<div className="flex flex-wrap gap-2">
			{["warm light", "city", "portrait", "blue", "close-up", "night"].map(
				(tag) => (
					<span
						key={tag}
						className="border border-border/70 bg-white/75 px-2.5 py-1 text-xs text-muted-foreground"
					>
						{tag}
					</span>
				)
			)}
		</div>
	);
}

function AgentVisual() {
	return (
		<div className="border border-border/70 bg-white/75 p-3 font-mono text-[11px] leading-6 text-muted-foreground">
			<div>agent.search(&quot;clips with neon street&quot;)</div>
			<div className="text-foreground/60">→ 4 matching assets</div>
		</div>
	);
}

function FolderVisual() {
	return (
		<div className="grid grid-cols-3 gap-2">
			<div className="h-16 border border-border/70 bg-white/75" />
			<div className="h-16 border border-border/70 bg-[linear-gradient(135deg,rgba(254,238,5,0.18),rgba(255,255,255,0.8))]" />
			<div className="h-16 border border-border/70 bg-white/75" />
			<div className="col-span-3 h-3 bg-[linear-gradient(90deg,rgba(55,215,250,0.35),rgba(255,141,242,0.35),rgba(255,135,5,0.35))]" />
		</div>
	);
}

function MemoryVisual() {
	return (
		<div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
			<div className="h-px bg-foreground/15" />
			<div className="border border-border/70 bg-white/75 px-4 py-3 text-sm text-foreground">
				private index
			</div>
			<div className="h-px bg-foreground/15" />
		</div>
	);
}

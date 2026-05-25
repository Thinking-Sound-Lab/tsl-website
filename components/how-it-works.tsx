"use client";

import { Search, Sparkles, UploadCloud } from "lucide-react";

export function HowItWorks() {
	return (
		<section id="how-it-works" className="bg-background">
			<div className="mb-10 max-w-2xl pl-4 md:pl-6">
				<p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
					How it works
				</p>
				<h2 className="text-3xl tracking-tight text-foreground md:text-5xl">
					From upload to searchable memory.
				</h2>
			</div>

			<div className="grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-3 md:grid-cols-3">
				<TileLarge
					className="bg-[#FDEDBA]/55"
					step="01 · Upload"
					icon={UploadCloud}
					title="Bring your images and videos."
					description="Upload campaign shots, edits, references, B-roll, thumbnails, or your whole archive. No folders to rebuild and no manual tagging marathon."
				>
					<UploadArtwork />
				</TileLarge>

				<TileLarge
					className="bg-[#96E7F9]/30"
					step="02 · Analyze"
					icon={Sparkles}
					title="Invook understands what is inside."
					description="We look through your media like a creative assistant: scenes, objects, mood, colors, people, text, and moments inside videos."
				>
					<AnalyzeArtwork />
				</TileLarge>

				<TileLarge
					className="bg-[#FFBFF8]/30"
					step="03 · Search"
					icon={Search}
					title="Search the way you remember it."
					description="Ask for assets in plain language — “clips with a beach sunset,” “product shots on white,” or “that neon street scene” — and jump to the exact image or moment."
				>
					<SearchArtwork />
				</TileLarge>
			</div>
		</section>
	);
}

type Icon = React.ComponentType<{ className?: string }>;

interface TileProps {
	step: string;
	icon: Icon;
	title: string;
	description: string;
	className?: string;
	children?: React.ReactNode;
}

function TileLarge({
	step,
	icon: Icon,
	title,
	description,
	className = "",
	children,
}: TileProps) {
	return (
		<div className={`flex min-h-[360px] flex-col border border-border/70 bg-secondary/70 p-6 md:p-8 ${className}`}>
			<div className="brand-hairline -mx-6 -mt-6 mb-6 h-0.5 md:-mx-8 md:-mt-8" />
			<TileHeader step={step} icon={Icon} />
			<h3 className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">
				{title}
			</h3>
			<p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
				{description}
			</p>
			{children}
		</div>
	);
}

function TileHeader({ step, icon: Icon }: { step: string; icon: Icon }) {
	return (
		<div className="mb-6 flex items-center gap-3">
			<div className="flex h-10 w-10 items-center justify-center border border-border/70 bg-white/75 backdrop-blur">
				<Icon className="h-5 w-5 text-foreground" />
			</div>
			<span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
				{step}
			</span>
		</div>
	);
}

function UploadArtwork() {
	return (
		<div className="mt-auto grid grid-cols-3 gap-2 pt-8">
			<div className="relative aspect-[4/5] overflow-hidden border border-border/70 bg-white/70">
				<div className="absolute inset-3 border border-foreground/10" />
				<div className="absolute left-0 top-1/3 h-px w-full bg-foreground/15" />
				<div className="absolute bottom-0 left-0 h-1/3 w-full bg-[linear-gradient(135deg,rgba(55,215,250,0.18),rgba(255,135,5,0.16))]" />
				<div className="absolute right-3 top-3 h-6 w-6 border border-foreground/20 bg-secondary" />
			</div>
			<div className="relative aspect-[4/5] overflow-hidden border border-border/70 bg-white/70">
				<div className="absolute inset-x-4 top-5 h-10 border border-foreground/15" />
				<div className="absolute bottom-4 left-4 right-4 h-20 bg-[repeating-linear-gradient(90deg,rgba(75,114,254,0.2)_0_1px,transparent_1px_10px)]" />
				<div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 border border-foreground/20" />
			</div>
			<div className="relative aspect-[4/5] overflow-hidden border border-border/70 bg-white/70">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,141,242,0.25),transparent_34%)]" />
				<div className="absolute bottom-4 left-4 h-12 w-16 border border-foreground/15 bg-secondary/70" />
				<div className="absolute right-4 top-4 h-16 w-px bg-foreground/20" />
			</div>
		</div>
	);
}

function AnalyzeArtwork() {
	return (
		<div className="mt-auto pt-8">
			<div className="relative h-44 overflow-hidden border border-border/70 bg-white/70">
				<div className="absolute inset-5 border border-foreground/10" />
				<div className="absolute left-8 top-8 h-20 w-28 bg-[linear-gradient(135deg,rgba(55,215,250,0.16),rgba(146,174,255,0.2))]" />
				<div className="absolute right-8 top-10 h-16 w-16 border border-foreground/20 bg-secondary" />
				<div className="absolute bottom-8 left-10 h-px w-40 bg-foreground/20" />
				<div className="absolute bottom-12 left-16 h-px w-24 bg-foreground/15" />
				<div className="absolute bottom-8 right-8 grid grid-cols-3 gap-2">
					<span className="h-2 w-2 bg-foreground/30" />
					<span className="h-2 w-2 bg-foreground/20" />
					<span className="h-2 w-2 bg-foreground/30" />
					<span className="h-2 w-2 bg-foreground/15" />
					<span className="h-2 w-2 bg-foreground/25" />
					<span className="h-2 w-2 bg-foreground/15" />
				</div>
				<div className="absolute left-8 top-8 h-2 w-2 bg-foreground/50" />
				<div className="absolute right-20 top-16 h-2 w-2 bg-foreground/45" />
				<div className="absolute left-32 bottom-16 h-2 w-2 bg-foreground/40" />
			</div>
		</div>
	);
}

function SearchArtwork() {
	return (
		<div className="mt-auto pt-8">
			<div className="border border-border/70 bg-white/75 p-3 text-sm text-foreground">
				find calm water clips with warm light
			</div>
			<div className="mt-2 grid grid-cols-2 gap-2">
				<div className="relative h-20 overflow-hidden border border-border/70 bg-white/70">
					<div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(135deg,rgba(255,141,242,0.18),rgba(255,189,116,0.18))]" />
					<div className="absolute left-3 top-3 h-5 w-8 border border-foreground/15" />
					<div className="absolute bottom-3 right-3 h-2 w-10 bg-foreground/15" />
				</div>
				<div className="relative h-20 overflow-hidden border border-border/70 bg-white/70">
					<div className="absolute left-4 top-4 h-10 w-10 border border-foreground/20 bg-secondary/80" />
					<div className="absolute bottom-3 left-4 h-px w-20 bg-foreground/20" />
					<div className="absolute right-4 top-3 h-12 w-px bg-foreground/20" />
				</div>
			</div>
		</div>
	);
}

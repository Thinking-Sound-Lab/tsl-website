"use client";

import Link from "next/link";
import { APP_SIGN_UP_URL } from "@/lib/app-url";
import {
	ArrowUpRight,
	BadgeCheck,
	BriefcaseBusiness,
	Building2,
	Clock3,
	DatabaseZap,
	FileSearch,
	Headphones,
	Inbox,
	Megaphone,
	MousePointer2,
	Network,
	ReceiptText,
	Send,
	Users,
} from "lucide-react";

const useCases = [
	{
		title: "Sales follow-up",
		description: "Qualify leads, enrich accounts, write replies, and update CRM fields before your team opens the thread.",
		icon: BriefcaseBusiness,
		accent: "bg-[#9BE67D]",
	},
	{
		title: "Customer support",
		description: "Classify tickets, search docs, draft answers, and route exceptions to the right teammate.",
		icon: Headphones,
		accent: "bg-[#7DB7FF]",
	},
	{
		title: "Operations admin",
		description: "Read inboxes, collect missing information, reconcile tools, and keep recurring checklists current.",
		icon: ReceiptText,
		accent: "bg-[#FFCB6B]",
	},
	{
		title: "Growth research",
		description: "Find prospects, inspect websites, build lead lists, and prepare first-touch messages.",
		icon: Megaphone,
		accent: "bg-[#F28D77]",
	},
	{
		title: "Founder assistant",
		description: "Summarize meetings, prepare briefs, chase loose ends, and produce daily context packs.",
		icon: Users,
		accent: "bg-[#C7A7FF]",
	},
	{
		title: "Back-office workflows",
		description: "Move data between systems, verify records, generate reports, and escalate anomalies.",
		icon: Building2,
		accent: "bg-[#9BE67D]",
	},
];

const capabilities = [
	{ label: "Read and classify inboxes", icon: Inbox },
	{ label: "Search websites and internal docs", icon: FileSearch },
	{ label: "Click through browser workflows", icon: MousePointer2 },
	{ label: "Call APIs and update databases", icon: DatabaseZap },
	{ label: "Send handoff summaries", icon: Send },
	{ label: "Run on schedules and triggers", icon: Clock3 },
];

export function Benefits() {
	return (
		<section id="use-cases" className="bg-[#f7f7f2] py-16 text-[#20231d] md:py-24">
			<div className="container mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
				<div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
					<div>
						<p className="mb-3 text-sm font-semibold uppercase text-[#496342]">Use cases</p>
						<h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight md:text-5xl">
							Give the work a name. Give it tools. Let it run.
						</h2>
					</div>
					<p className="max-w-2xl text-base leading-7 text-[#666c60] lg:justify-self-end">
						Unlike a chatbot that waits for prompts, an AI employee owns a responsibility. It watches for triggers, takes action across apps, and asks for approval when judgment matters.
					</p>
				</div>

				<div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{useCases.map((item) => (
						<article
							key={item.title}
							className="group min-h-[240px] rounded-[8px] border border-[#d9d7cb] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#879b78] hover:shadow-xl hover:shadow-black/5"
						>
							<div className="mb-8 flex items-center justify-between">
								<div className={`flex size-11 items-center justify-center rounded-[8px] ${item.accent} text-[#11140f]`}>
									<item.icon className="size-5" />
								</div>
								<ArrowUpRight className="size-4 text-[#90978b] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
							</div>
							<h3 className="text-lg font-semibold">{item.title}</h3>
							<p className="mt-3 text-sm leading-6 text-[#656b5f]">{item.description}</p>
						</article>
					))}
				</div>

				<div className="mt-12 rounded-[8px] border border-[#d9d7cb] bg-[#10120f] p-5 text-white md:p-7">
					<div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
						<div>
							<div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-white/70">
								<Network className="size-3.5 text-[#9BE67D]" />
								Workflow coverage
							</div>
							<h3 className="text-balance text-3xl font-semibold leading-tight md:text-4xl">
								The employee acts where the work already happens.
							</h3>
							<p className="mt-4 max-w-xl text-sm leading-7 text-white/58">
								Connect tools, set the boundaries, and let Invook coordinate the repetitive pieces across email, browser tabs, docs, spreadsheets, APIs, and team chat.
							</p>
						</div>

						<div className="grid gap-3 sm:grid-cols-2">
							{capabilities.map((item) => (
								<div key={item.label} className="flex items-center gap-3 rounded-[8px] border border-white/10 bg-white/[0.04] p-3">
									<div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] bg-[#9BE67D]/12 text-[#9BE67D]">
										<item.icon className="size-4" />
									</div>
									<span className="text-sm text-white/78">{item.label}</span>
								</div>
							))}
						</div>
					</div>
				</div>

				<div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[8px] border border-[#d9d7cb] bg-[#ebe8dc] p-5 sm:flex-row sm:items-center">
					<div className="flex items-start gap-3">
						<BadgeCheck className="mt-1 size-5 shrink-0 text-[#2a7c45]" />
						<p className="max-w-3xl text-sm leading-6 text-[#4f554a]">
							Start with one role, then add more employees as your operating rhythm becomes clear.
						</p>
					</div>
					<Link href={APP_SIGN_UP_URL} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#175c2b]">
						Create your first employee
						<ArrowUpRight className="size-4" />
					</Link>
				</div>
			</div>
		</section>
	);
}

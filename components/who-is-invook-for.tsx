"use client";

import {
	Bot,
	CheckCircle2,
	ClipboardList,
	LockKeyhole,
	Route,
	ShieldCheck,
	SlidersHorizontal,
	Sparkles,
} from "lucide-react";

const steps = [
	{
		kicker: "01",
		title: "Describe the job",
		description: "Write the responsibility in plain English: what to watch, which tools to use, when to ask, and what done means.",
		icon: ClipboardList,
	},
	{
		kicker: "02",
		title: "Connect the workplace",
		description: "Attach apps, browser access, files, triggers, and contact methods with scoped permissions.",
		icon: Route,
	},
	{
		kicker: "03",
		title: "Review the handoff",
		description: "Every run leaves a clear trail: inputs, actions, outputs, approvals, and the final recommendation.",
		icon: CheckCircle2,
	},
];

const controls = [
	"Human approval for sensitive actions",
	"Role-based tool access",
	"Run history and reasoning trail",
	"Editable prompts and process rules",
];

export function WhoIsInvookFor() {
	return (
		<section id="how-it-works" className="bg-[#0b0d0a] py-16 text-white md:py-24">
			<div className="container mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
				<div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
					<div>
						<p className="mb-3 text-sm font-semibold uppercase text-[#9BE67D]">How it works</p>
						<h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight md:text-5xl">
							Autonomy that still feels accountable.
						</h2>
						<p className="mt-5 max-w-xl text-base leading-7 text-white/60">
							Invook is designed for delegated work, not mystery automation. You define the employee, grant only the tools it needs, and keep visibility into every action it takes.
						</p>

						<div className="mt-8 rounded-[8px] border border-white/12 bg-white/[0.045] p-5">
							<div className="flex items-center gap-2 text-sm font-semibold">
								<ShieldCheck className="size-4 text-[#9BE67D]" />
								Control surface
							</div>
							<div className="mt-5 grid gap-3">
								{controls.map((control) => (
									<div key={control} className="flex items-center gap-3 text-sm text-white/66">
										<LockKeyhole className="size-4 text-[#9BE67D]" />
										<span>{control}</span>
									</div>
								))}
							</div>
						</div>
					</div>

					<div className="grid gap-3">
						{steps.map((step) => (
							<article key={step.title} className="rounded-[8px] border border-white/12 bg-[#151713] p-5">
								<div className="flex flex-col gap-5 sm:flex-row">
									<div className="flex items-center gap-3 sm:w-48 sm:flex-col sm:items-start">
										<span className="text-sm font-semibold text-[#9BE67D]">{step.kicker}</span>
										<div className="flex size-11 items-center justify-center rounded-[8px] bg-[#9BE67D]/12 text-[#9BE67D]">
											<step.icon className="size-5" />
										</div>
									</div>
									<div>
										<h3 className="text-2xl font-semibold">{step.title}</h3>
										<p className="mt-3 max-w-2xl text-sm leading-7 text-white/58">{step.description}</p>
									</div>
								</div>
							</article>
						))}
					</div>
				</div>

				<div className="mt-12 grid gap-3 lg:grid-cols-4">
					{[
						{ value: "24/7", label: "employees that can watch triggers continuously", icon: Bot },
						{ value: "1000+", label: "apps and APIs through connected workflows", icon: Sparkles },
						{ value: "3 min", label: "to draft a first working responsibility", icon: SlidersHorizontal },
						{ value: "1 trail", label: "for every decision, action, and handoff", icon: ShieldCheck },
					].map((stat) => (
						<div key={stat.label} className="rounded-[8px] border border-white/12 bg-white/[0.04] p-5">
							<stat.icon className="mb-5 size-5 text-[#9BE67D]" />
							<p className="text-3xl font-semibold">{stat.value}</p>
							<p className="mt-2 text-sm leading-6 text-white/56">{stat.label}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

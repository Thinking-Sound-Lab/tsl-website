"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageSquareText, Sparkles } from "lucide-react";
import { APP_SIGN_UP_URL } from "@/lib/app-url";

export function CTASection() {
	return (
		<section className="bg-[#f7f7f2] py-16 text-[#20231d] md:py-24">
			<div className="container mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
				<div className="overflow-hidden rounded-[8px] border border-[#d9d7cb] bg-[#e9f2df]">
					<div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
						<div>
							<div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#3b6532]">
								<Sparkles className="size-3.5" />
								Your first AI employee
							</div>
							<h2 className="max-w-3xl text-balance text-4xl font-semibold leading-tight md:text-6xl">
								Start with one repetitive job your team should stop babysitting.
							</h2>
							<p className="mt-5 max-w-2xl text-base leading-7 text-[#596254]">
								Build the role, connect the right tools, and run it with approval gates until it earns more autonomy.
							</p>

							<div className="mt-8 flex flex-col gap-3 sm:flex-row">
								<Link
									href={APP_SIGN_UP_URL}
									className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#11140f] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#2a3225]"
								>
									Create an AI employee
									<ArrowUpRight className="size-4" />
								</Link>
								<Link
									href="/pricing"
									className="inline-flex h-11 items-center justify-center rounded-full border border-[#9fad95] bg-white/60 px-6 text-sm font-semibold text-[#20231d] transition-colors hover:bg-white"
								>
									Compare plans
								</Link>
							</div>
						</div>

						<div className="rounded-[8px] border border-[#b8c8ad] bg-white/70 p-5">
							<div className="flex items-center gap-2 text-sm font-semibold text-[#20231d]">
								<MessageSquareText className="size-4 text-[#2a7c45]" />
								Setup checklist
							</div>
							<div className="mt-5 space-y-4">
								{[
									"Pick a responsibility with a clear trigger",
									"Connect the apps and documents it needs",
									"Set approval rules for external actions",
									"Run, review, and promote when trusted",
								].map((item) => (
									<div key={item} className="flex items-start gap-3">
										<CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2a7c45]" />
										<span className="text-sm leading-6 text-[#4f5849]">{item}</span>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

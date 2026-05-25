"use client";

import { WAITLIST_URL } from "@/constants/site";

export function CTASection() {
  return (
    <section className="li-card-wash relative overflow-hidden border border-border/70 py-20 md:py-24">
      <div className="site-container relative z-10 text-center">
        <div className="mx-auto mb-8 h-px max-w-sm bg-[var(--brand-gradient)]" />
        <h2 className="text-4xl md:text-5xl lg:text-7xl tracking-tight mb-5 text-foreground font-medium text-balance">
          Join the private beta.
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
          Limited invites. Early users help shape the product for image and video semantic search.
        </p>
        
        <div className="flex justify-center">
          <a
            href={WAITLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center bg-foreground px-8 text-sm text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
          >
            Request Access
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
      
    </section>
  );
}

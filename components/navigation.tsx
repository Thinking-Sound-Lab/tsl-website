"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WAITLIST_URL } from "@/constants/site";

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-border/50 bg-background/90 backdrop-blur transition-colors duration-300">
      <div className="site-container">
        <div className="flex h-[52px] items-center justify-between">
          {/* Left: Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/svgs/web_logo.svg"
                alt="Invook"
                width={0}
                height={0}
                style={{ height: '1.5rem', width: 'auto' }}
                className="h-6 w-auto brightness-0"
                priority
              />
            </Link>
            <span className="hidden rounded-full border border-border/70 bg-[linear-gradient(90deg,rgba(150,231,249,0.35),rgba(255,191,248,0.35),rgba(253,237,186,0.55))] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/80 sm:inline-flex">
              Beta
            </span>
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex items-center justify-center space-x-10 absolute left-1/2 transform -translate-x-1/2">
            <a
              href="mailto:support@thinkingsoundlab.com"
              className="text-sm font-normal text-foreground/80 hover:text-foreground dark:text-foreground dark:hover:text-muted-foreground transition-colors"
            >
              Contact
            </a>
            <Link
              href="/changelog"
              className="text-sm font-normal text-foreground/80 hover:text-foreground dark:text-foreground dark:hover:text-muted-foreground transition-colors"
            >
              Changelog
            </Link>
          </div>

          {/* Right: Sign In & Download Buttons */}
          <div className="flex items-center space-x-3">
            <a
              href={WAITLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center justify-center px-3 py-1 border border-primary text-sm font-normal shadow-sm text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring transition-colors cursor-pointer"
            >
              Request Access
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-foreground hover:text-muted-foreground transition-colors"
              aria-label="Toggle mobile menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border bg-background">
            <div className="flex flex-col space-y-4 px-2">
              <a
                href="mailto:support@thinkingsoundlab.com"
                className="text-sm text-foreground hover:text-muted-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
              <Link
                href="/changelog"
                className="text-sm text-foreground hover:text-muted-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Changelog
              </Link>

              <a
                href={WAITLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2 mt-4 border border-transparent text-sm font-medium shadow-sm text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring"
              >
                Request Access
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
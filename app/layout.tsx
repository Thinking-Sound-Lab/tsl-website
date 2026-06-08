import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";
import { ConditionalLayout } from "@/components/conditional-layout";
import { Analytics } from "@vercel/analytics/react";

import { ThemeProvider } from "./theme-provider";
import { AuthInitializer } from "@/components/auth-initializer";
import { PostHogProvider } from "./posthog-provider";

const geist = Geist({
	variable: "--font-geist",
	subsets: ["latin"],
});

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL('https://invook.ai'),
	title: {
		template: "%s . Invook",
		default: "Invook | AI Employees for Workflows",
	},
	description: "Build AI employees that research, write, update tools, and hand off work across your business apps.",
	verification: {
		google: "vJ-6dPaGIkwacm6PDDYNLnbZAJVqClg6jDOa57rA424",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${geist.variable} ${inter.variable} antialiased`}
			>
				<PostHogProvider>
					<ThemeProvider
						attribute="class"
						defaultTheme="system"
						enableSystem
						disableTransitionOnChange
					>
						<AuthInitializer />
						<ConditionalLayout>{children}</ConditionalLayout>
						<Analytics />
					</ThemeProvider>
				</PostHogProvider>
			</body>
		</html>
	);
}

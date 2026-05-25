import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConditionalLayout } from "@/components/conditional-layout";
import { Analytics } from "@vercel/analytics/react";

import { ThemeProvider } from "./theme-provider";
import { AuthInitializer } from "@/components/auth-initializer";
import { PostHogProvider } from "./posthog-provider";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL('https://invook.ai'),
	title: {
		template: "%s . Invook",
		default: "Invook - Search your image & video library by natural language",
	},
	description: "Invook indexes and organizes your images and videos so you can search every frame with natural language. Private beta - request access.",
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
				className={`${inter.variable} antialiased`}
			>
				<PostHogProvider>
					<ThemeProvider
						attribute="class"
						defaultTheme="light"
						enableSystem={false}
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
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { FeaturesGrid } from "@/components/features-grid";
import { WhoIsInvookFor } from "@/components/who-is-invook-for";
import { CTASection } from "@/components/cta-section";

export function MainContent() {
	return (
		<div className="site-container">
			<div className="flex flex-col gap-24 md:gap-36 lg:gap-48">
				<Hero />
				<HowItWorks />
				<FeaturesGrid />
				<WhoIsInvookFor />
				<CTASection />
			</div>
		</div>
	);
}
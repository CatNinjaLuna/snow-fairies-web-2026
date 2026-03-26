import Navbar from "@/components/Navbar";
import Snowfall from "@/components/Snowfall";
import HomeSection from "@/components/sections/Home";
import AboutSection from "@/components/sections/About";
import WhatWeDoSection from "@/components/sections/WhatWeDo";
import GallerySection from "@/components/sections/Gallery";
import EventsSection from "@/components/sections/Events";
import StoriesSection from "@/components/sections/Stories";
import JoinSection from "@/components/sections/Join";
import ContactSection from "@/components/sections/Contact";

export default function Home() {
	return (
		<div className="min-h-screen">
			<Snowfall />
			<Navbar />
			<main>
				<HomeSection />
				<AboutSection />
				<WhatWeDoSection />
				<GallerySection />
				<EventsSection />
				<StoriesSection />
				<JoinSection />
				<ContactSection />
			</main>
		</div>
	);
}

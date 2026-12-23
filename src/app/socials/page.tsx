import { ResponsiveContainer } from "@/components/ui/responsive-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialLinks } from "@/components/ui/social-links";
import { socialLinks } from "@/config/social";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Socials",
  description: "Follow SYNQONIC across social, video, publishing, and community platforms.",
  openGraph: {
    title: "Socials - SYNQONIC",
    description: "Follow SYNQONIC across social, video, publishing, and community platforms.",
  },
};

export default function SocialsPage() {
  return (
    <ResponsiveContainer>
      <section className="page-section" aria-labelledby="socials-title">
        <SectionHeading
          title="Follow SYNQONIC."
          eyebrow="Socials - Official channels"
          description="Find SYNQONIC across our social, video, publishing, and streaming channels."
          headingId="socials-title"
        />
        <div className="mt-12 sm:mt-16">
          <SocialLinks links={socialLinks} variant="featured" ariaLabel="All official SYNQONIC social channels" />
        </div>
      </section>
    </ResponsiveContainer>
  );
}

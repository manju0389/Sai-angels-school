
import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import HomeBanner from "@/components/HomeBanner";
import AboutSection from "@/components/AboutSection";
import AcademicPrograms from "@/components/AcademicPrograms";
import ChairmanMessage from "@/components/ChairmanMessage";
import AmenitiesSection from "@/components/AmenitiesSection";
import HomeAdmission from "@/components/HomeAdmission";
import HomeGallery from "@/components/HomeGallery";
import HomeVideo from "@/components/HomeVideo";
import ToppersSection from "@/components/ToppersSection";
import SchoolTestinomial from "@/components/SchoolTestinomial";
import RecentNews from "@/components/RecentNews";
import ToughtDay from "@/components/ToughtDay";

// Homepage SEO Metadata
export const metadata: Metadata = {
  title: "Best CBSE School in Chikmagalur | Sai Angels School",

  description:
    "Sai Angels School, Chikmagalur, provides quality CBSE education, experienced teachers, excellent campus facilities and holistic development for students.",

  keywords: [
    "Sai Angels School",
    "Best CBSE School in Chikmagalur",
    "CBSE Schools in Chikmagalur",
    "Top Schools in Chikmagalur",
    "English Medium School in Chikmagalur",
    "Best Boarding School in Chikmagalur",
    "Quality Education in Chikmagalur",
    "Sai Angels CBSE School",
  ],

  authors: [
    {
      name: "Sai Angels School",
    },
  ],

  alternates: {
    canonical: "https://www.saiangelsschool.com/",
  },

  openGraph: {
    title: "Best CBSE School in Chikmagalur | Sai Angels School",

    description:
      "Discover quality CBSE education, experienced teachers, modern campus facilities and holistic student development at Sai Angels School, Chikmagalur.",

    url: "https://www.saiangelsschool.com/",
    siteName: "Sai Angels School",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sai Angels School - Best CBSE School in Chikmagalur",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Sai Angels School | Best CBSE School in Chikmagalur",
    description:
      "Quality CBSE education and holistic student development at Sai Angels School, Chikmagalur.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">

      {/* Header and Banner */}
      <div className="relative w-full">
        <HomeBanner />
        <Header isHome={true} />
      </div>

      <main className="flex-1">

        {/* About the Institution */}
        <AboutSection />

        {/* Academic Programs */}
        <AcademicPrograms />

        {/* Chairman's Message */}
        <ChairmanMessage />

        {/* Campus Facilities */}
        <AmenitiesSection />

        {/* Admissions + Thought of the Day */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div>
            <ToughtDay />
          </div>

          <div>
            <HomeAdmission />
          </div>
        </section>

        {/* Toppers Section */}
        <ToppersSection />

        {/* Gallery */}
        <HomeGallery />

        {/* Videos */}
        <HomeVideo />

        {/* News and Testimonials */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div>
            <RecentNews />
          </div>

          <div>
            <SchoolTestinomial />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

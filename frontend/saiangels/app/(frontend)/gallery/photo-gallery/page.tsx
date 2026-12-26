
import PhotoClient from "./PhotoClient";
import { Metadata } from "next";

// SEO metadata for the Achievements page.
export const metadata: Metadata = {
  title: "Sai Angels Schools - Photo Gallery | Chikmagalur",
  description: "Explore the Photo gallery of Sai Angels CBSE School, Chikmagalur, showcasing school activities, events, celebrations, achievements, and memorable moments from campus.",
  // Keywords relevant to the school and its educational services.
  keywords: [ "Chikmagalur best school", "Top CBSE School in Chikmagalur", "Best Boarding School in Chikmagalur",
    "Best Primary School in Chikmagalur", "Best Campus in Chikmagalur", "CBSE School",
  ],

  // Canonical URL for search engine indexing.
  alternates: {
    canonical:
      "https://www.saiangelsinstitutions.com/gallery/photo-gallery",
  },

  // Open Graph metadata for social media sharing.
  openGraph: {
    title: "Sai Angels Schools - Photo Gallery | Chikmagalur",
    description: "Explore the Photo gallery of Sai Angels CBSE School, Chikmagalur, showcasing school activities, events, celebrations, achievements, and memorable moments from campus.",
    url: "https://www.saiangelsinstitutions.com/gallery/photo-gallery",
    siteName: "Sai Angels Schools",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};


// Render the Achievements page.
export default function VideoGalleryPage() {
  return <PhotoClient />;
}
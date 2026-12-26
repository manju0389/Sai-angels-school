import WorkingHourClient from "./WorkingHourClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sai Angels Schools - Working Hour | Top CBSE School in Chikmagalur",
  description:"Discover the vision behind Sai Angels Schools, Chikmagalur. Explore quality education at the Top CBSE School, Best Boarding School and Best PU College in Chikmagalur.",

  keywords:[
    "Chikmagalur best school", "Top CBSE School in Chikmagalur",
    "Best Boarding School in Chikmagalur", "best primary school in chikmagalur", "best campus in Chikmagalur"
  ],

  alternates: {
    canonical: "https://www.saiangelsschool.com/admission/working-hours",
  },

  openGraph:{
    title:"Sai Angels Schools - Working Hour | Top CBSE School in Chikmagalur",
    description:"Discover the vision behind Sai Angels Schools, Chikmagalur. Explore quality education at the Top CBSE School, Best Boarding School and Best PU College in Chikmagalur.",
    locale: "en_IN",
    type: "website",
  }
};


export default function Page(){
 return <WorkingHourClient/>;
}
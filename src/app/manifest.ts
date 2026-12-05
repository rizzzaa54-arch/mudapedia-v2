import type { MetadataRoute } from "next";
import { COMPANY_PROFILE } from "@/data/company";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY_PROFILE.name,
    short_name: "MUDAPEDIA",
    description: COMPANY_PROFILE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#03050A",
    theme_color: "#03050A",
    lang: "id",
  };
}
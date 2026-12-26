import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("seo.doctorsTitle", "seo.doctorsDescription", "/doctors");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

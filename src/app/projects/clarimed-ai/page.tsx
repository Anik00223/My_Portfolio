import type { Metadata } from "next";
import { ClariMedCaseStudyView } from "@/components/ClariMedCaseStudyView";

export const metadata: Metadata = {
  title: "ClariMed AI Case Study — Anik Das | AMRIT 2026",
  description:
    "ClariMed AI: Verifying Multilingual Medication Understanding in Assamese and Bengali through Slot-Grounded Teach-Back. Oral research presentation at AMRIT 2026.",
};

export default function ClariMedCaseStudyPage() {
  return <ClariMedCaseStudyView />;
}

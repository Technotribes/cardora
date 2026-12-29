import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PublicWeddingView } from "@/components/animated-invite/public-wedding-view";
import { TemplateWatermark } from "@/components/landing/template-watermark";
import { getDemoInviteData } from "@/lib/demo-invite-data";

export function WhisperedVowsExperience() {
  return (
    <>
      <TemplateWatermark color="#5A4830" />
      <Link
        href="/templates/whispered-vows"
        className="fixed top-5 left-5 z-[101] flex items-center gap-1.5 rounded-full bg-white/70 px-4 py-2 text-xs font-medium text-[#3A2818] shadow-sm backdrop-blur-md hover:bg-white/90"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back
      </Link>
      <PublicWeddingView invite={getDemoInviteData("whispered-vows")} isDemo />
    </>
  );
}

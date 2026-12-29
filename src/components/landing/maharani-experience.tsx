import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PublicWeddingView } from "@/components/animated-invite/public-wedding-view";
import { TemplateWatermark } from "@/components/landing/template-watermark";
import { getDemoInviteData } from "@/lib/demo-invite-data";

export function MaharaniExperience() {
  return (
    <>
      <TemplateWatermark color="#8B7355" />
      <Link
        href="/templates/the-maharani"
        className="fixed top-5 left-5 z-[101] flex items-center gap-1.5 rounded-full bg-white/70 px-4 py-2 text-xs font-medium text-[#2A1208] shadow-sm backdrop-blur-md hover:bg-white/90"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back
      </Link>
      <PublicWeddingView invite={getDemoInviteData("the-maharani")} isDemo />
    </>
  );
}

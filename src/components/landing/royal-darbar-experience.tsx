import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PublicWeddingView } from "@/components/animated-invite/public-wedding-view";
import { TemplateWatermark } from "@/components/landing/template-watermark";
import { getDemoInviteData } from "@/lib/demo-invite-data";

export function RoyalDarbarExperience() {
  return (
    <>
      <TemplateWatermark color="#6D1F2A" />
      <Link
        href="/templates/the-royal-darbar"
        className="fixed top-5 left-5 z-[101] flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-[#6D1F2A] shadow-sm backdrop-blur-md hover:bg-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back
      </Link>
      <PublicWeddingView invite={getDemoInviteData("the-royal-darbar")} isDemo />
    </>
  );
}

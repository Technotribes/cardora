import { notFound, redirect } from "next/navigation";
import { type Metadata } from "next";
import type { ComponentType } from "react";
import { HideWatermarkForAdmin } from "@/components/animated-invite/shared/watermark-visibility";
import { getTemplateById, TEMPLATES } from "@/lib/template-data";
import { pageTitle } from "@/lib/platform";
import { MaharaniExperience } from "@/components/landing/maharani-experience";
import { AzureVowsExperience } from "@/components/landing/azure-vows-experience";
import { WhisperedVowsExperience } from "@/components/landing/whispered-vows-experience";
import { JardinEternelExperience } from "@/components/landing/jardin-eternel-experience";
import { RoyalDarbarExperience } from "@/components/landing/royal-darbar-experience";
import { KamalBaghExperience } from "@/components/landing/kamal-bagh-experience";
import { NoirAtelierExperience } from "@/components/landing/noir-atelier-experience";
import { MaisonBlancheExperience } from "@/components/landing/maison-blanche-experience";
import { LumiereInsightsExperience } from "@/components/landing/lumiere-insights-experience";
import { AuricTouchExperience, ObsidianCipherExperience } from "@/components/landing/qr-nfc-experience";
import { ChateauDuNordExperience, TheCosmopolitanExperience } from "@/components/landing/multi-country-experience";

const LIVE_PREVIEWS: Record<string, ComponentType> = {
  "jardin-eternel": JardinEternelExperience,
  "the-royal-darbar": RoyalDarbarExperience,
  "kamal-bagh": KamalBaghExperience,
  "the-maharani": MaharaniExperience,
  "azure-vows": AzureVowsExperience,
  "whispered-vows": WhisperedVowsExperience,
  "noir-atelier": NoirAtelierExperience,
  "maison-blanche": MaisonBlancheExperience,
  "lumiere-insights": LumiereInsightsExperience,
  "auric-touch": AuricTouchExperience,
  "obsidian-cipher": ObsidianCipherExperience,
  "chateau-du-nord": ChateauDuNordExperience,
  "the-cosmopolitan": TheCosmopolitanExperience,
};

export const revalidate = 86400;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return Object.keys(LIVE_PREVIEWS).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const template = getTemplateById(id);
  if (!template) return { title: pageTitle("Preview") };
  return {
    title: pageTitle(`${template.name} Preview`),
    description: template.description,
  };
}

export default async function TemplatePreviewPage({ params }: Props) {
  const { id } = await params;
  const template = getTemplateById(id);
  if (!template) notFound();

  const Experience = LIVE_PREVIEWS[id];
  if (!Experience) redirect(`/templates/${id}`);

  return (
    <HideWatermarkForAdmin>
      <Experience />
    </HideWatermarkForAdmin>
  );
}

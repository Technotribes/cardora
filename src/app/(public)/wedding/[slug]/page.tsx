import { notFound } from "next/navigation";
import { isAdminUserId, withAdminAccess } from "@/server/admin";
import { getWeddingInviteBySlug } from "@/server/db/queries/wedding";
import { PublicWeddingView } from "@/components/animated-invite/public-wedding-view";
import { platform, pageTitle } from "@/lib/platform";
import { getDemoInviteData } from "@/lib/demo-invite-data";
import { getAnimatedTemplate } from "@/lib/templates/animated-templates";
import type { Metadata } from "next";

const demo = platform.demoData;

type StoredInvite = NonNullable<Awaited<ReturnType<typeof getWeddingInviteBySlug>>>;

async function loadInvite(slug: string) {
  const stored = await getWeddingInviteBySlug(slug);
  if (!stored) return null;
  const isAdminOwned = await isAdminUserId(stored.userId);
  return { invite: withAdminAccess(stored, isAdminOwned), isAdminOwned };
}

function getFullSample(invite: StoredInvite) {
  const template = getAnimatedTemplate(invite.templateId);
  if (invite.isPaid || !template?.showsOnlySampleUntilPaid) return null;
  return { ...getDemoInviteData(invite.templateId), slug: invite.slug };
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const loaded = await loadInvite(slug);

  if (!loaded) {
    return { title: pageTitle("Invite Not Found") };
  }

  const { groomName, brideName, story } = getFullSample(loaded.invite) ?? loaded.invite;
  const names = [groomName, brideName].filter(Boolean).join(" & ");

  return {
    title: names ? `${names} - Wedding Invite` : pageTitle("Wedding Invite"),
    description: story
      ? story.slice(0, 160)
      : "You're invited to celebrate our special day!",
  };
}

export default async function PublicWeddingPage({ params }: Props) {
  const { slug } = await params;
  const loaded = await loadInvite(slug);

  if (!loaded) {
    notFound();
  }

  const { invite, isAdminOwned } = loaded;

  const isDemo = !invite.isPaid;

  const fullSample = getFullSample(invite);

  if (fullSample) {
    return <PublicWeddingView invite={fullSample} isDemo />;
  }

  return (
    <PublicWeddingView
      invite={{
        slug: invite.slug,
        templateId: invite.templateId,
        groomName: isDemo ? demo.groomName : (invite.groomName ?? "Groom"),
        brideName: isDemo ? demo.brideName : (invite.brideName ?? "Bride"),
        weddingDate: isDemo ? demo.weddingDate : invite.weddingDate,
        receptionDate: invite.receptionDate,
        venue: isDemo ? demo.venue : invite.venue,
        venueAddress: isDemo ? demo.venueAddress : invite.venueAddress,
        story: isDemo ? demo.story : invite.story,
        heroImage: isDemo ? demo.heroImage : invite.heroImage,
        galleryImages: isDemo ? [...demo.galleryImages] : (invite.galleryImages ?? []),
        musicUrl: invite.musicUrl,
        isPaid: invite.isPaid,
        couplePhoto: isDemo ? demo.couplePhoto : invite.couplePhoto,
        backgroundImage: isDemo ? demo.backgroundImage : invite.backgroundImage,
        weddingTime: invite.weddingTime,
        groomFatherName: invite.groomFatherName,
        groomMotherName: invite.groomMotherName,
        brideFatherName: invite.brideFatherName,
        brideMotherName: invite.brideMotherName,
        events: invite.events ?? null,
        coupleMessage: invite.coupleMessage,
        extraData: invite.extraData ?? null,
      }}
      isDemo={isDemo}
      hideWatermark={isAdminOwned}
    />
  );
}

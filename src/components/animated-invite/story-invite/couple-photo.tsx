import Image from "next/image";
import { cn } from "@/lib/utils";

export function CouplePhoto({
  src,
  names,
  className,
}: {
  src: string;
  names: string;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={src} alt={names} fill unoptimized className="object-cover" />
    </div>
  );
}

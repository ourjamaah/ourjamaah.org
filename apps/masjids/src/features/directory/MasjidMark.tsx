import { MosqueIcon } from "lucide-react";
import type { Masjid } from "@/lib/masjid-schema";

const sizes = { upcoming: 32, list: 44, pinned: 48, detail: 64 } as const;

export function MasjidMark({
  masjid,
  variant = "list",
}: {
  masjid: Masjid;
  variant?: keyof typeof sizes;
}) {
  const size = sizes[variant];
  if (!masjid.logo) {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size }}
        className="grid shrink-0 place-items-center rounded-sm bg-muted text-primary"
      >
        <MosqueIcon size={size / 2} />
      </span>
    );
  }

  return (
    <img
      src={`/masjid-logos/${masjid.logo}.png`}
      alt=""
      style={{ width: size, height: size }}
      width={size}
      height={size}
      className="shrink-0 rounded-sm bg-logo-tile object-contain brightness-(--logo-brightness)"
    />
  );
}

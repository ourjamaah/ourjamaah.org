import { ChevronDownIcon } from "lucide-react";
import type { Masjid } from "@/lib/masjid-schema";
import type { Venue } from "@/lib/shown";
import { Directions, PinButton } from "./MasjidDetail";
import { MasjidMark } from "./MasjidMark";

/** Narrow rows keep a full-width location when the actions wrap. */
export const HEAD = {
  row: "flex min-h-11 items-center gap-2 pr-26 @max-[17rem]/directory:flex-wrap @max-[17rem]/directory:pr-0",
  chevron: "group-aria-expanded/row:rotate-180",
  name: "min-w-0 flex-1 @max-[17rem]/directory:min-w-24",
  actions:
    "absolute top-0 right-0 flex gap-1.5 @max-[17rem]/directory:static @max-[17rem]/directory:mt-2",
} as const;

/** Chevron, masjid mark and name, inside the caller's trigger. */
export function HeadName({ masjid }: { masjid: Masjid }) {
  return (
    <>
      <ChevronDownIcon
        aria-hidden="true"
        className={`size-4 shrink-0 ${HEAD.chevron}`}
      />
      <MasjidMark masjid={masjid} />
      <span className={HEAD.name}>{masjid.name}</span>
    </>
  );
}

/** Directions and Pin beside the name. The caller keeps the relative wrapper and any comment. */
export function HeadActions({
  masjid,
  venue,
  pinned,
  onPin,
}: {
  masjid: Masjid;
  venue?: Venue;
  pinned: boolean;
  onPin: () => void;
}) {
  return (
    <div className={HEAD.actions}>
      <Directions masjid={masjid} venue={venue} iconOnly />
      <PinButton masjid={masjid} pinned={pinned} onPin={onPin} iconOnly />
    </div>
  );
}

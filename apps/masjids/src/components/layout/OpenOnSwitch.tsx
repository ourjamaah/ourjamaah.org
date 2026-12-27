import { useId, useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { OPEN_ON, OPEN_ON_KEY, type OpenOn } from "@/lib/opening";

// Storage may be blocked; the choice then lasts until the page closes.
function read(): OpenOn {
  try {
    const saved = localStorage.getItem(OPEN_ON_KEY);
    return OPEN_ON.find(([value]) => value === saved)?.[0] ?? "auto";
  } catch {
    return "auto";
  }
}

/** Which screen the site opens on. Auto saves nothing: Pinned once a masjid is pinned, Find before. */
export default function OpenOnSwitch() {
  const [choice, setChoice] = useState(read);
  const labelId = useId();

  return (
    <div className="mt-3 flex flex-wrap items-center gap-3">
      <span id={labelId} className="text-sm text-muted-foreground">
        Open on
      </span>
      <ToggleGroup
        aria-labelledby={labelId}
        value={[choice]}
        // Pressing the active choice again must not leave none selected.
        onValueChange={([value]) => {
          if (!value) return;
          try {
            if (value === "auto") localStorage.removeItem(OPEN_ON_KEY);
            else localStorage.setItem(OPEN_ON_KEY, value);
          } catch {
            // Ignored on purpose, see read.
          }
          setChoice(value as OpenOn);
        }}
        size="touch"
        variant="underline"
        className="flex-wrap gap-1"
      >
        {OPEN_ON.map(([value, label]) => (
          <ToggleGroupItem key={value} value={value}>
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

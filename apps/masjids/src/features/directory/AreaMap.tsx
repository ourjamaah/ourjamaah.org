import { MapIcon } from "lucide-react";
import { Component, lazy, Suspense, type ReactNode } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MAP_HELP } from "@/lib/wording";
import type { MapViewProps } from "./MapView";

const MapView = lazy(() => import("./MapView"));

/** Takes the loaded map's height: its help text, map and masjid picker. */
function MapLoading() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">{MAP_HELP}</p>
      <div className="relative h-80 overflow-clip rounded-lg border">
        <Skeleton className="size-full motion-reduce:animate-none" />
        <p role="status" className="absolute inset-0 grid place-items-center">
          Loading map…
        </p>
      </div>
      <div className="h-17" />
    </div>
  );
}

class MapError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <Alert variant="warning" role="alert">
        Map unavailable. Use the directory above for directions.
      </Alert>
    ) : (
      this.props.children
    );
  }
}

/** The search field (`children`) with the Map button beside it, and the map below. */
export function AreaMap({
  children,
  open,
  onOpenChange,
  ...map
}: MapViewProps & {
  children: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-start gap-2">
        {children}
        <Button
          // Matches the search field's height and keeps one width.
          className="min-h-13 shrink-0"
          variant="outline"
          size="touch"
          aria-expanded={open}
          aria-controls="area-map"
          onClick={() => onOpenChange(!open)}
        >
          <MapIcon aria-hidden="true" />
          Map
        </Button>
      </div>
      <div id="area-map" hidden={!open}>
        {open && (
          <MapError>
            <Suspense fallback={<MapLoading />}>
              <MapView {...map} />
            </Suspense>
          </MapError>
        )}
      </div>
    </div>
  );
}

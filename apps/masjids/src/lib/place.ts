import { milesBetween, type Point } from "./distance";
import { TAMPA_POINT } from "./time";

const DOWNTOWN: Point = {
  lat: TAMPA_POINT.latitude,
  lng: TAMPA_POINT.longitude,
};

/** Even-odd ray cast over flat [lng, lat, lng, lat…] rings, so holes count as outside. */
function inside({ lat, lng }: Point, rings: readonly number[][]): boolean {
  let odd = false;
  for (const ring of rings)
    for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
      const [x1, y1, x2, y2] = [ring[i], ring[i + 1], ring[j], ring[j + 1]];
      if (
        y1 > lat !== y2 > lat &&
        lng < ((x2 - x1) * (lat - y1)) / (y2 - y1) + x1
      )
        odd = !odd;
    }
  return odd;
}

const POINTS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

/** "77 mi NE of Tampa", measured from downtown. */
function fromTampa(here: Point): string {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const [from, to] = [radians(DOWNTOWN.lat), radians(here.lat)];
  const east = radians(here.lng - DOWNTOWN.lng);
  const bearing = Math.atan2(
    Math.sin(east) * Math.cos(to),
    Math.cos(from) * Math.sin(to) -
      Math.sin(from) * Math.cos(to) * Math.cos(east),
  );
  const point = POINTS[(Math.round(bearing / (Math.PI / 4)) + 8) % 8];
  const miles = Math.round(milesBetween(DOWNTOWN, here));
  return `${miles.toLocaleString("en-US")} mi ${point} of Tampa`;
}

/**
 * A name for a position, worked out in the browser so the position is never sent.
 * The ZIP shapes are simplified, so beside a border it may name the next ZIP.
 */
export async function placeOf(
  here: Point,
): Promise<{ town: string; zip?: string }> {
  // The saved position is rounded to three decimals; naming the same point
  // keeps the name from changing between a fresh and a saved position.
  const point = {
    lat: Math.round(here.lat * 1000) / 1000,
    lng: Math.round(here.lng * 1000) / 1000,
  };
  const { default: areas } = await import("@/data/zip-areas.json");
  const area = areas.find(({ rings }) => inside(point, rings));
  return area ? { town: area.town, zip: area.zip } : { town: fromTampa(point) };
}

/** Near Tampa the clock is Tampa's, whatever zone the device is set to. */
export const inTampaZone = (here: Point) => milesBetween(DOWNTOWN, here) < 100;

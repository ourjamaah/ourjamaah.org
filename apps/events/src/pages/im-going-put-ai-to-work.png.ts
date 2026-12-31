import { readFile } from "node:fs/promises";

// The story picture from flyers/attending.py. /thanks/ shows it and the Worker attaches it to the confirmation email.
export const GET = async () =>
  new Response(
    new Uint8Array(await readFile("flyers/exports/attending-ticket-story.png")),
    { headers: { "Content-Type": "image/png" } },
  );

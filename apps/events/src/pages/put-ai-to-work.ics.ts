import { ics } from "@/data/calendar";

export const GET = () =>
  new Response(ics(), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });

import { create } from "@grabreu/aduana";
import { env } from "cloudflare:workers";

export const api = create({
  baseURL: env.FEED_URL,
});

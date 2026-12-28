import { defineMiddleware } from "astro:middleware";
import { absolute } from "../lib/shared.mjs";
export const onRequest = defineMiddleware(({ url, redirect }, next) => {
  if (
    url.hostname === "brechas-ec.vercel.app" &&
    !url.pathname.startsWith("/api/")
  )
    return redirect(absolute(url.pathname + url.search), 308);
  return next();
});

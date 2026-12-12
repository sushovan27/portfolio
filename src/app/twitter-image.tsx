// X/Twitter shows the same card as Open Graph. Route settings are declared here, not re-exported, so Next.js can read them.
export { default, alt, size, contentType } from "./opengraph-image";
export const dynamic = "force-static";

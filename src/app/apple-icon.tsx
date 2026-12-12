import { ImageResponse } from "next/og";

// Home-screen icon for iPhone and iPad: the same S mark as icon.svg, as a 180px PNG.
export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0B0B0A" }}>
        <svg width="150" height="150" viewBox="0 0 64 64">
          <path
            d="M43.5 19.5c-3-2.3-6.7-3.5-11.3-3.5-8.2 0-13.7 4.1-13.7 10.2 0 5.8 4.3 8.2 12.6 10l2.6.6c4 .9 5.4 1.8 5.4 3.6 0 2.1-2.2 3.4-6 3.4-4.3 0-8.1-1.5-11.4-4.5l-5.1 6.1c4.2 3.8 9.9 5.8 16.2 5.8 9 0 15-4.3 15-11 0-5.7-3.6-8.5-12.2-10.4l-2.8-.6c-4.2-.9-5.7-1.7-5.7-3.4 0-1.7 1.9-2.8 5-2.8 3.4 0 6.3 1 9 3.1z"
            fill="#F3F1EA"
          />
        </svg>
      </div>
    ),
    size,
  );
}

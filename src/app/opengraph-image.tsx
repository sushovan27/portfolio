import { ImageResponse } from "next/og";
import profile from "@/content/profile.json";
import { projects } from "@/lib/projects";

// The link preview card for LinkedIn, WhatsApp, X, Discord and search results. Rendered once at build time.
export const dynamic = "force-static";
export const alt = "Sushovan Halder: I build, break down and improve ideas through code.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same palette as globals.css; one dot per project, coloured by area like the 3D constellation.
const AREA: Record<string, string> = {
  hackathon: "#E3A04A",
  security: "#FF6A3D",
  systems: "#4FB3A8",
  web: "#C9C6BC",
  writing: "#8F8C82",
};
const dotColor = (areas: string[]) => AREA[areas.find((a) => a in AREA) ?? "web"];

export default function OpengraphImage() {
  const { education } = profile;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(60% 70% at 85% 15%, rgba(227,160,74,0.18), transparent 70%), radial-gradient(50% 60% at 95% 95%, rgba(255,106,61,0.12), transparent 70%), #0B0B0A",
          color: "#F3F1EA",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 34, letterSpacing: "-0.02em" }}>{profile.name}</div>
          <div style={{ display: "flex", gap: 14 }}>
            {projects.map((p) => (
              <div key={p.slug} style={{ width: 14, height: 14, borderRadius: 999, background: dotColor(p.areas) }} />
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 92, lineHeight: 1.02, letterSpacing: "-0.04em", maxWidth: 1000 }}>
            {/* The renderer lays out each element as a block, so the last word and its full stop share one row. */}
            <span>I build, break down and improve ideas through</span>
            <span style={{ display: "flex" }}>
              code<span style={{ color: "#FF6A3D" }}>.</span>
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#8F8C82",
            borderTop: "1px solid #2E2D29",
            paddingTop: 24,
          }}
        >
          <div>{`${education.degree.replace("B.Tech, ", "B.Tech ")} · ${education.institutionShort}`}</div>
          <div>sushovanhalder.me</div>
        </div>
      </div>
    ),
    size,
  );
}

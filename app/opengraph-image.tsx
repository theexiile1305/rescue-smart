import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Rescue Smart: Erste-Hilfe-Kurse für Betriebe & Führerschein";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#ffffff",
        borderBottom: "24px solid #1d4ed8",
      }}
    >
      {}
      <img src={logoSrc} width={600} height={205} alt="" />
      <div
        style={{
          marginTop: 48,
          fontSize: 56,
          fontWeight: 700,
          color: "#1e293b",
        }}
      >
        Schnell handeln. Leben retten.
      </div>
      <div style={{ marginTop: 20, fontSize: 32, color: "#475569" }}>
        Erste-Hilfe-Kurse für Betriebe & Führerschein
      </div>
    </div>,
    size,
  );
}

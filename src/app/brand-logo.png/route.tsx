import { ImageResponse } from "next/og";

/**
 * Serves a 512x512 square PNG brand emblem for Organization/Person JSON-LD.
 */
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1f1b16",
          color: "#fdfbf7",
          borderRadius: "96px",
          borderBottom: "28px solid #b93815",
        }}
      >
        <div
          style={{
            fontSize: 210,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          01
        </div>
      </div>
    ),
    {
      width: 512,
      height: 512,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    }
  );
}

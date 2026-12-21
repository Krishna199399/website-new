import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

/** Generates the 32x32 PNG favicon matching the studio '01' emblem. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1f1b16",
          color: "#fdfbf7",
          borderRadius: "6px",
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: "-0.04em",
          borderBottom: "3px solid #b93815",
        }}
      >
        01
      </div>
    ),
    { ...size }
  );
}

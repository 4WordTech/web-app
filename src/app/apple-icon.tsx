import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#030C1A",
          borderRadius: 36,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 110,
            height: 110,
            borderRadius: 24,
            background: "#FFFFFF",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: "#204C99",
              fontFamily: "system-ui, sans-serif",
              lineHeight: 1,
            }}
          >
            4
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

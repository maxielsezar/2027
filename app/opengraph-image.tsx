import { ImageResponse } from "next/og";

export const alt = "Con amor de Maxi para Barbi, con un corazón y un mensaje de Año Nuevo";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 48,
          background: "linear-gradient(135deg, #190e20 0%, #382039 100%)",
          color: "#fff4e9",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "64px 76px",
            border: "1px solid rgba(241, 203, 184, 0.3)",
            borderRadius: 28,
            background: "linear-gradient(145deg, #2c192c 0%, #44253c 100%)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 700,
            }}
          >
            <div
              style={{
                color: "#f3d9a1",
                fontSize: 20,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              una carta de año nuevo
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Georgia, serif",
                fontSize: 66,
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
                marginBottom: 24,
              }}
            >
              <span>Con amor de Maxi</span>
              <span>para Barbi</span>
            </div>
            <div
              style={{
                color: "#d8b8b3",
                fontFamily: "Georgia, serif",
                fontSize: 24,
                lineHeight: 1.4,
              }}
            >
              Fuiste lo mejor de mi 2026 y te quiero en mi 2027.
            </div>
          </div>
          <div
            style={{
              width: 230,
              height: 230,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              border: "1px solid rgba(238, 156, 167, 0.4)",
              borderRadius: "50%",
              background: "rgba(238, 156, 167, 0.08)",
              color: "#ee9ca7",
              fontSize: 142,
              lineHeight: 1,
            }}
          >
            ♥
          </div>
        </div>
      </div>
    ),
    size,
  );
}

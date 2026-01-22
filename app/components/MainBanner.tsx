import Image from "next/image";

export default function MainBanner() {
  return (
    <div className="border-b-2 border-[#ECECEC]">
      <div className="relative mx-auto mb-11 h-[475px] w-[750px] overflow-hidden circle-main">

        {/* Wrapper */}
        <div className="absolute left-0 top-0 h-[750px] w-[750px] circle-wrapper">

          {/* Layer 1 */}
          <div
            className="absolute inset-0 rounded-full layer-1"
            style={{
              background:
                "radial-gradient(circle at center, transparent 0%, var(--primary-blue-glow) 50%, transparent 100%)",
            }}
          />

          {/* Layer 2 */}
          <div
            className="absolute rounded-full layer-2"
            style={{
              width: "561px",
              height: "561px",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle at center, transparent 0%, rgba(24, 140, 255, 0.1) 50%, transparent 100%)",
            }}
          />

          {/* Layer 3 */}
          <div
            className="absolute rounded-full layer-3"
            style={{
              width: "406px",
              height: "406px",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle at center, transparent 0%, rgba(24, 140, 255, 0.12) 50%, transparent 100%)",
            }}
          />

          {/* Layer 4 */}
          <div
            className="absolute rounded-full layer-4"
            style={{
              width: "278px",
              height: "278px",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle at center, transparent 0%, rgba(24, 140, 255, 0.15) 50%, transparent 100%)",
            }}
          />

          {/* Layer 5 */}
          <div
            className="absolute rounded-full layer-5"
            style={{
              width: "226px",
              height: "226px",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle at center, #ffffff 0%, rgb(243 247 252 / 54%) 100%)",
            }}
          />

          {/* Center Logo */}
          <div
            className="absolute layer-logo"
            style={{
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <Image
              src="/images/big-logo.svg"
              alt="Lock Leaks"
              width={150}
              height={150}
              priority
            />
          </div>

          {/* Floating Icons (EXACT positions) */}

          {/* Reddit */}
          <div className="absolute" style={{ left: "115.225px", top: "373.225px" }}>
            <Icon src="/images/reddit.svg" alt="Reddit" />
          </div>

          {/* Telegram */}
          <div
            className="absolute"
            style={{ left: "150.97075140626316px", top: "226.27868692688168px" }}
          >
            <Icon src="/images/telegram.svg" alt="Telegram" />
          </div>

          {/* Instagram */}
          <div
            className="absolute"
            style={{ left: "275.97075140626316px", top: "135.46087092621158px" }}
          >
            <Icon src="/images/instagram.svg" alt="Instagram" />
          </div>

          {/* Google */}
          <div
            className="absolute"
            style={{ left: "425.4792485937369px", top: "140.46087092621161px" }}
          >
            <Icon src="/images/google.svg" alt="Google" />
          </div>

          {/* OnlyFans */}
          <div
            className="absolute"
            style={{ left: "535.4792485937369px", top: "240.2786869268817px" }}
          >
            <Icon src="/images/of.svg" alt="OnlyFans" />
          </div>

          {/* X */}
          <div className="absolute" style={{ left: "560.225px", top: "373.225px" }}>
            <Icon src="/images/x.svg" alt="X" />
          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[120px]"
          style={{
            background: "linear-gradient(to bottom, transparent 0%, white 100%)",
          }}
        />
      </div>
    </div>
  );
}

/* ---------- Reusable Icon ---------- */

function Icon({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="flex items-center justify-center"
      style={{
        width: "71.55px",
        height: "71.55px",
        borderRadius: "35.775px",
        backgroundColor: "var(--primary-blue-icon-bg)",
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={27.9}
        height={27.9}
        className="object-contain"
      />
    </div>
  );
}

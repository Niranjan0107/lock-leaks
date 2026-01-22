import Image from "next/image";

export default function AboutContent() {
  return (
    <div className="mx-auto my-11 flex w-full md:w-[900px] flex-col items-center gap-[42px]">
      
      {/* Heading + Description */}
      <div className="flex w-full flex-col items-center gap-8">
        <h1
          className="flex text-[35px] md:text-[42px] leading-[60px] md:leading-[84px]  flex-col md:flex-row w-full items-center justify-center gap-4 text-center"
          style={{
            color: "var(--text-dark)",
          }}
        >
          {/* Remove pill */}
          <span
            className="inline-flex items-center justify-center rounded-full px-8 py-2 text-[35px] md:text-[68px] italic"
            style={{
              background:
                "radial-gradient(circle, var(--primary-blue-soft) 0%, var(--primary-blue-deep) 100%)",
            }}
          >
            <span className="px-2"
              style={{
                background:
                  "radial-gradient(ellipse 100% 90% at 50% 55%, var(--gradient-text-light) 0%, var(--gradient-text-blue) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Remove
            </span>
          </span>

          {/* Text */}
          <span className="text-[35px] md:text-[68px]">Leaked Content</span>
        </h1>

        <p
          className="w-full md:w-[717px] text-center"
          style={{
            fontSize: "22px",
            lineHeight: "36px",
            color: "var(--text-secondary)",
          }}
        >
          We scan the web for stolen photos &amp; videos and remove them fast.
          <br />
          <b>Your leak check is 100% free.</b>
        </p>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-4 flex-col md:flex-row">

        {/* Primary CTA */}
  <button
  className="relative flex h-[74px] items-center justify-center gap-3 overflow-hidden rounded-full px-8 text-[20px] font-medium transition-opacity hover:opacity-90"
  style={{
    backgroundColor: "var(--primary-blue)", // solid color
    backgroundImage: 'url("/images/btn-bg.png")', // image on top
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
  }}
>

  <span className="relative z-10 pr-[40px]">
    Get Started Free
  </span>

  {/* Arrow */}
  <span className="absolute right-3 z-10">
    <div
      className="flex items-center justify-center rounded-full"
      style={{
        width: "50px",
        height: "50px",
        backgroundColor: "#fff",
      }}
    >
      <Image
        src="/images/cta-icon.svg"
        alt=""
        width={19}
        height={24}
      />
    </div>
  </span>
</button>



        {/* Secondary CTA */}
        <button
          className="relative flex h-[74px] items-center justify-center gap-3 overflow-hidden rounded-full px-8 text-[20px] font-normal transition-all hover:opacity-90"
          style={{
            backgroundColor: "white",
            color: "var(--text-muted)",
            border: "1px solid var(--border-input)",
          }}
        >
          {/* Heart */}
          <span className="absolute left-3 z-10 flex-shrink-0">
            <div
              className="flex items-center justify-center rounded-full bg-soft-pink"
              style={{ width: "50px", height: "50px" }}
            >
              <Image
                src="/images/heart.svg"
                alt=""
                width={24}
                height={22}
              />
            </div>
          </span>

          <span className="z-10 pl-[40px]">Made by a Woman</span>
        </button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const stars = [
  { left: "8%", top: "19%", delay: "0s", size: "small" },
  { left: "17%", top: "72%", delay: "1.2s", size: "tiny" },
  { left: "25%", top: "12%", delay: "2.1s", size: "tiny" },
  { left: "79%", top: "17%", delay: ".7s", size: "small" },
  { left: "89%", top: "37%", delay: "1.8s", size: "tiny" },
  { left: "74%", top: "78%", delay: "1s", size: "small" },
  { left: "11%", top: "46%", delay: "2.6s", size: "tiny" },
  { left: "92%", top: "67%", delay: ".4s", size: "tiny" },
];

export default function Home() {
  const foldedSheetRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const foldedSheet = foldedSheetRef.current;
    if (!foldedSheet) return;

    let openTimeout: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          openTimeout = setTimeout(() => {
            setIsOpen(true);
            observer.disconnect();
          }, 2200);
        } else if (openTimeout) {
          clearTimeout(openTimeout);
          openTimeout = null;
        }
      },
      { threshold: 0.7 },
    );

    observer.observe(foldedSheet);
    return () => {
      observer.disconnect();
      if (openTimeout) clearTimeout(openTimeout);
    };
  }, []);

  return (
    <main className="page">
      <div className="glow glowLeft" aria-hidden="true" />
      <div className="glow glowRight" aria-hidden="true" />

      {stars.map((star, index) => (
        <span
          aria-hidden="true"
          className={`star ${star.size}`}
          key={index}
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
          }}
        />
      ))}

      <section className="introSection">
        <div className="content">
          <p className="eyebrow">
            <span className="eyebrowLine" />
            una pequeña carta para ti
            <span className="eyebrowLine" />
          </p>

          <h1>
            tengo algo
            <br />
            bonito para <span>ti</span>
          </h1>

          <div className="divider" aria-hidden="true">
            <span />
            <span className="dividerHeart">♥</span>
            <span />
          </div>

          <a className="scrollHint" href="#carta">
            <span>desliza hacia abajo para abrir tu carta</span>
            <span className="scrollArrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </section>

      <section
        aria-label="Carta de Año Nuevo"
        className="letterScene"
        id="carta"
      >
        <div className={`letterSceneContent${isOpen ? " isOpen" : ""}`}>
          <p className="letterPrompt">desliza para abrirla</p>
          <article
            aria-label="Carta de Año Nuevo"
            className="foldedSheet"
            ref={foldedSheetRef}
          >
            <div className="sheetInterior">
              <div className="insidePanel insideTop">
              </div>
              <div className="insidePanel insideBottom">
                <p className="yearMessage">2027</p>
                <p className="letterSignoff">con todo mi cariño</p>
              </div>
              <span aria-hidden="true" className="paperHeart paperHeartTopLeft">
                ♥
              </span>
              <span aria-hidden="true" className="paperHeart paperHeartTopRight">
                ♥
              </span>
              <span aria-hidden="true" className="paperHeart paperHeartBottomLeft">
                ♥
              </span>
              <span aria-hidden="true" className="paperHeart paperHeartBottomRight">
                ♥
              </span>
            </div>
            <div className="foldCover">
              <div className="coverSide coverOutside">
                <span aria-hidden="true" className="coverSideHeart coverHeartLeft">
                  ♥
                </span>
                <span aria-hidden="true" className="coverSideHeart coverHeartRight">
                  ♥
                </span>
                <p className="coverLabel">para mi persona favorita</p>
                <p className="coverMessage">
                  fuiste lo mejor
                  <br />
                  de mi <span>2026</span>
                </p>
              </div>
              <div className="coverSide coverInside">
                <p className="insideMessage">y te quiero en</p>
                <span aria-hidden="true" className="insideOrnament">
                  ✳
                </span>
              </div>
            </div>
            <span aria-hidden="true" className="joiningHeart">
              <span className="heartHalf heartLeft">♥</span>
              <span className="heartHalf heartRight">♥</span>
            </span>
          </article>
          <p className="footerNote">
            que este nuevo año nos encuentre juntitos
            <span aria-hidden="true"> ✨</span>
          </p>
        </div>
      </section>
    </main>
  );
}

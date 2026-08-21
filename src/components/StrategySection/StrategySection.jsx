import { useRef } from "react";
import { useNavigate } from "react-router-dom";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import strategyData from "./strategyData";
import "./StrategySection.scss";

gsap.registerPlugin(ScrollTrigger);

const DLPath = () => (
  <svg viewBox="-145 -145 290 290">
    <path
      d="M 0 -145 C 0 -145 145 -145 145 -145 C 145 -145 145 0 145 0 C 145 0 0 145 0 145 C 0 145 -145 145 -145 145 C -145 145 -145 0 -145 0 Z"
      fill="#e41613"
    />
  </svg>
);

const StrategySection = () => {
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const panels = gsap.utils.toArray(
        ".strategy-panel"
      );

      const navItems = gsap.utils.toArray(
        ".strategy-nav-item"
      );

      if (!panels.length) return;

      gsap.set(panels, {
        autoAlpha: 1,
      });

      panels.forEach((panel, index) => {
        const image = panel.querySelector(
          ".strategy-image"
        );

        const title = panel.querySelector(
          ".strategy-title"
        );

        const description = panel.querySelector(
          ".strategy-description"
        );

        const metrics = panel.querySelectorAll(
          ".strategy-metric"
        );

        const redLayer = panel.querySelector(
          ".strategy-red-layer"
        );
        const ffCircle =
  panel.querySelector(
    ".strategy-ff-circle"
  );

if (ffCircle) {
  gsap.set(ffCircle, {
    opacity: 0,
    scale: 0.8,
    top: "0%",
  });
}

        gsap.set(image, {
          scale: 1,
          opacity: 1,
        });

        gsap.set(panel, {
          clipPath:
            index === 0
              ? "inset(0% 0% 0% 0%)"
              : "inset(100% 0% 0% 0%)",
        });

        gsap.set(title, {
          y: index === 0 ? 0 : 45,
          opacity: index === 0 ? 1 : 0,
        });

        gsap.set(description, {
          y: index === 0 ? 0 : 25,
          opacity: index === 0 ? 1 : 0,
        });

        gsap.set(metrics, {
          y: index === 0 ? 0 : 20,
          opacity: index === 0 ? 1 : 0,
        });

        gsap.set(redLayer, {
          opacity: index === 0 ? 1 : 0,
        });
      });

      const updateActiveState = (index) => {
        navItems.forEach(
          (item, itemIndex) => {
            item.classList.toggle(
              "active",
              itemIndex === index
            );
          }
        );

        const current =
          section.querySelector(
            ".strategy-current"
          );

        if (current) {
          current.textContent =
            String(index + 1).padStart(2, "0");
        }
      };

      updateActiveState(0);

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.inOut",
        },

        scrollTrigger: {
          trigger: section,

          start: "top top",

          end: () =>
            `+=${timeline.duration() * 100}vh`,

          pin: true,

          scrub: 1.15,

          anticipatePin: 1,

          invalidateOnRefresh: true,

          markers: true,

          onUpdate: (self) => {
            const progress = self.progress;

            const index = Math.min(
              panels.length - 1,
              Math.floor(
                progress * panels.length
              )
            );

            updateActiveState(index);
          },
        },
      });

      const firstPanel = panels[0];

      const firstImage =
        firstPanel.querySelector(
          ".strategy-image"
        );

      const firstTitle =
        firstPanel.querySelector(
          ".strategy-title"
        );

      const firstDescription =
        firstPanel.querySelector(
          ".strategy-description"
        );

      const firstMetrics =
        firstPanel.querySelectorAll(
          ".strategy-metric"
        );

      const firstRedLayer =
        firstPanel.querySelector(
          ".strategy-red-layer"
        );

      const rectTop = firstPanel.querySelector(".strategy-rect-top");
      const rectBottom = firstPanel.querySelector(".strategy-rect-bottom");
      const rectExtraA = firstPanel.querySelector(".strategy-rect-extra-a");
      const rectExtraB = firstPanel.querySelector(".strategy-rect-extra-b");

      gsap.set(firstImage, {
        scale: 1.08,
        opacity: 0,
      });

      gsap.set(firstTitle, {
        y: 0,
        opacity: 0,
        fontWeight: 400,
      });

      gsap.set(firstDescription, {
        y: 30,
        opacity: 0,
      });

      gsap.set(firstMetrics, {
        y: 20,
        opacity: 0,
      });

      gsap.set(firstRedLayer, {
        opacity: 1,
      });

      /*
      Rectangles setup
      */

      gsap.set(rectTop, {
        opacity: 0,
        y: 15,
        left: "15%",
        top: "18%",
        width: "35%",
        height: "14%",
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 100% 100%, 0% 100%)",
      });

      gsap.set(rectBottom, {
        opacity: 0,
        y: -15,
        left: "15%",
        top: "34%",
        width: "35%",
        height: "14%",
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 100% 100%, 0% 100%)",
      });

      gsap.set([rectExtraA, rectExtraB], {
        opacity: 0,
        left: "12%",
        top: "48%",
        width: "76%",
        height: "18%",
      });

      /* Direct Lending (Panel 1) shapes initial state */
      const directLendingPanel = panels[1];
      if (directLendingPanel) {
        const dlShapes = directLendingPanel.querySelectorAll(".strategy-dl-shape");
        gsap.set(dlShapes, {
          opacity: 0,
          scale: 0.9,
          y: 25,
        });
      }

      const dotDiameter = "clamp(56px, 9vw, 90px)";

      const travelDotEl = section.querySelector(
        ".strategy-travel-dot"
      );

      if (travelDotEl) {
        gsap.set(travelDotEl, {
          opacity: 0,
          left: "45%",
          top: "85%",
          width: dotDiameter,
          height: dotDiameter,
          scale: 0.8,
        });
      }

      const fofCircleEl = panels[2]?.querySelector(
        ".strategy-fof-circle"
      );

      if (fofCircleEl) {
        gsap.set(fofCircleEl, {
          opacity: 0,
          left: "50%",
          top: "12%",
          width: dotDiameter,
          height: dotDiameter,
        });
      }

      const fofHalfTopEl = panels[2]?.querySelector(
        ".strategy-fof-half-top"
      );

      if (fofHalfTopEl) {
        gsap.set(fofHalfTopEl, { y: 0 });
      }

      timeline
        .to(
          firstImage,
          {
            scale: 1,
            opacity: 1,
            duration: 0.9,
          },
          0
        )

        .to(
          rectTop,
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          0.02
        )
        .to(
          rectBottom,
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          0.1
        )

        .to(
          rectTop,
          {
            left: "8%",
            top: "20%",
            width: "85%",
            height: "22%",
            clipPath: "polygon(0% 0%, 75% 0%, 100% 35%, 100% 100%, 0% 100%)",
            duration: 0.68,
            ease: "power3.inOut",
          },
          0.16
        )
        .to(
          rectBottom,
          {
            left: "8%",
            top: "47%",
            width: "85%",
            height: "22%",
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 25% 100%, 0% 65%)",
            duration: 0.68,
            ease: "power3.inOut",
          },
          0.22
        )
        .to(
          firstTitle,
          {
            opacity: 1,
            fontWeight: 450,
            duration: 0.68,
            ease: "power3.inOut",
          },
          0.16
        )

        .to(
          firstDescription,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
          },
          0.48
        )
        .to(
          firstMetrics,
          {
            y: 0,
            opacity: 1,
            stagger: 0.05,
            duration: 0.4,
          },
          0.56
        )

        .to(
          rectTop,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 100% 100%, 0% 100%)",
            duration: 0.35,
            ease: "power2.inOut",
          },
          0.68
        )
        .to(
          rectBottom,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 100% 100%, 0% 100%)",
            duration: 0.35,
            ease: "power2.inOut",
          },
          0.68
        )
        .to(
          firstTitle,
          {
            opacity: 0.35,
            duration: 0.35,
            ease: "power2.inOut",
          },
          0.68
        )

        .to(
          rectTop,
          {
            top: "48%",
            left: "12%",
            width: "76%",
            height: "18%",
            duration: 0.45,
            ease: "power2.inOut",
          },
          1.05
        )
        .to(
          rectBottom,
          {
            top: "48%",
            left: "12%",
            width: "76%",
            height: "18%",
            duration: 0.45,
            ease: "power2.inOut",
          },
          1.05
        )

        .set(
          [rectExtraA, rectExtraB],
          { opacity: 1 },
          1.5
        )

        .to(
          rectTop,
          {
            top: "63%",
            left: "42%",
            width: "7.5%",
            height: "7.5%",
            duration: 0.5,
            ease: "power3.inOut",
          },
          1.55
        )
        .to(
          rectBottom,
          {
            top: "63%",
            left: "50.5%",
            width: "7.5%",
            height: "7.5%",
            duration: 0.5,
            ease: "power3.inOut",
          },
          1.55
        )
        .to(
          rectExtraA,
          {
            top: "71%",
            left: "42%",
            width: "7.5%",
            height: "7.5%",
            duration: 0.5,
            ease: "power3.inOut",
          },
          1.55
        )
        .to(
          rectExtraB,
          {
            top: "71%",
            left: "50.5%",
            width: "7.5%",
            height: "7.5%",
            duration: 0.5,
            ease: "power3.inOut",
          },
          1.55
        )

        .to(
          firstTitle,
          {
            opacity: 0.08,
            duration: 0.5,
            ease: "power2.inOut",
          },
          2.05
        )
        .to(
          rectTop,
          {
            top: "54%",
            left: "33.5%",
            width: "14%",
            height: "14%",
            duration: 0.5,
            ease: "power3.inOut",
          },
          2.05
        )
        .to(
          rectBottom,
          {
            top: "54%",
            left: "52.5%",
            width: "14%",
            height: "14%",
            duration: 0.5,
            ease: "power3.inOut",
          },
          2.05
        )
        .to(
          rectExtraA,
          {
            top: "73%",
            left: "33.5%",
            width: "14%",
            height: "14%",
            duration: 0.5,
            ease: "power3.inOut",
          },
          2.05
        )
        .to(
          rectExtraB,
          {
            top: "73%",
            left: "52.5%",
            width: "14%",
            height: "14%",
            duration: 0.5,
            ease: "power3.inOut",
          },
          2.05
        );


      panels.forEach(
        (panel, index) => {
          if (index === 0) return;

          const previous =
            panels[index - 1];

          const previousImage =
            previous.querySelector(
              ".strategy-image"
            );

          const previousTitle =
            previous.querySelector(
              ".strategy-title"
            );

          const previousDescription =
            previous.querySelector(
              ".strategy-description"
            );

          const previousMetrics =
            previous.querySelectorAll(
              ".strategy-metric"
            );

          const previousRed =
            previous.querySelector(
              ".strategy-red-layer"
            );

          const image =
            panel.querySelector(
              ".strategy-image"
            );

          const title =
            panel.querySelector(
              ".strategy-title"
            );

          const description =
            panel.querySelector(
              ".strategy-description"
            );

          const metrics =
            panel.querySelectorAll(
              ".strategy-metric"
            );

          const redLayer =
            panel.querySelector(
              ".strategy-red-layer"
            );
            const ffCircle =
  panel.querySelector(
    ".strategy-ff-circle"
  );
          gsap.set(image, {
            scale: 1,
            opacity: 1,
          });

          gsap.set(title, {
            y: 45,
            opacity: 0,
          });

          gsap.set(description, {
            y: 25,
            opacity: 0,
          });

          gsap.set(metrics, {
            y: 20,
            opacity: 0,
          });

          gsap.set(redLayer, {
            scale: 0.82,
            opacity: 0,
          });


          const baseGap = 1.9;
const dlExtraGap = 1.7;
const fofExtraGap = 9.0;

const position =
  index <= 1
    ? 3 + (index - 1) * baseGap
    : 3 +
      baseGap +
      dlExtraGap +
      (index - 2) * baseGap +
      (index >= 3 ? fofExtraGap : 0);

          const isDirectLendingExit =
            index - 1 === 1;

          if (isDirectLendingExit) {
            const previousDlShapes =
              previous.querySelectorAll(
                ".strategy-dl-shape"
              );

            if (previousDlShapes.length) {
              const [
                pdl1,
                pdl2,
                pdl3,
                pdl4,
              ] = previousDlShapes;

              const driftStart = 4.85;
              const driftDuration = 0.5;

              timeline
                .to(
                  pdl1,
                  {
                    left: "38%",
                    top: "68%",
                    width: "10%",
                    height: "11%",
                    duration: driftDuration,
                    ease: "power3.inOut",
                  },
                  driftStart
                )
                .to(
                  pdl2,
                  {
                    left: "50%",
                    top: "68%",
                    width: "10%",
                    height: "11%",
                    duration: driftDuration,
                    ease: "power3.inOut",
                  },
                  driftStart
                )
                .to(
                  pdl3,
                  {
                    left: "39%",
                    top: "80%",
                    width: "10%",
                    height: "11%",
                    duration: driftDuration,
                    ease: "power3.inOut",
                  },
                  driftStart
                )
                .to(
                  pdl4,
                  {
                    left: "51%",
                    top: "80%",
                    width: "10%",
                    height: "11%",
                    duration: driftDuration,
                    ease: "power3.inOut",
                  },
                  driftStart
                );


              const mergeStart = driftStart + driftDuration;
const mergeDuration = 0.6;

const dotSpotA = {
  left: "45%",
  top: "74%",
  width: dotDiameter,
  height: dotDiameter,
};

timeline
  .to(
    [pdl1, pdl2, pdl3, pdl4],
    {
      ...dotSpotA,
      opacity: 1,
      duration: mergeDuration,
      ease: "power3.inOut",
      stagger: 0,
    },
    mergeStart
  );

              const travelDot = section.querySelector(
                ".strategy-travel-dot"
              );

              const fofCircle = panels[2]?.querySelector(
                ".strategy-fof-circle"
              );

              if (travelDot) {
                const dotFadeInStart = mergeStart + mergeDuration;
const dotFadeInDuration = 0.01;

timeline.to(
  [pdl1, pdl2, pdl3, pdl4],
  {
    opacity: 0,
    duration: dotFadeInDuration,
  },
  dotFadeInStart
);

timeline.to(
  travelDot,
  {
    opacity: 1,
    scale: 1,
    left: dotSpotA.left,
    top: dotSpotA.top,
    width: dotSpotA.width,
    height: dotSpotA.height,
    duration: dotFadeInDuration,
    ease: "none",
  },
  dotFadeInStart
);

                const travelStart = dotFadeInStart + dotFadeInDuration + 0.1;
                const travelDuration = 0.7;
                const dotSpotB = { ...dotSpotA };

                timeline.to(
                  travelDot,
                  {
                    ...dotSpotB,
                    duration: travelDuration,
                    ease: "power2.inOut",
                  },
                  travelStart
                );


                const arriveStart = travelStart + travelDuration;
                const arriveDuration = 0.35;

                timeline.to(
                  travelDot,
                  {
                    opacity: 0,
                    duration: arriveDuration,
                    ease: "power1.inOut",
                  },
                  arriveStart
                );

                if (fofCircle) {
                  timeline.to(
                    fofCircle,
                    {
                      opacity: 1,
                      duration: arriveDuration,
                      ease: "power1.inOut",
                    },
                    arriveStart
                  );
                }


                const fofHalfTop = panels[2]?.querySelector(
  ".strategy-fof-half-top"
);

const fofHalfBottom = panels[2]?.querySelector(
  ".strategy-fof-half-bottom"
);

if (fofHalfTop && fofHalfBottom && fofCircleEl) {

  const splitStart =
    arriveStart + arriveDuration + 0.15;

  const splitDuration = 0.65;

  timeline.to(
    fofHalfTop,
    {
      y: -26,
      duration: splitDuration,
      ease: "power3.inOut",
    },
    splitStart
  );

  const descendStart =
    splitStart + splitDuration + 0.2;

  const descendDuration = 1.2;

  timeline.to(
    fofCircleEl,
    {
      top: "40%",
      duration: descendDuration,
      ease: "power2.inOut",
    },
    descendStart
  );


  const rotateBottomStart =
    descendStart + descendDuration + 0.2;

  const rotateBottomDuration = 1.2;

  timeline.to(
    fofHalfBottom,
    {
      rotation: -180,
      svgOrigin: "100 100",
      duration: rotateBottomDuration,
      ease: "power3.inOut",
    },
    rotateBottomStart
  );

  const moveBottomDownStart =
  rotateBottomStart + rotateBottomDuration + 0.2;

const moveBottomDownDuration = 0.8;

timeline.to(
  fofHalfBottom,
  {
    y: 200,
    duration: moveBottomDownDuration,
    ease: "power2.inOut",
  },
  moveBottomDownStart
);


const growShapesStart =
  moveBottomDownStart + moveBottomDownDuration + 0.2;

const growShapesDuration = 1.0;

timeline.to(
  [fofHalfTop, fofHalfBottom],
  {
    scale: 3.0,
    transformOrigin: "center center",
    duration: growShapesDuration,
    ease: "power2.inOut",
  },
  growShapesStart
);

const shrinkDownStart =
  growShapesStart + growShapesDuration + 0.2;

const shrinkDownDuration = 1.2;

timeline.to(
  fofHalfTop,
  {
    scale: 1,
    y: 150,
    duration: shrinkDownDuration,
    ease: "power2.inOut",
  },
  shrinkDownStart
);
timeline.to(
  fofHalfBottom,
  {
    scale: 1,
    y: 250,
    duration: shrinkDownDuration,
    ease: "power2.inOut",
  },
  shrinkDownStart
);

const moveBothDownStart =
  shrinkDownStart + shrinkDownDuration + 0.2;

const moveBothDownDuration = 1.2;
timeline.to(
  fofHalfTop,
  {
    y: 350,
    duration: moveBothDownDuration,
    ease: "power2.inOut",
  },
  moveBothDownStart
);

timeline.to(
  fofHalfBottom,
  {
    y: 450,
    duration: moveBothDownDuration,
    ease: "power2.inOut",
  },
  moveBothDownStart
);

const rotateBackStart =
  moveBothDownStart + moveBothDownDuration + 0.2;

const rotateBackDuration = 1.2;

timeline.to(
  fofHalfBottom,
  {
    rotation: 0,
    duration: rotateBackDuration,
    ease: "power3.inOut",
  },
  rotateBackStart
);
}
              }
            }
          }





          timeline
            .to(
              previousImage,
              {
                scale: 1.05,
                opacity: 0,
                y: -25,
                duration: 1.3,
                ease: "power2.inOut",
              },
              position
            )

            .to(
              previousTitle,
              {
                y: -35,
                opacity: 0,
                duration: 0.55,
              },
              position
            )

            .to(
              previousDescription,
              {
                y: -20,
                opacity: 0,
                duration: 0.48,
              },
              position
            )

            .to(
              previousMetrics,
              {
                y: -15,
                opacity: 0,
                stagger: 0.03,
                duration: 0.4,
              },
              position
            )

            .to(
              previousRed,
              {
                scale: 1.08,
                opacity: 0,
                duration: 0.55,
              },
              position
            )

            .to(
              panel,
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.3,
                ease: "power2.inOut",
              },
              position
            )

            .to(
              redLayer,
              {
                scale: 1,
                opacity: 1,
                duration: 0.9,
              },
              position + 0.28
            );

          if (index === 1) {
            const dlShapes = panel.querySelectorAll(".strategy-dl-shape");
            if (dlShapes.length) {
              timeline.to(
                dlShapes,
                {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  stagger: 0.1,
                  duration: 0.75,
                  ease: "power3.out",
                },
                position + 0.4
              );


              const [dl1, dl2, dl3, dl4] = dlShapes;

              timeline
                .to(
                  dl1,
                  {
                    left: "32%",
                    top: "36%",
                    width: "16%",
                    height: "18%",
                    duration: 0.7,
                    ease: "power3.inOut",
                  },
                  position + 1.1
                )
                .to(
                  dl2,
                  {
                    left: "50%",
                    top: "36%",
                    width: "16%",
                    height: "18%",
                    duration: 0.7,
                    ease: "power3.inOut",
                  },
                  position + 1.1
                )
                .to(
                  dl3,
                  {
                    left: "35%",
                    top: "55%",
                    width: "16%",
                    height: "18%",
                    duration: 0.7,
                    ease: "power3.inOut",
                  },
                  position + 1.1
                )
                .to(
                  dl4,
                  {
                    left: "53%",
                    top: "55%",
                    width: "16%",
                    height: "18%",
                    duration: 0.7,
                    ease: "power3.inOut",
                  },
                  position + 1.1
                );
            }
          }

          timeline
            .to(
              title,
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
              },
              position + 0.42
            )

            .to(
              description,
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
              },
              position + 0.56
            )

            .to(
              metrics,
              {
                y: 0,
                opacity: 1,
                stagger: 0.06,
                duration: 0.55,
              },
              position + 0.65
            );
            
            if (index === 3 && ffCircle) {
        const ffShape = ffCircle.querySelector(".ff-main-shape");
        const ffRectTop = ffCircle.querySelector(".ff-rect-top");
        const ffRectBottom = ffCircle.querySelector(".ff-rect-bottom");
        const ffHexTop = ffCircle.querySelector(".ff-hex-top");
        const ffHexBottom = ffCircle.querySelector(".ff-hex-bottom");

  timeline.to(
    ffCircle,
    {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: "power2.out",
    },
    position + 0.8
  );

  if (ffShape) {
    timeline.to(
  ffShape,
  {
    attr: {
      rx: 0,
      ry: 0,
    },
    y: 35,
    duration: 2,
    ease: "none",
  },
  position + 1.4
);
   if (ffRectTop && ffRectBottom) {
  
  gsap.set(ffRectTop, {
    attr: { x: 30, y: 67.5, width: 140, height: 35 },
    opacity: 0,
    y: 0,
  });

  gsap.set(ffRectBottom, {
    attr: { x: 30, y: 67.5, width: 140, height: 35 },
    opacity: 0,
    y: 0,
  });

  const disperseStart = position + 3.6;

  const squareDownStart = disperseStart - 0.45;

  timeline.to(
    ffShape,
    {
      y: 50,
      duration: 0.55,
      ease: "power2.inOut",
    },
    squareDownStart
  );

  timeline.to(
    ffShape,
    {
      opacity: 0,
      scaleY: 0.92,
      duration: 0.65,
      ease: "power2.inOut",
    },
    disperseStart
  );

  timeline.to(
    ffRectTop,
    {
      opacity: 1,
      y: -47.5,
      duration: 0.7,
      ease: "power3.inOut",
    },
    disperseStart
  );

  timeline.to(
    ffRectBottom,
    {
      opacity: 1,
      y: 12.5,
      duration: 0.7,
      ease: "power3.inOut",
    },
    disperseStart
  );

  const moveToCenterStart = disperseStart + 0.9;
  const moveToCenterDuration = 0.9;

  timeline.to(
    ffRectTop,
    {
      y: -15,
      duration: moveToCenterDuration,
      ease: "power2.inOut",
    },
    moveToCenterStart
  );

  timeline.to(
    ffRectBottom,
    {
      y: 45,
      duration: moveToCenterDuration,
      ease: "power2.inOut",
    },
    moveToCenterStart
  );

  timeline.to(
    ffCircle,
    {
      top: "56%",
      duration: moveToCenterDuration,
      ease: "power2.inOut",
    },
    moveToCenterStart
  );

  const morphStart = moveToCenterStart + moveToCenterDuration + 0.2;
  const morphDuration = 0.7;

  if (ffHexTop) {
    timeline.to(
      ffRectTop,
      {
        opacity: 0,
        duration: morphDuration,
        ease: "power2.inOut",
      },
      morphStart
    );

    timeline.to(
      ffHexTop,
      {
        opacity: 1,
        duration: morphDuration,
        ease: "power2.inOut",
      },
      morphStart
    );
  }

  if (ffHexBottom) {
    timeline.to(
      ffRectBottom,
      {
        opacity: 0,
        duration: morphDuration,
        ease: "power2.inOut",
      },
      morphStart
    );

    timeline.to(
      ffHexBottom,
      {
        opacity: 1,
        duration: morphDuration,
        ease: "power2.inOut",
      },
      morphStart
    );
  }
  const growStart = morphStart + morphDuration + 0.2;
  const growDuration = 1.0;

  if (ffHexTop) {
    timeline.to(
      ffHexTop,
      {
        scale: 1.6,
        y: -70,
        svgOrigin: "100 46.328",
        duration: growDuration,
        ease: "power2.inOut",
      },
      growStart
    );
  }

  if (ffHexBottom) {
    timeline.to(
      ffHexBottom,
      {
        scale: 1.6,
        y: 70,
        svgOrigin: "100 138.984",
        duration: growDuration,
        ease: "power2.inOut",
      },
      growStart
    );
  }
}
  }
}
        }
      );

      const navigationHandlers = [];

      navItems.forEach(
        (item, index) => {
          const handler = () => {
            navigate(
              strategyData[index].path ||
                `/${strategyData[index].id}`
            );
          };

          item.addEventListener(
            "click",
            handler
          );

          navigationHandlers.push({
            item,
            handler,
          });
        }
      );

      return () => {
        navigationHandlers.forEach(
          ({ item, handler }) => {
            item.removeEventListener(
              "click",
              handler
            );
          }
        );

        timeline.scrollTrigger?.kill();

        timeline.kill();

        panels.forEach((panel) => {
          gsap.killTweensOf(panel);
          gsap.killTweensOf(
            panel.querySelectorAll("*")
          );
        });
      };
    },
    {
      scope: sectionRef,
      dependencies: [navigate],
    }
  );

  const getStrategyPath = (strategy) => {
    const paths = {
      "private-equity":
        "/private-equity",

      "direct-lending":
        "/direct-lending",

      "fund-of-funds":
        "/fund-of-funds",

      "fund-financing":
        "/fund-financing",
    };

    return (
      paths[strategy.id] ||
      `/${strategy.id}`
    );
  };

  return (
    <section
      ref={sectionRef}
      className="strategy-section"
    >
      <div className="strategy-stage">
        <nav
          className="strategy-navigation"
          aria-label="Investment strategies"
        >
          {strategyData.map(
            (strategy, index) => (
              <button
                key={strategy.id}
                type="button"
                className={`strategy-nav-item ${
                  index === 0
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  navigate(
                    getStrategyPath(
                      strategy
                    )
                  )
                }
              >
                <span className="strategy-nav-number">
                  {String(index + 1).padStart(
                    2,
                    "0"
                  )}
                </span>

                <span className="strategy-nav-text">
                  {strategy.nav}
                </span>
              </button>
            )
          )}
        </nav>

        <div className="strategy-panels">
          {strategyData.map(
            (strategy, index) => (
              <article
                key={strategy.id}
                className={`strategy-panel ${
                  index === 0
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  navigate(
                    getStrategyPath(
                      strategy
                    )
                  )
                }
                role="link"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    navigate(
                      getStrategyPath(
                        strategy
                      )
                    );
                  }
                }}
              >
                <div className="strategy-red-layer">
                  {index === 0 && (
                    <div className="strategy-rectangles-container">
                      <div className="strategy-rect strategy-rect-top" />
                      <div className="strategy-rect strategy-rect-bottom" />
                      <div className="strategy-rect strategy-rect-extra-a" />
                      <div className="strategy-rect strategy-rect-extra-b" />
                    </div>
                  )}

                  {index === 1 && (
                    <div className="strategy-dl-container">
                      <div className="strategy-dl-shape strategy-dl-1">
                        <DLPath />
                      </div>
                      <div className="strategy-dl-shape strategy-dl-2">
                        <DLPath />
                      </div>
                      <div className="strategy-dl-shape strategy-dl-3">
                        <DLPath />
                      </div>
                      <div className="strategy-dl-shape strategy-dl-4">
                        <DLPath />
                      </div>
                    </div>
                  )}

                  {index === 2 && (
                    <div className="strategy-fof-container">
                      <div className="strategy-fof-circle">
                        <svg
                          viewBox="0 0 200 200"
                          className="strategy-fof-circle-svg"
                        >
                          <g className="strategy-fof-half strategy-fof-half-bottom">
                            <path d="M10,100 A90,90 0 0,0 190,100 Z" />
                          </g>
                          <g className="strategy-fof-half strategy-fof-half-top">
                            <path d="M10,100 A90,90 0 0,1 190,100 Z" />
                          </g>
                        </svg>
                      </div>
                    </div>
                  )}
                  {index === 3 && (
  <div className="strategy-ff-container">
    <div className="strategy-ff-circle">
      <svg
        viewBox="0 0 200 200"
        className="strategy-ff-circle-svg"
        style={{ overflow: "visible" }}
      >
      <rect
  className="ff-main-shape"
  x="10"
  y="10"
  width="180"
  height="180"
  rx="90"
  ry="90"
  fill="#e41613"
/>

<rect
  className="ff-rect-top"
  x="32.5"
  y="67.5"
  width="180"
  height="50"
  rx="4"
  fill="#e41613"
/>

<rect
  className="ff-rect-bottom"
  x="32.5"
  y="67.5"
  width="180"
  height="50"
  rx="4"
  fill="#e41613"
/>
<g
  className="ff-hex-top"
  transform="translate(100,92.656) scale(0.32)"
  opacity="0"
>
  <path
    d="M-289.55089820359285,-184.7604790419162 C-289.55089820359285,-184.7604790419162 0,-289.55089820359285 0,-289.55089820359285 C0,-289.55089820359285 289.55089820359285,-184.7604790419162 289.55089820359285,-184.7604790419162 C289.55089820359285,-184.7604790419162 289.55089820359285,0 289.55089820359285,0 C289.55089820359285,0 5,0 -289.55089820359285,0 C-289.55089820359285,0 -289.55089820359285,-184.7604790419162 -289.55089820359285,-184.7604790419162 Z"
    fill="#e41613"
  />
</g>

<g
  className="ff-hex-bottom"
  transform="translate(100,185.312) scale(0.32)"
  opacity="0"
>
  <path
    d="M-289.55089820359285,-184.7604790419162 C-289.55089820359285,-184.7604790419162 0,-289.55089820359285 0,-289.55089820359285 C0,-289.55089820359285 289.55089820359285,-184.7604790419162 289.55089820359285,-184.7604790419162 C289.55089820359285,-184.7604790419162 289.55089820359285,0 289.55089820359285,0 C289.55089820359285,0 5,0 -289.55089820359285,0 C-289.55089820359285,0 -289.55089820359285,-184.7604790419162 -289.55089820359285,-184.7604790419162 Z"
    fill="#e41613"
  />
</g>
      </svg>
    </div>
  </div>
)}
                </div>

                <div className="strategy-visual">
                  <img
                    src={strategy.image}
                    alt=""
                    className="strategy-image"
                    draggable="false"
                  />
                </div>

                <h2 className="strategy-title">
                  {strategy.title.map(
                    (line, lineIndex) => (
                      <span
                        key={lineIndex}
                        className="strategy-title-line"
                      >
                        {line}
                      </span>
                    )
                  )}
                </h2>

                <div className="strategy-information">
                  <p className="strategy-description">
                    {strategy.description}
                  </p>

                  <div className="strategy-metrics">
                    {strategy.metrics.map(
                      (
                        metric,
                        metricIndex
                      ) => (
                        <div
                          className="strategy-metric"
                          key={`${strategy.id}-${metricIndex}`}
                        >
                          <span className="strategy-metric-label">
                            {metric.label}
                          </span>

                          <span className="strategy-metric-value">
                            {metric.value}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  className="strategy-open"
                  aria-label={`Open ${strategy.nav}`}
                  onClick={(event) => {
                    event.stopPropagation();

                    navigate(
                      getStrategyPath(
                        strategy
                      )
                    );
                  }}
                >
                  <span>↗</span>
                </button>
              </article>
            )
          )}
        </div>

        <div className="strategy-travel-dot" />

        <div className="strategy-counter">
          <span className="strategy-current">
            01
          </span>

          <span className="strategy-counter-line" />

          <span>
            {String(
              strategyData.length
            ).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
};

export default StrategySection;
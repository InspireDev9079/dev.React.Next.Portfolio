"use client";

import { useEffect } from "react";

const rotatingWords = [
  "pixel-perfect",
  "lightning-fast",
  "search-ready",
  "scalable",
];
const workflow = [
  { node: 0, duration: 1000 },
  { wire: 0, duration: 600 },
  { node: 1, duration: 1300 },
  { wire: 1, duration: 500 },
  { node: 2, duration: 1000 },
  { wire: 2, duration: 900 },
  { node: 3, duration: 1600 },
  { duration: 500 },
];

export function PortfolioEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = matchMedia("(pointer: fine)").matches;
    const listeners = new AbortController();
    const { signal } = listeners;
    root.classList.add("js");

    const animatedSvgs = Array.from(
      document.querySelectorAll<SVGSVGElement>("svg:has(animate)"),
    );
    if (reducedMotion) animatedSvgs.forEach((svg) => svg.pauseAnimations());

    const cards = document.querySelectorAll("[data-rv]");
    const canObserve = "IntersectionObserver" in window;
    const reveal =
      !reducedMotion && canObserve
        ? new IntersectionObserver(
            (entries, observer) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add("in");
                observer.unobserve(entry.target);
              }
            },
            { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
          )
        : null;

    cards.forEach((card) => {
      if (reveal) reveal.observe(card);
      else card.classList.add("in");
    });

    const movingElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-speed]"),
      (element) => ({
        element,
        speed: Number(element.dataset.speed) || 0,
        board: element.closest(".board"),
      }),
    );
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".links a"),
    );
    const navSections = navLinks.map((link) =>
      document.getElementById(link.hash.slice(1)),
    );
    const route = document.querySelector<SVGPathElement>("#routeDraw");
    const steps = document.querySelector(".steps");
    let scrollFrame = 0;

    const renderScroll = () => {
      scrollFrame = 0;
      const height = window.innerHeight;
      if (!reducedMotion) {
        const multiplier = window.innerWidth < 640 ? 0.5 : 1;
        for (const { element, speed, board } of movingElements) {
          if (!board) continue;
          const bounds = board.getBoundingClientRect();
          if (bounds.bottom < -200 || bounds.top > height + 200) continue;
          const offset =
            (bounds.top + bounds.height / 2 - height / 2) * speed * multiplier;
          element.style.transform = `translate3d(0,${offset.toFixed(1)}px,0)`;
        }
      }

      const active = navSections.findIndex((section) => {
        const bounds = section?.getBoundingClientRect();
        return (
          bounds && bounds.top < height * 0.45 && bounds.bottom > height * 0.45
        );
      });
      navLinks.forEach((link, index) =>
        link.classList.toggle("on", index === active),
      );

      if (route && steps) {
        const bounds = steps.getBoundingClientRect();
        const progress = reducedMotion
          ? 1
          : Math.min(
              1,
              Math.max(0, (height * 0.9 - bounds.top) / (bounds.height * 0.9)),
            );
        route.style.strokeDashoffset = String(1000 * (1 - progress));
      }
    };

    const scheduleScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(renderScroll);
    };
    window.addEventListener("scroll", scheduleScroll, {
      passive: true,
      signal,
    });
    window.addEventListener("resize", scheduleScroll, { signal });
    scheduleScroll();

    const rotatingText = document.getElementById("rot");
    let wordIndex = 0;
    let wordTimeout = 0;
    const wordInterval =
      rotatingText && !reducedMotion
        ? window.setInterval(() => {
            rotatingText.classList.add("out");
            wordTimeout = window.setTimeout(() => {
              wordIndex = (wordIndex + 1) % rotatingWords.length;
              rotatingText.textContent = rotatingWords[wordIndex];
              rotatingText.classList.remove("out");
            }, 320);
          }, 2600)
        : 0;

    let cursorFrame = 0;
    if (finePointer && !reducedMotion) {
      document.querySelectorAll<HTMLElement>(".tilt").forEach((card) => {
        const thumbnail = card.querySelector<HTMLElement>(".th");
        if (!thumbnail) return;
        card.addEventListener(
          "pointermove",
          (event) => {
            const bounds = card.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width;
            const y = (event.clientY - bounds.top) / bounds.height;
            card.classList.add("tilting");
            card.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * 8).toFixed(2)}deg) rotateY(${((x - 0.5) * 10).toFixed(2)}deg) translateY(-4px)`;
            thumbnail.style.setProperty("--mx", `${x * 100}%`);
            thumbnail.style.setProperty("--my", `${y * 100}%`);
            thumbnail.style.setProperty("--sh", "1");
          },
          { signal },
        );
        card.addEventListener(
          "pointerleave",
          () => {
            card.classList.remove("tilting");
            card.style.transform = "";
            thumbnail.style.setProperty("--sh", "0");
          },
          { signal },
        );
      });

      document.querySelectorAll<HTMLElement>(".mag").forEach((button) => {
        button.addEventListener(
          "pointermove",
          (event) => {
            const bounds = button.getBoundingClientRect();
            const x = (event.clientX - bounds.left - bounds.width / 2) * 0.18;
            const y = (event.clientY - bounds.top - bounds.height / 2) * 0.28;
            button.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
          },
          { signal },
        );
        button.addEventListener(
          "pointerleave",
          () => {
            button.style.transform = "";
          },
          { signal },
        );
      });

      const cursor = document.getElementById("cur");
      if (cursor) {
        let x = -100,
          y = -100,
          targetX = -100,
          targetY = -100;
        window.addEventListener(
          "pointermove",
          (event) => {
            targetX = event.clientX;
            targetY = event.clientY;
            cursor.classList.add("on");
            const target = event.target;
            cursor.classList.toggle(
              "big",
              target instanceof Element && !!target.closest("a,button,.tilt"),
            );
          },
          { signal },
        );
        document.addEventListener(
          "pointerleave",
          () => cursor.classList.remove("on"),
          { signal },
        );
        const moveCursor = () => {
          x += (targetX - x) * 0.2;
          y += (targetY - y) * 0.2;
          cursor.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
          cursorFrame = requestAnimationFrame(moveCursor);
        };
        moveCursor();
      }
    }

    const flow = document.getElementById("flow");
    const nodes = flow?.querySelectorAll(".node");
    const wires = ["e1", "e2", "e3"].map((id) =>
      document.querySelector<SVGPathElement>(`#${id}`),
    );
    const token = document.getElementById("tok");
    let flowObserver: IntersectionObserver | null = null;
    let flowFrame = 0;
    if (flow && nodes && token) {
      if (reducedMotion || !canObserve) {
        nodes[3]?.classList.add("on");
      } else {
        const lengths = wires.map((wire) => wire?.getTotalLength() ?? 0);
        const duration = workflow.reduce((sum, item) => sum + item.duration, 0);
        const started = performance.now();
        const animateFlow = (now: number) => {
          let phaseTime = (now - started) % duration;
          let active = -1;
          let point: DOMPoint | undefined;
          for (const phase of workflow) {
            if (phaseTime < phase.duration) {
              if (phase.node !== undefined) active = phase.node;
              if (phase.wire !== undefined) {
                point = wires[phase.wire]?.getPointAtLength(
                  (lengths[phase.wire] * phaseTime) / phase.duration,
                );
              }
              break;
            }
            phaseTime -= phase.duration;
          }
          nodes.forEach((node, index) =>
            node.classList.toggle("on", index === active),
          );
          if (point)
            token.setAttribute(
              "transform",
              `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`,
            );
          token.setAttribute("opacity", point ? "1" : "0");
          flowFrame = requestAnimationFrame(animateFlow);
        };
        flowObserver = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting && !flowFrame)
            flowFrame = requestAnimationFrame(animateFlow);
          if (!entry.isIntersecting) {
            cancelAnimationFrame(flowFrame);
            flowFrame = 0;
          }
        });
        flowObserver.observe(flow);
      }
    }

    const localTime = document.getElementById("lt");
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
    });
    const updateTime = () => {
      if (localTime)
        localTime.textContent = `${formatter.format(new Date())} IST (UTC+5:30)`;
    };
    updateTime();
    const clockInterval = window.setInterval(updateTime, 30000);

    return () => {
      root.classList.remove("js");
      listeners.abort();
      reveal?.disconnect();
      flowObserver?.disconnect();
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(cursorFrame);
      cancelAnimationFrame(flowFrame);
      clearInterval(wordInterval);
      clearTimeout(wordTimeout);
      clearInterval(clockInterval);
      if (reducedMotion) animatedSvgs.forEach((svg) => svg.unpauseAnimations());
    };
  }, []);

  return null;
}

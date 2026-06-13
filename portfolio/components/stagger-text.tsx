"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function StaggerText({ children, className = "" }: { children: string; className?: string }) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const text = textRef.current.textContent || "";
    textRef.current.innerHTML = text
      .split("")
      .map((char) => `<span class="char">${char}</span>`)
      .join("");

    const chars = textRef.current.querySelectorAll(".char");
    gsap.from(chars, {
      opacity: 0,
      y: 20,
      stagger: 0.02,
      duration: 0.6,
      ease: "back.out",
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  }, []);

  return (
    <div ref={textRef} className={className}>
      {children}
    </div>
  );
}

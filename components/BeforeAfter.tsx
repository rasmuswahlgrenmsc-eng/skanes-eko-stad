"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
}

export default function BeforeAfter({ beforeImage, afterImage }: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragRectRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    // Set initial width
    setContainerWidth(containerRef.current.getBoundingClientRect().width);

    return () => observer.disconnect();
  }, []);

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    dragRectRef.current = containerRef.current.getBoundingClientRect();
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !dragRectRef.current) return;

    let clientX = 0;
    if ("touches" in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }

    const { left, width } = dragRectRef.current;
    const x = clientX - left;
    const position = Math.max(0, Math.min((x / width) * 100, 100));
    setSliderPosition(position);
  };

  const handleEnd = () => {
    setIsDragging(false);
    dragRectRef.current = null;
  };

  useEffect(() => {
    if (isDragging) {
      const handleGlobalMove = (e: MouseEvent | TouchEvent) => {
        // Adapt event for both touch and mouse
        // We can cast event to any to access clientX or touches safely
        let clientX = 0;
        if ("touches" in e) {
          clientX = (e as TouchEvent).touches[0].clientX;
        } else {
          clientX = (e as MouseEvent).clientX;
        }

        if (dragRectRef.current) {
          const { left, width } = dragRectRef.current;
          const x = clientX - left;
          const position = Math.max(0, Math.min((x / width) * 100, 100));
          setSliderPosition(position);
        }
      };

      const handleGlobalEnd = () => {
        setIsDragging(false);
      };

      window.addEventListener("mousemove", handleGlobalMove);
      window.addEventListener("mouseup", handleGlobalEnd);
      window.addEventListener("touchmove", handleGlobalMove);
      window.addEventListener("touchend", handleGlobalEnd);

      return () => {
        window.removeEventListener("mousemove", handleGlobalMove);
        window.removeEventListener("mouseup", handleGlobalEnd);
        window.removeEventListener("touchmove", handleGlobalMove);
        window.removeEventListener("touchend", handleGlobalEnd);
      };
    }
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleStart}
      onTouchStart={handleStart}
      className="relative w-full h-[320px] sm:h-[400px] md:h-[480px] overflow-hidden border border-sand-border select-none cursor-ew-resize"
    >
      {/* Before Image (Background) */}
      <div className="absolute inset-0 z-0 bg-charcoal-light">
        <Image
          src={beforeImage}
          alt="Före städning"
          fill
          className="object-cover pointer-events-none"
        />
        <div className="absolute top-4 left-4 glassmorphism-dark px-3 py-1 text-white text-[10px] font-semibold uppercase tracking-wider">
          Före
        </div>
      </div>

      {/* After Image (Overlay, width controlled by slider) */}
      <div
        className="absolute inset-y-0 left-0 z-10 overflow-hidden pointer-events-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <div
          className="absolute inset-y-0 left-0 pointer-events-none"
          style={{ width: containerWidth ? `${containerWidth}px` : "100%", height: "100%" }}
        >
          <Image
            src={afterImage}
            alt="Efter städning"
            fill
            className="object-cover pointer-events-none"
          />
        </div>
        <div className="absolute top-4 right-4 glassmorphism px-3 py-1 text-charcoal-dark text-[10px] font-semibold uppercase tracking-wider">
          Efter
        </div>
      </div>

      {/* Split Line */}
      <div
        className="absolute inset-y-0 z-20 w-[2px] bg-white pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handle */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-craft-accent border border-white text-white flex items-center justify-center shadow-lg pointer-events-none"
          style={{ borderRadius: "50%" }}
        >
          <ChevronsLeftRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

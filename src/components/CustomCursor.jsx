import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

function CustomCursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });

      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    const handleMouseEnter = () => {
      gsap.to(follower, {
        scale: 2.5,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(follower, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", moveCursor);

    const interactiveElements = document.querySelectorAll(
      "a, button"
    );

    interactiveElements.forEach((element) => {
      element.addEventListener(
        "mouseenter",
        handleMouseEnter
      );

      element.addEventListener(
        "mouseleave",
        handleMouseLeave
      );
    });

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );

      interactiveElements.forEach((element) => {
        element.removeEventListener(
          "mouseenter",
          handleMouseEnter
        );

        element.removeEventListener(
          "mouseleave",
          handleMouseLeave
        );
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-[9999]
          hidden
          h-2
          w-2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-white
          md:block
        "
      />

      <div
        ref={followerRef}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-[9998]
          hidden
          h-8
          w-8
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-white/40
          md:block
        "
      />
    </>
  );
}

export default CustomCursor;
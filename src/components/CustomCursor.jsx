import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    const cursor = document.querySelector(".cursor");
    const dot = document.querySelector(".cursor-dot");
    if (!cursor || !dot) return undefined;

    const move = (event) => {
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      dot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    };

    const setActive = () => cursor.classList.add("is-active");
    const setIdle = () => cursor.classList.remove("is-active");

    window.addEventListener("mousemove", move);
    document.querySelectorAll("a, button, input, textarea").forEach((element) => {
      element.addEventListener("mouseenter", setActive);
      element.addEventListener("mouseleave", setIdle);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      document.querySelectorAll("a, button, input, textarea").forEach((element) => {
        element.removeEventListener("mouseenter", setActive);
        element.removeEventListener("mouseleave", setIdle);
      });
    };
  }, []);

  return (
    <>
      <span className="cursor" aria-hidden="true" />
      <span className="cursor-dot" aria-hidden="true" />
    </>
  );
}

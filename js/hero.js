export function setupHero(hero) {
  const motion = matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)");

  function shiftShadow(x, y) {
    hero.style.setProperty("--shadow-x", x + "px");
    hero.style.setProperty("--shadow-y", (14 + y) + "px");
  }

  function followPointer(event) {
    const rect = hero.getBoundingClientRect();
    shiftShadow(
      ((event.clientX - rect.left) / rect.width - 0.5) * -16,
      ((event.clientY - rect.top) / rect.height - 0.5) * -10,
    );
  }

  function reset() {
    shiftShadow(0, 0);
  }

  function syncMotion() {
    if (motion.matches) {
      hero.addEventListener("pointermove", followPointer);
      hero.addEventListener("pointerleave", reset);
    } else {
      hero.removeEventListener("pointermove", followPointer);
      hero.removeEventListener("pointerleave", reset);
      reset();
    }
  }

  motion.addEventListener("change", syncMotion);
  syncMotion();
}

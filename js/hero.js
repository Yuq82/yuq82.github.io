export function setupHero(hero) {
  if (!matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;

  function move(x, y) {
    hero.style.setProperty("--x", x + "px");
    hero.style.setProperty("--y", y + "px");
  }

  hero.addEventListener("pointermove", event => {
    const rect = hero.getBoundingClientRect();
    move(
      ((event.clientX - rect.left) / rect.width - 0.5) * 28,
      ((event.clientY - rect.top) / rect.height - 0.5) * 22,
    );
  });
  hero.addEventListener("pointerleave", () => move(0, 0));
}

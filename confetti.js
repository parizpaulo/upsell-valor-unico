(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var COLORS = ["#14532d", "#15803d", "#22c55e", "#86efac", "#a3e635", "#facc15"];

  function burst(amount) {
    for (var i = 0; i < amount; i++) {
      var piece = document.createElement("i");
      var drift = (Math.random() - 0.5) * 260;
      piece.className = "confetti";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = COLORS[i % COLORS.length];
      document.body.appendChild(piece);
      piece.animate(
        [
          { transform: "translate3d(0, 0, 0) rotate(0)" },
          { transform: "translate3d(" + drift + "px, 110vh, 0) rotate(" + drift * 6 + "deg)" },
        ],
        { duration: 2200 + Math.random() * 2200, delay: Math.random() * 700, easing: "cubic-bezier(.25,.6,.6,1)", fill: "backwards" }
      ).onfinish = function () {
        this.effect.target.remove();
      };
    }
  }

  burst(160);

  new IntersectionObserver(function (entries, observer) {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    burst(90);
  }, { threshold: 0.6 }).observe(document.querySelector(".final"));
})();

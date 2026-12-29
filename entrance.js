(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var title = document.querySelector("h1");
  var index = 0;
  title.setAttribute("aria-label", title.innerText.replace(/\n/g, " "));

  Array.from(title.childNodes).forEach(function (node) {
    if (node.nodeType !== Node.TEXT_NODE) return;

    var fragment = document.createDocumentFragment();
    node.textContent.split(" ").forEach(function (text, position) {
      if (position) fragment.append(" ");
      var word = document.createElement("span");
      word.className = "word";
      word.setAttribute("aria-hidden", "true");
      Array.from(text).forEach(function (char) {
        var letter = document.createElement("span");
        letter.className = "letter";
        letter.style.animationDelay = index++ * 55 + "ms";
        letter.textContent = char;
        word.append(letter);
      });
      fragment.append(word);
    });
    node.replaceWith(fragment);
  });

  document.body.classList.add("animated");

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  document.querySelectorAll(".steps li, h2, .final .actions").forEach(function (element) {
    element.classList.add("reveal");
    observer.observe(element);
  });
})();

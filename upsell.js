(function () {
        var ONE_CLICK_ORIGIN = "https://payfast.stg.greenn.com.br";
        function forwardUpsellSession() {
          var query = new URLSearchParams(window.location.search);

          document.querySelectorAll('a[href*="/one-click/"]').forEach(function (link) {
            var url = new URL(link.href);
            if (url.origin !== ONE_CLICK_ORIGIN || url.pathname.indexOf("/one-click/") !== 0) return;

            ["token", "s_id", "ch_id", "f_entry", "f_untracked"].forEach(function (param) {
              var value = query.get(param);
              if (value) url.searchParams.set(param, value);
            });

            link.href = url.toString();
          });
        }

        var LOADING_MS = 10000;
        function spinner(color) {
          return (
            '<svg width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="9" stroke="' +
            color +
            '" stroke-width="3" opacity="0.25" />' +
            '<path d="M21 12a9 9 0 0 0-9-9" stroke="' +
            color +
            '" stroke-width="3" stroke-linecap="round">' +
            '<animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.8s" repeatCount="indefinite" />' +
            "</path></svg>"
          );
        }

        function hideLoading(link) {
          if (link.getAttribute("aria-busy") !== "true") return;
          link.textContent = link.dataset.upsellLabel;
          link.style.width = link.dataset.upsellWidth;
          link.style.height = link.dataset.upsellHeight;
          link.style.opacity = "";
          link.style.pointerEvents = "";
          link.style.cursor = "";
          link.removeAttribute("aria-busy");
          link.removeAttribute("aria-disabled");
        }

        function showLoading(event) {
          var link = event.target.closest("a[data-upsell-loading]");
          if (!link) return;
          if (link.getAttribute("aria-busy") === "true") {
            event.preventDefault();
            return;
          }
          var size = link.getBoundingClientRect();
          link.dataset.upsellLabel = link.textContent;
          link.dataset.upsellWidth = link.style.width;
          link.dataset.upsellHeight = link.style.height;
          link.style.width = size.width + "px";
          link.style.height = size.height + "px";
          link.style.opacity = "0.7";
          link.style.pointerEvents = "none";
          link.style.cursor = "not-allowed";
          link.setAttribute("aria-busy", "true");
          link.setAttribute("aria-disabled", "true");
          link.innerHTML = spinner(window.getComputedStyle(link).color);
          setTimeout(function () {
            hideLoading(link);
          }, LOADING_MS);
        }

        function resetLoading(event) {
          if (!event.persisted) return;
          document.querySelectorAll("a[data-upsell-loading]").forEach(hideLoading);
        }

        if (!window.greennUpsellLoading) {
          window.greennUpsellLoading = true;
          document.addEventListener("click", showLoading);
          window.addEventListener("pageshow", resetLoading);
        }

        if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", forwardUpsellSession);
        } else {
          forwardUpsellSession();
        }
      })();

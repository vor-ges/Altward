(() => {
  "use strict";

  function goToParentUrl() {
    const url = new URL(window.location.href);
    const path = url.pathname;

    // A trailing slash is treated as a cosmetic suffix first:
    // /a/b/ -> /a/b. A later shortcut press moves to /a.
    if (path.length > 1 && path.endsWith("/")) {
      url.pathname = path.replace(/\/+$/, "");
    } else {
      const segments = path.split("/").filter(Boolean);

      // Already at the origin root.
      if (segments.length === 0) return;

      segments.pop();
      url.pathname = segments.length === 0
        ? "/"
        : "/" + segments.join("/");
    }

    // Parent navigation intentionally drops query parameters and fragments.
    url.search = "";
    url.hash = "";

    if (url.href !== window.location.href) {
      window.location.assign(url.href);
    }
  }

  document.addEventListener("keydown", (event) => {
    if (
      event.altKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.metaKey &&
      event.key === "ArrowUp"
    ) {
      event.preventDefault();
      event.stopPropagation();
      goToParentUrl();
    }
  }, true);
})();

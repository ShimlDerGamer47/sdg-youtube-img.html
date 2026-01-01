document.addEventListener("DOMContentLoaded", () => {
  try {
    const html = document.documentElement;
    const body = document.body;

    const fontFamilyVar = "--font-family-var";
    const robotoBold = getComputedStyle(html)
      .getPropertyValue(fontFamilyVar)
      .trim();

    const copy = "copy";
    const dragstart = "dragstart";
    const keydown = "keydown";
    const select = "select";

    function bodyPropertyToken() {
      const eventArray = [copy, dragstart, keydown, select];
      eventArray.forEach((event) => {
        if (!event) return;

        body.addEventListener(event, (e) => e.preventDefault());
      });

      const cssBg = getComputedStyle(body)
        .getPropertyValue("background")
        .trim();
      const cssWidth = getComputedStyle(body).getPropertyValue("width").trim();
      const cssHeight = getComputedStyle(body)
        .getPropertyValue("height")
        .trim();
      const cssOverflow = getComputedStyle(body)
        .getPropertyValue("overflow")
        .trim();
      const cssMargin = getComputedStyle(body)
        .getPropertyValue("margin")
        .trim();
      const cssWkUserSelect = getComputedStyle(body)
        .getPropertyValue("-webkit-user-select")
        .trim();
      const cssUserSelect = getComputedStyle(body)
        .getPropertyValue("user-select")
        .trim();
      const cssCursor = getComputedStyle(body)
        .getPropertyValue("cursor")
        .trim();
      const cssPointerEvents = getComputedStyle(body)
        .getPropertyValue("pointer-events")
        .trim();

      if (robotoBold) {
        Object.assign(body.style, {
          fontFamily: robotoBold,
          background: cssBg || "rgb(0, 0, 0)",
          width: cssWidth || "100vw",
          height: cssHeight || "100vh",
          overflow: cssOverflow || "hidden",
          margin: cssMargin || "0px",
          webkitUserSelect: cssWkUserSelect || "none",
          userSelect: cssUserSelect || "none",
          cursor: cssCursor || "default",
          pointerEvents: cssPointerEvents || "none",
        });
      }
    }
    bodyPropertyToken();

    function imgToken() {
      const youtubeImg =
        document.getElementById("youtubeImgId") ||
        document.querySelector("#youtubeImgId");
      const img = document.querySelector("img");

      const ytImage = youtubeImg || img;

      const eventArray = [copy, dragstart, keydown, select];
      eventArray.forEach((event) => {
        if (!event) return;

        ytImage.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold) {
        Object.assign(ytImage.style, {
          fontFamily: robotoBold,
          background: "rgba(0, 0, 0, 0)",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "flex",
          alignItems: "center",
          alignContent: "center",
          justifyItems: "center",
          justifyContent: "center",
          border: "none",
          webkitUserSelect: "none",
          userSelect: "none",
          cursor: "default",
          pointerEvents: "none",
        });
      }

      function debounce(fn, delay = 100) {
        let t;
        return (...args) => {
          clearTimeout(t);
          t = setTimeout(() => fn(...args), delay);
        };
      }

      function gcd(a, b) {
        a = Math.abs(a) | 0;
        b = Math.abs(b) | 0;
        if (!a) return b;
        if (!b) return a;

        while (b) {
          const t = b;
          b = a % b;
          a = t;
        }

        return a;
      }

      function updateImageAspect() {
        try {
          const dpr = window.devicePixelRatio || 1;

          let nW = ytImage.naturalWidth || 0;
          let nH = ytImage.naturalHeight || 0;
          if (!nW || !nH) {
            nW = Math.max(1, Math.floor(ytImage.clientWidth * dpr));
            nH = Math.max(1, Math.floor(ytImage.clientHeight * dpr));
          }

          const div = gcd(nW, nH) || 1;
          const w = Math.floor(nW / div);
          const h = Math.floor(nH / div);

          ytImage.style.aspectRatio = `${w}/${h}`;
        } catch (err) {
          console.error("updateImageAspect Fehler:", err);
        }
      }

      function ensureLoadedThenUpdate() {
        if (ytImage.complete && ytImage.naturalWidth && ytImage.naturalHeight) {
          updateImageAspect();
        } else {
          ytImage.addEventListener(
            "load",
            function onLoad() {
              ytImage.removeEventListener("load", onLoad);
              updateImageAspect();
            },
            { once: true }
          );
          setTimeout(updateImageAspect, 120);
        }
      }
      ensureLoadedThenUpdate();

      const debounceUpdate = debounce(updateImageAspect, 120);
      window.addEventListener("resize", debounceUpdate);

      try {
        const ro = new ResizeObserver(debounce(() => updateImageAspect(), 80));
        ro.observe(ytImage);
        ytImage._resizeObserver = ro;
      } catch (e) {}
    }
    imgToken();
  } catch (error) {
    console.error("Fehler:", error);
  }
});

document.querySelector("#load-map")?.addEventListener("click", (event) => {
  const frame = document.createElement("iframe");
  frame.title = "Google Maps · Euskaltek";
  frame.src =
    "https://maps.google.com/maps?q=Euskaltek%2018%20bis%20avenue%20du%20Jai%20Alai%2064220%20Saint-Jean-Pied-de-Port&z=16&output=embed";
  (event.currentTarget as HTMLElement)
    .closest(".map")
    ?.querySelector("img")
    ?.replaceWith(frame);
  (event.currentTarget as HTMLElement).remove();
  frame.focus();
  frame.scrollIntoView({ block: "center" });
});

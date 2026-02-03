export function showAlert({
  alertBox = null,
  type = "success",
  message = "",
  timeout = 3000,
}) {
  console.debug("showAlert called", { alertBox, type, message });

  // If an alertBox element (or selector) is provided, try to use it for inline alerts
  if (alertBox) {
    const el =
      typeof alertBox === "string"
        ? document.querySelector(alertBox)
        : alertBox;
    if (el) {
      console.debug("Using inline alertBox element", el);
      el.className = `alert alert-${type} text-center`;
      el.innerHTML = message;
      el.classList.remove("d-none");
      // scroll the alert into view for better visibility
      try {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (err) {
        /* ignore */
      }
      setTimeout(() => el.classList.add("d-none"), timeout);
      return;
    }
    console.warn(
      "AlertBox provided but not found in DOM, falling back to floating alert",
    );
  }

  // fallback: floating alert appended to body
  const el = document.createElement("div");
  el.className = `alert alert-${type} alert-fixed`;
  el.innerHTML = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), timeout);
}

export function contactPage(req, res) {
  res.render("contact", { title: "Contact", layout: "layouts/main" });
}

export function submitContact(req, res) {
  // for demo, just echo back
  const payload = req.body;
  console.log("Contact form submitted:", payload);
  res.json({ ok: true });
}

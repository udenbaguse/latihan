import { showAlert } from "../utils/alert.js";
import { setupRealtimeValidation } from "../utils/validation.js";

const form = document.getElementById("formNama");
const alertBox = document.getElementById("alertBox");

// enable realtime validation
setupRealtimeValidation(form);

function validateContact(payload) {
  const { name, email, phone, message } = payload;
  const errors = {
    name: !name,
    email: !email || !email.includes("@"),
    phone: !phone,
    message: !message,
  };

  // mark invalid fields
  Object.keys(errors).forEach((field) => {
    const el = document.getElementById(field);
    if (!el) return;
    if (errors[field]) el.classList.add("is-invalid");
    else el.classList.remove("is-invalid");
  });

  return !Object.values(errors).some(Boolean);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value.trim(),
  };

  const valid = validateContact(payload);
  console.debug("Contact form valid:", valid, payload);
  if (!valid) {
    showAlert({
      alertBox,
      type: "danger",
      message: "<strong>Failed!</strong> check the red fields.",
    });
    return;
  }

  const res = await fetch("/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  console.debug("Contact form submission result status:", res.status);

  if (res.ok) {
    showAlert({
      alertBox,
      type: "success",
      message: "<strong>Success!</strong> message sent.",
    });
    form.reset();
    // clear validation classes
    form
      .querySelectorAll("input, textarea, select")
      .forEach((el) => el.classList.remove("is-invalid", "is-valid"));
  } else {
    showAlert({
      alertBox,
      type: "danger",
      message: "<strong>Failed!</strong> failed to send message.",
    });
  }
});

import { showAlert } from "../utils/alert.js";
import { setupRealtimeValidation } from "../utils/validation.js";

const SELECTORS = {
  submitBtn: "#submitBtn",
  uploadImage: "#uploadImage",
  projectName: "#projectName",
  startDate: "#startDate",
  endDate: "#endDate",
  description: "#description",
  techCheckboxes: ".tech-checkbox",
  techFeedback: "#techFeedback",
  alertBox: "#alertBox",
  formContainer: "#projectForm",
};

const submitBtn = document.querySelector(SELECTORS.submitBtn);
const uploadImage = document.querySelector(SELECTORS.uploadImage);
const alertBox = document.querySelector(SELECTORS.alertBox);
const formContainer = document.querySelector(SELECTORS.formContainer);

if (formContainer) setupRealtimeValidation(formContainer);

function getSelectedTechnologies() {
  return [...document.querySelectorAll(SELECTORS.techCheckboxes)]
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);
}

submitBtn.addEventListener("click", async () => {
  const name = document.querySelector(SELECTORS.projectName).value.trim();
  const startDate = document.querySelector(SELECTORS.startDate).value;
  const endDate = document.querySelector(SELECTORS.endDate).value;
  const description = document
    .querySelector(SELECTORS.description)
    .value.trim();
  const technologies = getSelectedTechnologies();
  const file = uploadImage.files[0];

  console.debug("Project form submit payload", {
    name,
    startDate,
    endDate,
    technologies,
  });

  if (!name || !startDate || !endDate || !technologies.length) {
    showAlert({
      alertBox,
      type: "danger",
      message: "Please fill required fields",
    });
    return;
  }

  const form = new FormData();
  form.append("name", name);
  form.append("startDate", startDate);
  form.append("endDate", endDate);
  form.append("description", description);
  form.append("technologies", JSON.stringify(technologies));
  if (file) form.append("image", file);

  const res = await fetch("/projects", {
    method: "POST",
    body: form,
  });

  console.debug("Project form submission status", res.status);

  if (res.ok) {
    showAlert({ alertBox, type: "success", message: "Project added" });
    // reset
    document
      .querySelectorAll("input, textarea, select")
      .forEach((el) => (el.value = ""));
    document
      .querySelectorAll(".tech-checkbox")
      .forEach((cb) => (cb.checked = false));
    uploadImage.value = "";

    // clear validation classes
    if (formContainer) {
      formContainer
        .querySelectorAll("input, textarea, select")
        .forEach((el) => el.classList.remove("is-invalid", "is-valid"));
    }

    // refresh list
    await import("../actions/projects.js").then((m) => m.renderProjects());
  } else {
    showAlert({ alertBox, type: "danger", message: "Failed to add project" });
  }
});

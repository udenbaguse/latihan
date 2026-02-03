import * as projectService from "../services/projectService.js";

export async function listPage(req, res) {
  const projects = await projectService.listProjects();
  res.render("projects", {
    projects,
    title: "My Projects",
    layout: "layouts/main",
  });
}

export async function projectsJson(req, res) {
  const projects = await projectService.listProjects();
  res.json(projects);
}

export async function detailPage(req, res) {
  const { id } = req.params;
  const project = await projectService.getProjectById(id);
  if (!project) return res.status(404).send("Project not found");
  res.render("project-detail", {
    project,
    title: project.name,
    layout: "layouts/main",
  });
}

export async function createProject(req, res) {
  try {
    const body = { ...req.body };
    // parse technologies if sent as JSON string
    if (body.technologies && typeof body.technologies === "string") {
      try {
        body.technologies = JSON.parse(body.technologies);
      } catch (e) {
        body.technologies = body.technologies
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }

    // if file uploaded, set image path
    if (req.file && req.file.filename) {
      body.image = `/uploads/${req.file.filename}`;
    }

    const project = await projectService.createProject(body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteProjectController(req, res) {
  const { id } = req.params;
  await projectService.deleteProject(id);
  res.status(204).end();
}

export async function updateProjectController(req, res) {
  try {
    const { id } = req.params;
    const body = { ...req.body };

    if (body.technologies && typeof body.technologies === "string") {
      try {
        body.technologies = JSON.parse(body.technologies);
      } catch (e) {
        body.technologies = body.technologies
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }

    if (req.file && req.file.filename) {
      body.image = `/uploads/${req.file.filename}`;
    }

    const updated = await projectService.updateProject(id, body);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

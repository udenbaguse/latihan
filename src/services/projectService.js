import * as projectModel from "../models/projectModel.js";

export async function listProjects() {
  return await projectModel.getAllProjects();
}

export async function getProjectById(id) {
  return await projectModel.getProjectById(id);
}

export async function createProject(data) {
  // parse technologies if string
  if (data.technologies && typeof data.technologies === "string") {
    try {
      data.technologies = JSON.parse(data.technologies);
    } catch (e) {
      data.technologies = data.technologies
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  // basic business logic / validation
  if (
    !data.name ||
    !data.startDate ||
    !data.endDate ||
    !data.technologies ||
    !data.technologies.length
  )
    throw new Error(
      "Missing required fields: name,startDate,endDate,technologies",
    );

  const project = {
    id: data.id || Date.now().toString(),
    name: data.name,
    startDate: data.startDate,
    endDate: data.endDate,
    description: data.description || "",
    technologies: data.technologies,
    image: data.image || "https://via.placeholder.com/300x200",
  };

  await projectModel.createProject(project);
  return project;
}

export async function updateProject(id, data) {
  // normalize technologies
  if (data.technologies && typeof data.technologies === "string") {
    try {
      data.technologies = JSON.parse(data.technologies);
    } catch (e) {
      data.technologies = data.technologies
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  return await projectModel.updateProject(id, data);
}

export async function deleteProject(id) {
  await projectModel.deleteProject(id);
}

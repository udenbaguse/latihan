import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, "../data/projects.json");

async function readData() {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.writeFile(DATA_PATH, "[]", "utf-8");
      return [];
    }
    throw err;
  }
}

async function writeData(data) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function getAllProjects() {
  return await readData();
}

export async function getProjectById(id) {
  const projects = await readData();
  return projects.find((p) => p.id == id);
}

export async function createProject(project) {
  const projects = await readData();
  projects.push(project);
  await writeData(projects);
  return project;
}

export async function updateProject(id, newData) {
  const projects = await readData();
  const idx = projects.findIndex((p) => p.id == id);
  if (idx === -1) return null;
  projects[idx] = { ...projects[idx], ...newData };
  await writeData(projects);
  return projects[idx];
}

export async function deleteProject(id) {
  const projects = await readData();
  const filtered = projects.filter((p) => p.id != id);
  await writeData(filtered);
  return;
}

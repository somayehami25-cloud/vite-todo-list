import { useState } from "react";

import ProjectSidebar from "./components/ProjectSidebar";
import NoProjectSelected from "./components/NoProjectSelected";
import NewProject from "./components/NewProject";
import SelectedProject from "./components/SelectedProject";

function App() {
const [projectState, setProjectState] = useState({
selectedProjectId: undefined,
projects: [],
tasks: [],
});

function handleAddTask(text) {
setProjectState((prevState) => {
const taskId = Math.random();

  const newTask = {
    text: text,
    projectId: prevState.selectedProjectId,
    id: taskId,
  };

  return {
    ...prevState,
    tasks: [newTask, ...prevState.tasks],
  };
});
}

function handleDeleteTask(taskId) {
setProjectState((prevState) => ({
...prevState,
tasks: prevState.tasks.filter(
(task) => task.id !== taskId
),
}));
}

function handleStartAddProject() {
setProjectState((prevState) => ({
...prevState,
selectedProjectId: null,
}));
}

function handleCancelAddProject() {
setProjectState((prevState) => ({
...prevState,
selectedProjectId: undefined,
}));
}

function handleAddProject(projectData) {
setProjectState((prevState) => {
const newProject = {
...projectData,
id: Date.now(),
};

  return {
    ...prevState,
    selectedProjectId: newProject.id,
    projects: [...prevState.projects, newProject],
  };
});
}

function handleSelectProject(id) {
setProjectState((prevState) => ({
...prevState,
selectedProjectId: id,
}));
}

function handleDeleteProject() {
setProjectState((prevState) => ({
...prevState,
selectedProjectId: undefined,
projects: prevState.projects.filter(
(project) => project.id !== prevState.selectedProjectId
),
tasks: prevState.tasks.filter(
(task) => task.projectId !== prevState.selectedProjectId
),
}));
}

const selectedProject = projectState.projects.find(
(project) => project.id === projectState.selectedProjectId
);

let content;

if (projectState.selectedProjectId === null) {
content = (
<NewProject
onSave={handleAddProject}
onCancel={handleCancelAddProject}
/>
);
} else if (selectedProject) {
content = (
<SelectedProject
project={selectedProject}
onDelete={handleDeleteProject}
onAddTask={handleAddTask}
onDeleteTask={handleDeleteTask}
tasks={projectState.tasks.filter(
(task) =>
task.projectId === projectState.selectedProjectId
)}
/>
);
} else {
content = (
<NoProjectSelected
onStartAddProject={handleStartAddProject}
/>
);
}

return (
<main className="h-screen my-8 flex gap-8">
<ProjectSidebar
projects={projectState.projects}
selectedProjectId={projectState.selectedProjectId}
onStartAddProject={handleStartAddProject}
onSelectProject={handleSelectProject}
/>

  {content}
</main>
);
}

export default App;
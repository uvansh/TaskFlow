import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TaskPage";
import ProjectsPage from "./pages/ProjectPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        <Route index element={<DashboardPage />} />

        <Route path="tasks" element={<TasksPage />} />

        <Route path="projects" element={<ProjectsPage />} />

      </Route>
    </Routes>
  );
}

export default App;
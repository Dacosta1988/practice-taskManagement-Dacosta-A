import { BrowserRouter, Routes, Route, Link } from "react-router";
import TaskList from "./components/TaskList.jsx";
import TaskDetail from "./components/TaskDetail.jsx";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/task/:id" element={<TaskDetail />} />
          <Route path="/task" element={<TaskDetail />} />
          <Route
            path="*"
            element={
              <section>
                <h1>Page Not Found</h1>
                <Link to="/">Back to Task List</Link>
              </section>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
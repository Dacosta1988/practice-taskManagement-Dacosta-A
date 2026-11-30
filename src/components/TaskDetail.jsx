import { Link, useParams } from "react-router";
import { tasks } from "../tasks.js";

export default function TaskDetail() {
  const { id } = useParams();

  const task = tasks.find((task) => String(task.id) === id);

  if (!task) {
    return (
      <section>
        <h1>Task Not Found</h1>
        <p>
          {id
            ? "No task matches this ID."
            : "A task ID is required."}
        </p>
        <Link to="/">Back to Task List</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <Link to="/">Back to Task List</Link>
    </section>
  );
}
import { Link } from "react-router";
import { tasks } from "../tasks.js";

export default function TaskList() {
  return (
    <section>
      <h1>Task List</h1>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <Link to={`/task/${task.id}`}>
              {task.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
import { addTask, getTasks, removeTask } from "@/lib/tasks";

export default async function () {
  const tasks = await getTasks();
  return (
    <>
      <form action={addTask}>
        <label>
          New task: <input name="title" />
        </label>
        <button>Submit</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <form action={removeTask.bind(null, task.id)} key={task.id}>
            {/* flex + justify-between + items-center pour espacer et aligner */}
            <li>
              <span style={{ marginRight: "24px" }}>{task.title}</span>

              <button style={{ backgroundColor: "#ef4444", color: "white" }}>
                Delete task
              </button>
            </li>
          </form>
        ))}
      </ul>
    </>
  );
}

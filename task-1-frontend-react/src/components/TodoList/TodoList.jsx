import TodoItem from "../TodoItem/TodoItem"
import "./TodoList.css"

export default function TodoList({ tasks, setTasks }) {
  return (
    <div className="todo-list">
      {tasks.length === 0 ? (
        <div className="todo-empty">
          ✨ No tasks yet — add your first task!
        </div>
      ) : (
        [...tasks]
          .reverse()
          .map((task) => (
            <TodoItem key={task.id} task={task} setTasks={setTasks} />
          ))
      )}
    </div>
  );
}

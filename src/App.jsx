import { useRef, useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React state management', completed: false },
    { id: 2, text: 'Practice event handling', completed: false },
  ])
  const [text, setText] = useState('')
  const nextTaskId = useRef(3)

  function addTask(event) {
    event.preventDefault()
    const nextTask = text.trim()
    if (!nextTask) return

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: nextTaskId.current++, text: nextTask, completed: false },
    ])
    setText('')
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    )
  }

  return (
    <main className="todo-app">
      <header>
        <h1>Todo List</h1>
      </header>

      <form className="task-form" onSubmit={addTask}>
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Enter a task..."
          aria-label="New task"
        />
        <button type="submit">Add Task</button>
      </form>

      {tasks.length === 0 ? (
        <p className="empty-state">No tasks yet. Add one above!</p>
      ) : (
        <ul className="task-list" aria-label="Tasks">
          {tasks.map((task) => (
            <li
              className={task.completed ? 'task completed' : 'task'}
              key={task.id}
            >
              <span>{task.text}</span>
              <div className="actions">
                <button
                  type="button"
                  className="complete-button"
                  onClick={() => toggleTask(task.id)}
                  aria-label={
                    task.completed
                      ? `Mark ${task.text} as incomplete`
                      : `Mark ${task.text} as completed`
                  }
                >
                  {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.text}`}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App

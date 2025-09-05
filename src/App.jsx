import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  const addTask = () => {
    if (input.trim() === '') return
    setTasks([...tasks, input])
    setInput('')
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Todolist App</a>
        </div>
      </nav>

      <div className="container">
        <div className="mb-3 d-flex">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Enter a task"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button className="btn btn-success" onClick={addTask}>
            Add Task
          </button>
        </div>
        <ul className="list-group">
          {tasks.map((task, idx) => (
            <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
              {task}
              <button className="btn btn-danger btn-sm" onClick={() => deleteTask(idx)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App

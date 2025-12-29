import React, { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskName, setTaskName] = useState('')
  const [progress, setProgress] = useState(0)

  const handleAddTask = (e) => {
    e.preventDefault() 
    if (taskName.trim() === '') return

    const newTask = {
      id: Date.now(),
      name: taskName,
      progress: parseInt(progress) || 0,
      createdAt: new Date().toLocaleDateString('ja-JP')
    }

    setTasks([...tasks, newTask])
    setTaskName('')
    setProgress(0)
  }

  const handleUpdateProgress = (id, newProgress) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, progress: Math.max(0, Math.min(100, newProgress)) } : task
    ))
  }

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const totalProgress = tasks.length > 0
    ? Math.round(tasks.reduce((sum, task) => sum + task.progress, 0) / tasks.length)
    : 0

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📊 進捗管理アプリ</h1>
          <div className="overall-progress">
            <div className="overall-progress-label">
              <span>全体進捗</span>
              <span className="overall-progress-value">{totalProgress}%</span>
            </div>
            <div className="progress-bar-container">
              <div
                className="progress-bar-fill overall"
                style={{ width: `${totalProgress}%` }}
              ></div>
            </div>
          </div>
        </header>

        <form className="task-form" onSubmit={handleAddTask}>
          <div className="form-group">
            <input
              type="text"
              className="task-input"
              placeholder="タスク名を入力..."
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="progress-label">
              初期進捗: {progress}%
            </label>
            <input
              type="range"
              className="progress-slider"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(e.target.value)}
            />
          </div>
          <button type="submit" className="add-button">
            ➕ タスクを追加
          </button>
        </form>

        <div className="tasks-container">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>📝 タスクがありません</p>
              <p className="empty-state-subtitle">上記のフォームからタスクを追加してください</p>
            </div>
          ) : (
            <div className="tasks-list">
              {tasks.map(task => (
                <div key={task.id} className="task-card">
                  <div className="task-header">
                    <h3 className="task-name">{task.name}</h3>
                    <button
                      className="delete-button"
                      onClick={() => handleDeleteTask(task.id)}
                      aria-label="削除"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="task-progress-section">
                    <div className="progress-info">
                      <span className="progress-label">進捗</span>
                      <span className="progress-percentage">{task.progress}%</span>
                    </div>
                    <div className="progress-bar-container">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${task.progress}%` }}
                      ></div>
                    </div>
                    <input
                      type="range"
                      className="progress-slider"
                      min="0"
                      max="100"
                      value={task.progress}
                      onChange={(e) => handleUpdateProgress(task.id, parseInt(e.target.value))}
                    />
                  </div>
                  <div className="task-footer">
                    <span className="task-date">作成日: {task.createdAt}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App



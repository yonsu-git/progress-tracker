import React, { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskName, setTaskName] = useState('')
  const [sectionCount, setSectionCount] = useState(3)
  const [customSectionCount, setCustomSectionCount] = useState('')
  const [useCustomSection, setUseCustomSection] = useState(false)

  const handleAddTask = (e) => {
    e.preventDefault() 
    if (taskName.trim() === '') return

    const finalSectionCount = useCustomSection 
      ? parseInt(customSectionCount) || 3
      : parseInt(sectionCount) || 3

    if (finalSectionCount < 1 || finalSectionCount > 100) {
      alert('セクション数は1〜100の範囲で入力してください')
      return
    }

    const sections = Array.from({ length: finalSectionCount }, (_, index) => ({
      id: index + 1,
      completed: false
    }))

    const newTask = {
      id: Date.now(),
      name: taskName.trim(),
      sections: sections,
      createdAt: new Date().toLocaleDateString('ja-JP')
    }

    setTasks([...tasks, newTask])
    setTaskName('')
    setSectionCount(3)
    setCustomSectionCount('')
    setUseCustomSection(false)
  }

  const handleToggleSection = (taskId, sectionId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        const updatedSections = task.sections.map(section =>
          section.id === sectionId ? { ...section, completed: !section.completed } : section
        )
        return { ...task, sections: updatedSections }
      }
      return task
    }))
  }

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const getTaskProgress = (task) => {
    const completedCount = task.sections.filter(s => s.completed).length
    return Math.round((completedCount / task.sections.length) * 100)
  }

  const totalProgress = tasks.length > 0
    ? Math.round(tasks.reduce((sum, task) => sum + getTaskProgress(task), 0) / tasks.length)
    : 0

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📊 進捗管理アプリ</h1>
          {tasks.length > 0 && (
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
          )}
        </header>

        <form className="task-form" onSubmit={handleAddTask}>
          <div className="form-group">
            <label className="form-label">タスク名</label>
            <input
              type="text"
              className="task-input"
              placeholder="タスク名を入力..."
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">タスク数の入力</label>
            <div className="section-count-selector">
              <div className="section-count-options">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="sectionCountType"
                    checked={!useCustomSection}
                    onChange={() => setUseCustomSection(false)}
                  />
                  <span>プルダウンから選択</span>
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="sectionCountType"
                    checked={useCustomSection}
                    onChange={() => setUseCustomSection(true)}
                  />
                  <span>カスタム入力</span>
                </label>
              </div>
              {!useCustomSection ? (
                <select
                  className="section-count-select"
                  value={sectionCount}
                  onChange={(e) => setSectionCount(parseInt(e.target.value))}
                >
                  {Array.from({ length: 20 }, (_, i) => i + 1).map(num => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="number"
                  className="section-count-input"
                  placeholder="セクション数を入力（1-100）"
                  min="1"
                  max="100"
                  value={customSectionCount}
                  onChange={(e) => setCustomSectionCount(e.target.value)}
                />
              )}
            </div>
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
              {tasks.map(task => {
                const taskProgress = getTaskProgress(task)
                const completedSections = task.sections.filter(s => s.completed).length
                return (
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
                        <span className="progress-percentage">
                          {completedSections}/{task.sections.length} ({taskProgress}%)
                        </span>
                      </div>
                      <div className="task-progress-graph-container">
                        <div className="task-progress-graph">
                          {task.sections.map((section, index) => {
                            const isCompleted = section.completed
                            const isLast = index === task.sections.length - 1
                            return (
                              <React.Fragment key={section.id}>
                                <div
                                  className={`task-progress-point ${isCompleted ? 'completed' : ''}`}
                                  onClick={() => handleToggleSection(task.id, section.id)}
                                  title={`セクション ${section.id} - ${isCompleted ? '完了' : '未完了'}`}
                                >
                                  <div className="task-progress-point-inner">
                                    {isCompleted && <div className="task-progress-checkmark">✓</div>}
                                  </div>
                                </div>
                                {!isLast && (
                                  <div className={`task-progress-line ${isCompleted ? 'completed' : ''}`}></div>
                                )}
                              </React.Fragment>
                            )
                          })}
                        </div>
                      </div>
                      <div className="progress-bar-container">
                        <div
                          className="progress-bar-fill"
                          style={{ width: `${taskProgress}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="task-footer">
                      <span className="task-date">作成日: {task.createdAt}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App



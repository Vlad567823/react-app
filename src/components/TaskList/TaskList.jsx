import React, { Component } from "react";
import "./TaskList.css";

class TaskList extends Component {
  // Статичний масив завдань
  static tasks = [
    { id: 1, text: "Вивчити React" },
    { id: 2, text: "Зробити домашнє завдання" },
    { id: 3, text: "Запушити проєкт на GitHub" },
  ];

  handleDelete = (id) => {
    // Видаляємо елемент із статичного масиву
    TaskList.tasks = TaskList.tasks.filter((task) => task.id !== id);

    // Примусовий перерендер (без state)
    this.forceUpdate();
  };

  render() {
    return (
      <div className="task-container">
        <h2>Список завдань</h2>

        <ul className="task-list">
          {TaskList.tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span>{task.text}</span>
              <button
                className="delete-btn"
                onClick={() => this.handleDelete(task.id)}
              >
                Видалити
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default TaskList;
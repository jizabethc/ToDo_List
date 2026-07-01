import React, { useState } from "react";
import "./TodoList.css";
import {
  FaPlus,
  FaTrash,
  FaClipboardList,
} from "react-icons/fa";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [headingInput, setHeadingInput] = useState("");
  const [listInputs, setListInputs] = useState({});

  const handleAddTodo = () => {
    if (headingInput.trim() === "") return;

    setTodos([
      ...todos,
      {
        heading: headingInput,
        lists: [],
      },
    ]);

    setHeadingInput("");
  };

  const handleDeleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleListInputChange = (index, value) => {
    setListInputs({
      ...listInputs,
      [index]: value,
    });
  };

  const handleAddList = (index) => {
    if (!listInputs[index]?.trim()) return;

    const updated = [...todos];
    updated[index].lists.push(listInputs[index]);

    setTodos(updated);

    setListInputs({
      ...listInputs,
      [index]: "",
    });
  };

  const handleDeleteList = (todoIndex, listIndex) => {
    const updated = [...todos];
    updated[todoIndex].lists.splice(listIndex, 1);

    setTodos(updated);
  };

  return (
    <div className="todo-container">

      <h1 className="title">
        ✨ My ToDo List ✨
      </h1>

      <div className="input-container">

        <input
          type="text"
          placeholder="Create a new category..."
          value={headingInput}
          onChange={(e) =>
            setHeadingInput(e.target.value)
          }
          className="heading-input"
        />

        <button
          onClick={handleAddTodo}
          className="add-btn"
        >
          <FaPlus /> Add Heading
        </button>

      </div>

      <div className="todo_main">

        {todos.map((todo, index) => (

          <div className="todo-card" key={index}>

            <div className="heading_todo">

              <h2>
                <FaClipboardList /> {todo.heading}
              </h2>

              <button
                className="delete-heading"
                onClick={() => handleDeleteTodo(index)}
              >
                <FaTrash />
              </button>

            </div>

            <ul>

              {todo.lists.map((item, listIndex) => (

                <li
                  key={listIndex}
                  className="todo_inside_list"
                >
                  <span>🌸 {item}</span>

                  <button
                    className="delete-list"
                    onClick={() =>
                      handleDeleteList(index, listIndex)
                    }
                  >
                    <FaTrash />
                  </button>

                </li>

              ))}

            </ul>

            <div className="add_list">

              <input
                type="text"
                placeholder="Add a task..."
                value={listInputs[index] || ""}
                onChange={(e) =>
                  handleListInputChange(index, e.target.value)
                }
                className="list-input"
              />

              <button
                className="add-btn"
                onClick={() => handleAddList(index)}
              >
                <FaPlus />
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default TodoList;
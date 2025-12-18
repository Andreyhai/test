import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;

    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);
    setInput("");
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const removeTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const hasCompleted = todos.some((t) => t.completed);

  return (
    <div className="app">
      <div className="todo-card">
        <h1>Простой Todo</h1>

        <div className="todo-input-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Что нужно сделать?"
          />
          <button onClick={addTodo} disabled={!input.trim()}>
            Добавить
          </button>
        </div>

        {todos.length === 0 ? (
          <p className="empty">Список пуст. Добавьте первую задачу 👇</p>
        ) : (
          <>
            <ul className="todo-list">
              {todos.map((todo) => (
                <li key={todo.id} className={todo.completed ? "completed" : ""}>
                  <label>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span>{todo.text}</span>
                  </label>
                  <button
                    className="delete-btn"
                    onClick={() => removeTodo(todo.id)}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>

            <div className="todo-footer">
              <span>Всего: {todos.length}</span>
              <span>
                Выполнено: {todos.filter((t) => t.completed).length}
              </span>
              <button
                className="clear-btn"
                onClick={clearCompleted}
                disabled={!hasCompleted}
              >
                Удалить выполненные
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;



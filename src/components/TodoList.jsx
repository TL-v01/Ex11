function TodoList({ newTodo, todos, onNewTodoChange, onAddTodo, onDeleteTodo }) {
  return (
    <section className="card">
      <h2>1. Create a todo list</h2>
      <form className="form-row" onSubmit={onAddTodo}>
        <input
          type="text"
          value={newTodo}
          onChange={onNewTodoChange}
          placeholder="Enter new item"
          aria-label="New todo item"
        />
        <button type="submit">Add List</button>
      </form>

      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-state">No items yet.</p>
        ) : (
          <ul>
            {todos.map((todo, index) => (
              <li key={`${todo}-${index}`}>
                <span>{todo}</span>
                <button type="button" onClick={() => onDeleteTodo(index)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default TodoList;

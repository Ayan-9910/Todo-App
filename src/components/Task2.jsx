import { useNavigate, Link } from 'react-router-dom';

const Task2 = () => {
  const navigate = useNavigate();
  const todos = JSON.parse(localStorage.getItem('todos')) || [];

  const handleDelete = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
    window.location.reload();
  };

  return (
    <div>
      <h2>Manage Todos</h2>
      {todos.length === 0 ? (
        <p>No todos available</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <strong>{todo.title}</strong>: {todo.description}
              <div>
                <button onClick={() => handleDelete(todo.id)}>Delete</button>
                <Link to={`/edit/${todo.id}`}>
                  <button>Edit</button>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
      <button onClick={() => navigate('/')}>Back</button>
    </div>
  );
};

export default Task2;

import { useNavigate } from 'react-router-dom';

const Task1 = () => {
  const navigate = useNavigate();
  const todos = JSON.parse(localStorage.getItem('todos')) || [];

  return (
    <div>
      <h2>All Todos</h2>
      {todos.length === 0 ? (
        <p>No todos available</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <strong>{todo.title}</strong>: {todo.description}
            </li>
          ))}
        </ul>
      )}
      <button onClick={() => navigate('/')}>Back</button>
      
    </div>
  );
};

export default Task1;

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const EditTodo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const todos = JSON.parse(localStorage.getItem('todos')) || [];
  const todo = todos.find((t) => t.id === Number(id));
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedTodos = todos.map((t) =>
      t.id === Number(id) ? { ...t, title, description } : t
    );
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
    navigate('/');
  };

  return (
    <div>
      <h2>Edit Todo</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label>Description: </label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>
        <button type="submit">Submit</button>
      </form>
      <button onClick={() => navigate('/')}>Back</button>
    </div>
  );
};

export default EditTodo;

import { Routes, Route, Link, useLocation } from 'react-router-dom';
import AddTodo from './components/AddTodo';
import Task1 from './components/Task1';
import Task2 from './components/Task2';
import EditTodo from './components/EditTodo';
import './App.css';

const App = () => {
  const location = useLocation(); // Hook to get current route

  return (
    <div className="app">
      <h1>Todo Management</h1>
      
      {/* Show buttons only on the main page */}
      {location.pathname === '/' && (
        <div className="button-group">
          <Link to="/add">
            <button>Add Todo</button>
          </Link>
          <Link to="/task1">
            <button>Task 1</button>
          </Link>
          <Link to="/task2">
            <button>Task 2</button>
          </Link>
        </div>
      )}

      <Routes>
        <Route path="/" element={<h2>Welcome to the Todo App</h2>} />
        <Route path="/add" element={<AddTodo />} />
        <Route path="/task1" element={<Task1 />} />
        <Route path="/task2" element={<Task2 />} />
        <Route path="/edit/:id" element={<EditTodo />} />
      </Routes>
    </div>
  );
};

export default App;

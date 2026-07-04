import { useReducer, useEffect, useRef, useState } from 'react';
import TaskList from './TaskList';

function reducer(state, action) {
  switch(action.type) {
    case 'ADD':
      return [...state, {id: Date.now(), text: action.payload, completed: false}];
    case 'TOGGLE':
      return state.map(task =>
        task.id === action.payload? {...task, completed:!task.completed} : task
      );
    case 'DELETE':
      return state.filter(task => task.id!== action.payload);
    case 'LOAD':
      return action.payload;
    default:
      return state;
  }
}

function App() {
  const [tasks, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const renderCount = useRef(0);

  renderCount.current = renderCount.current + 1;

  useEffect(() => {
    if(inputRef.current) {
      inputRef.current.focus();
    }
    const saved = localStorage.getItem('tasks');
    if(saved) {
      dispatch({type: 'LOAD', payload: JSON.parse(saved)});
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if(input.trim() === '') return;
    dispatch({type: 'ADD', payload: input});
    setInput('');
  }

  const completed = tasks.filter(t => t.completed).length;

  return (
    <div style={{padding: '20px', maxWidth: '500px', margin: 'auto'}}>
      <h1>Task Manager</h1>
      <p>Total: {tasks.length} | Completed: {completed}</p>
      <p>Renders: {renderCount.current}</p>
      <input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={addTask}>Add</button>
      <TaskList tasks={tasks} dispatch={dispatch} />
    </div>
  )
}

export default App;
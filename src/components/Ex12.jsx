import React, { useState } from 'react';

export default function Ex12_useState() {
  // 1. Counter State
  const [count, setCount] = useState(0);

  // 2. Controlled Input State
  const [text, setText] = useState('');

  // 3. Toggle Visibility State
  const [isVisible, setIsVisible] = useState(false);

  // 4. Todo List State
  const [todos, setTodos] = useState([]);
  const [todoInput, setTodoInput] = useState('');

  // 5. Color Switcher State
  const [color, setColor] = useState('#ffffff');

  // 6. Search Filter State
  const itemsList = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes', 'Pineapple'];
  const [searchTerm, setSearchTerm] = useState('');

  // 7. Drag and Drop State
  const [dragItems, setDragItems] = useState(['Item 1', 'Item 2', 'Item 3', 'Item 4']);
  const [draggingItem, setDraggingItem] = useState(null);

  // Handlers cho Drag and Drop
  const handleDragStart = (index) => setDraggingItem(index);
  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggingItem === null || draggingItem === index) return;
    const newList = [...dragItems];
    const draggedItemContent = newList[draggingItem];
    newList.splice(draggingItem, 1);
    newList.splice(index, 0, draggedItemContent);
    setDraggingItem(index);
    setDragItems(newList);
  };
  const handleDragEnd = () => setDraggingItem(null);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#1b8a3e' }}>Exercise 12: useState Hooks</h2>

      {/* 1. Simple Counter */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px' }}>
        <h4>1. Simple Counter</h4>
        <p>Current Count: <strong>{count}</strong></p>
        <button onClick={() => setCount(count + 1)} className="btn btn-sm btn-success">Increment</button>
      </div>

      {/* 2. Controlled Input Field */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px' }}>
        <h4>2. Controlled Input Field</h4>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type something..." className="form-control mb-2" style={{ maxWidth: '300px' }} />
        <p>Real-time Text: <strong>{text}</strong></p>
      </div>

      {/* 3. Toggle Visibility */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px' }}>
        <h4>3. Toggle Visibility</h4>
        <button onClick={() => setIsVisible(!isVisible)} className="btn btn-sm btn-primary mb-2">
          {isVisible ? 'Hide Text' : 'Show Text'}
        </button>
        {isVisible && <p style={{ backgroundColor: '#f1f5f9', padding: '10px' }}>Peek-a-boo! Now you see me.</p>}
      </div>

      {/* 4. Todo List */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px' }}>
        <h4>4. Todo List</h4>
        <div className="d-flex gap-2 mb-2" style={{ maxWidth: '400px' }}>
          <input type="text" value={todoInput} onChange={(e) => setTodoInput(e.target.value)} placeholder="New todo..." className="form-control" />
          <button onClick={() => { if(todoInput.trim()) { setTodos([...todos, {id: Date.now(), text: todoInput}]); setTodoInput(''); } }} className="btn btn-success">Add</button>
        </div>
        <ul>
          {todos.map(todo => (
            <li key={todo.id} className="mb-1">
              {todo.text} <button onClick={() => setTodos(todos.filter(t => t.id !== todo.id))} className="btn btn-xs btn-danger ms-2" style={{ padding: '2px 6px', fontSize: '12px' }}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      {/* 5. Color Switcher */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px', backgroundColor: color }}>
        <h4>5. Color Switcher</h4>
        <select onChange={(e) => setColor(e.target.value)} className="form-select" style={{ maxWidth: '200px' }}>
          <option value="#ffffff">White</option>
          <option value="#fecdd3">Soft Red</option>
          <option value="#bbf7d0">Soft Green</option>
          <option value="#bfdbfe">Soft Blue</option>
        </select>
      </div>

      {/* 6. Search Filter */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px' }}>
        <h4>6. Search Filter</h4>
        <input type="text" placeholder="Search fruits..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="form-control mb-2" style={{ maxWidth: '300px' }} />
        <ul>
          {itemsList.filter(item => item.toLowerCase().includes(searchTerm.toLowerCase())).map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>

      {/* 7. Drag and Drop List */}
      <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
        <h4>7. Drag and Drop List (Reorder)</h4>
        <p style={{ fontSize: '13px', color: '#666' }}>Kéo thả các phần tử để sắp xếp lại thứ tự:</p>
        {dragItems.map((item, index) => (
          <div
            key={index}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            style={{
              padding: '10px',
              margin: '5px 0',
              backgroundColor: draggingItem === index ? '#e2e8f0' : '#fff',
              border: '1px dashed #94a3b8',
              borderRadius: '4px',
              cursor: 'grab'
            }}
          >
            ☰ {item}
          </div>
        ))}
      </div>
    </div>
  );
}
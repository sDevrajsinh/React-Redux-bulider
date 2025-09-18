import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, removeTodo } from './todosSlice';
import Button from '../../components/Button';
import { Card, Form, ListGroup } from 'react-bootstrap';

const Todos = () => {
  const todos = useSelector(state => state.todos.items);
  const dispatch = useDispatch();
  const [text, setText] = useState('');

  const handleAdd = e => {
    e.preventDefault();
    if (text.trim()) {
      dispatch(addTodo(text));
      setText('');
    }
  };

  return (
    <Card className="mx-auto mt-5 p-4 shadow-sm" style={{ maxWidth: '600px' }}>
      <Card.Body>
        <Card.Title className="text-center mb-4">Todo List</Card.Title>
        <Form onSubmit={handleAdd} className="d-flex mb-3">
          <Form.Control
            type="text"
            placeholder="Add new todo..."
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <Button type="submit" className="ms-2">Add</Button>
        </Form>
        <ListGroup>
          {todos.map(todo => (
            <ListGroup.Item
              key={todo.id}
              className="d-flex justify-content-between align-items-center"
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                cursor: 'pointer',
                backgroundColor: todo.completed ? '#d4edda' : '',
              }}
              onClick={() => dispatch(toggleTodo(todo.id))}
            >
              {todo.text}
              <Button variant="danger" size="sm" onClick={(e) => { e.stopPropagation(); dispatch(removeTodo(todo.id)); }}>
                Delete
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>
  );
};

export default Todos;

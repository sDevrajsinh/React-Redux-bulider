import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Card, Form, ListGroup } from 'react-bootstrap';
import Button from '../components/Button';

const BuilderPage = () => {
  const [sliceName, setSliceName] = useState('');
  const [actions, setActions] = useState([]);
  const [newAction, setNewAction] = useState('');

  const handleAddAction = () => {
    if (newAction.trim()) {
      setActions([...actions, newAction.trim()]);
      setNewAction('');
    }
  };

  const handleCreateSlice = () => {
    if (!sliceName || actions.length === 0) {
      alert('Enter slice name and actions.');
      return;
    }
    let code = `import { createSlice } from '@reduxjs/toolkit';\n\n`;
    code += `const initialState = {};\n\n`;
    code += `const ${sliceName}Slice = createSlice({\n  name: '${sliceName}',\n  initialState,\n  reducers: {\n`;
    actions.forEach(act => {
      code += `    ${act}: state => { /* TODO */ },\n`;
    });
    code += `  },\n});\n\nexport const { ${actions.join(', ')} } = ${sliceName}Slice.actions;\nexport default ${sliceName}Slice.reducer;`;
    alert(`Slice Created!\n\nCopy this code:\n\n${code}`);
  };

  return (
    <Card className="mx-auto mt-5 p-4 shadow-sm" style={{ maxWidth: '700px' }}>
      <Card.Body>
        <Card.Title className="text-center mb-4">Redux Builder UI</Card.Title>
        <Form className="mb-3">
          <Form.Control
            type="text"
            placeholder="Slice Name"
            value={sliceName}
            onChange={e => setSliceName(e.target.value)}
          />
        </Form>
        <Form className="d-flex mb-2">
          <Form.Control
            type="text"
            placeholder="Action Name"
            value={newAction}
            onChange={e => setNewAction(e.target.value)}
          />
          <Button variant="success" className="ms-2" onClick={handleAddAction}>Add Action</Button>
        </Form>
        <ListGroup className="mb-3">
          {actions.map((act, idx) => (
            <ListGroup.Item key={idx}>{act}</ListGroup.Item>
          ))}
        </ListGroup>
        <Button variant="primary" onClick={handleCreateSlice}>Generate Slice Code</Button>
      </Card.Body>
    </Card>
  );
};

export default BuilderPage;

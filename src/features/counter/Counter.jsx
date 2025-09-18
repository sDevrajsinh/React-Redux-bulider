import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, addAmount, asyncAdd, reset } from './counterSlice';
import { Card, Button, Form } from 'react-bootstrap';

const Counter = () => {
  const count = useSelector(state => state.counter.value);
  const status = useSelector(state => state.counter.status);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(5);

  const handleAddAmount = () => {
    dispatch(addAmount(Number(amount)));
  };

  const handleAsyncAdd = () => {
    dispatch(asyncAdd(Number(amount)));
  };

  return (
    <Card className="mx-auto mt-5 p-4 shadow-sm text-center" style={{ maxWidth: '400px' }}>
      <Card.Body>
        <Card.Title style={{ fontSize: '1.5rem', fontWeight: '600' }}>
          Redux Counter App 🚀
        </Card.Title>
        <h2 className="my-3">{count}</h2>
        <div className="d-flex justify-content-center gap-2 mb-3">
          <Button variant="primary" onClick={() => dispatch(increment())}>+1</Button>
          <Button variant="danger" onClick={() => dispatch(decrement())}>-1</Button>
        </div>
        <div className="d-flex justify-content-center gap-2 mb-3">
          <Form.Control
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            style={{ width: '80px' }}
          />
          <Button variant="success" onClick={handleAddAmount}>Add Amount</Button>
          <Button variant="success" onClick={handleAsyncAdd}>Async Add</Button>
        </div>
        <div><strong>Status:</strong> {status}</div>
        <Button variant="secondary" className="mt-3" onClick={() => dispatch(reset())}>Reset</Button>
      </Card.Body>
    </Card>
  );
};

export default Counter;

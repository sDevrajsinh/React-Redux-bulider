import { combineReducers } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';
import todosReducer from '../features/todos/todosSlice';

export default combineReducers({
  counter: counterReducer,
  todos: todosReducer,
});

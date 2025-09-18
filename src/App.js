import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import AppNavbar from './components/Navbar';
import CounterPage from './pages/CounterPage';
import TodoPage from './pages/TodoPage';
import BuilderPage from './pages/BuilderPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.scss';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppNavbar />
        <Routes>
          <Route path="/" element={<CounterPage />} />
          <Route path="/todos" element={<TodoPage />} />
          <Route path="/builder" element={<BuilderPage />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;

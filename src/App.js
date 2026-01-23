import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Today from './pages/Today';
import Upcoming from './components/Upcoming';
import Completed from './pages/Completed';
import Settings from './pages/Settings';


import './App.css';

function App() {
  return (
    <Router>
     
      
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/today" element={<Today />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/completed" element={<Completed />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>

     
    </Router>
  );
}

export default App;
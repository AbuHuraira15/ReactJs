import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import React from "react";
import Home from "./components/Home/Home"
import Login from './components/Home/login';
import Signup from './components/Home/signup';
import Dashboard from './components/Users/dashboard';
import ProfilePage from './components/Users/profile';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/user" element={<Dashboard />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
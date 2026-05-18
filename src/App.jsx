import React from 'react';
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom'
import Home from './Pages/Home';
import Services from './Pages/Services';
import Contact from './Pages/Contact';
import About from './Pages/About';
import './App.css';
import Navbar from './Components/Navbar';
function App() {
  return(
     <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/about" element={<About/>}/>

      </Routes>
     </Router>
  );
}
export default App

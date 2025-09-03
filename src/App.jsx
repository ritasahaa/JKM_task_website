import './App.css'
import { Routes, Route } from 'react-router-dom'; 
import Navbar from './pages/Navbar'
import Contact from './pages/Contact';
import About from './pages/About';
import Services from './pages/Services';
import Body from './pages/Body';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
// import Footer from './pages/Footer';

function App() {

  return (
    <>
    <Navbar/>

    {/* Routes------ */}
    <Routes>
      <Route path="/" element={<Body/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/services" element={<Services/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<SignUp/>} />
    </Routes>
    
  </>
          
  )
}

export default App

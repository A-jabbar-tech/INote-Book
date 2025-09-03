import { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './Components/Home/Home'
import About from './Components/About/About'
import NotesState from './Context/notes/NotesState';
import  Alert  from '../src/Components/Alert/Alert';
import Login from './Components/Login/Login';
import Signup from './Components/Signup/Signup';

function App() {

  const [alert, setAlert] = useState(null);

  const showAlert = (message, type)=>{
      setAlert({
        msg: message,
        type: type
      })
      setTimeout(() => {
          setAlert(null);
      }, 2000);
  }

  return (
    
    <>
  
    <NotesState showAlert={showAlert} >  
      <Router>
          <Navbar />
          <Alert alert={alert}/>
          <div className='container'>
            <Routes>
              <Route  path="/" element={<Home showAlert={showAlert} />} />
              <Route  path="/about" element={<About />} />
               <Route  path="/login" element={<Login showAlert={showAlert}/>} />
                <Route  path="/signup" element={<Signup showAlert={showAlert} />} />
            </Routes>
          </div>
      </Router>
    </NotesState>

    </>
  )
}

export default App

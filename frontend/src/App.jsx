import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import axios from 'axios';
// import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { NotFound } from './pages/NotFound';

axios.defaults.withCredentials = true

function App() {
  const [error, setError] = useState(null)
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async ()=> {
      try{
        const res = await axios.get("http://localhost:5001/api/auth/me")
        setUser(res.data)
      } catch(err){
           setError(err.response.data.message)
      }finally{
        setLoading(false)
      }
    } 

    fetchUser()
  }, [])

  if(loading){
    return <div>Loading...</div>
  }

  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home user={user} setUser={setUser} userError={error}/>} />
        <Route path='/login' element={<Login setUser={setUser}/>}>Home</Route>
        <Route path='/register' element={<Register setUser={setUser}/>}>Home</Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App

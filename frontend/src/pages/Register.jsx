import axios from 'axios'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Register({setUser}) {
    const [form,setform] = useState({
        name: "",
        email:"",
        password:""
    })
    const [error,setError] = useState("")
    const navigate = useNavigate()

    const handleSubmit = async(e) => {
   
        e.preventDefault()
        try{
            const res = await axios.post("http://localhost:5001/api/auth/register", form)
            setUser(res.data.user)
            navigate("/")
        } catch (err) {
            setError(err.response.data.message)
        }
    }

  return (
        <div className='flex w-full h-screen justify-center items-center'>
            <div className="flex flex-col p-5 gap-5">
                <input type='text' placeholder='Name' value={form.name} onChange={(e) => setform({...form, name:e.target.value})} className='border rounded-md w-fit p-2'   />
                <input type='email' placeholder='Email' value={form.email} onChange={(e) => setform({...form, email:e.target.value})} className='border rounded-md w-fit p-2'   />
                <input type='password' placeholder='Password' value={form.password} onChange={(e) => setform({...form, password:e.target.value})} className='border rounded-md w-fit p-2'   />
                <button className='p-2 rounded-lg w-fit border bg-amber-800 text-white' onClick={handleSubmit}>Register</button>
                {
                    error && <p className='text-red-800'>{error}</p>
                }
                <p>Register your account?</p>
                <Link to="/login">
                    <button className='p-2 rounded-lg w-fit border bg-amber-950 text-white' >Login</button>
                </Link>
            </div>
        </div>
  )
}

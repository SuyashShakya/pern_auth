import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home({user, setUser, userError}) {
    const [error, setError] = useState(null) 
    const navigate = useNavigate()

    const handleLogout = async () => {
        try{
             await axios.post("http://localhost:5001/api/auth/logout")
            setUser("")
            navigate("/login")
        } catch (err) {
              setError(err.response.data.message)
        }
    }
    return (
        <div className='w-full h-screen flex justify-center items-center'>
            <div className='flex items-center flex-col gap-4 '>
                <div className='p-4 gap-4 flex-col border rounded-xl '>
                    <p className='text-3xl font-bold'>The Loged in user is:</p>
                    <p className='text-xl'>User: {user?.name}</p>
                    <p className='text-xl'>Email: {user?.email}</p>
                </div>
                  {userError && <p className='text-red-800'>{userError}</p>}
                <button className='p-2 text-2xl border rounded-lg bg-amber-700 text-white' onClick={handleLogout}>Logout</button>
                {
                    error && <p className='text-red-800'>{error}</p>
                }
        </div>
        </div>
  )
}

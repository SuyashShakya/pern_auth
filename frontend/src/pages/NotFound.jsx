import { Link } from "react-router-dom"

export const NotFound = () => {
    return (
        <div className="flex w-full h-screen justify-center items-center">
            <div className="p-4 border rounded-xl flex flex-col gap-4">
                <p className="text-3xl font-bold">Page not found</p>
                <div>
                    <Link to="/register">
                        <button className='p-2 rounded-lg w-fit border bg-amber-950 text-white' >Register</button>
                    </Link>
                    <Link to="/login">
                        <button className='p-2 rounded-lg w-fit border bg-amber-800 text-white' >Login</button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
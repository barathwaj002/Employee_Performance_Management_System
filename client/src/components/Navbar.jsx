import { useNavigate } from "react-router-dom"

function Navbar({ title }) {

    const navigate = useNavigate()

    const logout = () => {
        navigate("/")
    }

    return (

        <div className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center shadow-lg">

            <h1 className="text-2xl font-bold">
                {title}
            </h1>

            <button
            onClick={logout}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold">
                Logout
            </button>

        </div>
    )
}

export default Navbar
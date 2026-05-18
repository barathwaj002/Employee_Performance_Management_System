import { useState } from "react"
import { useNavigate } from "react-router-dom"

import {
    User,
    Lock,
    Briefcase
} from "lucide-react"

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [role, setRole] = useState("employee")

    const handleLogin = () => {

        if(
            role === "employee"
            && email === "employee@gmail.com"
            && password === "1234"
        ){
            navigate("/employee")
        }

        else if(
            role === "manager"
            && email === "manager@gmail.com"
            && password === "1234"
        ){
            navigate("/manager")
        }

        else if(
            role === "admin"
            && email === "admin@gmail.com"
            && password === "1234"
        ){
            navigate("/admin")
        }

        else{
            alert("Invalid Credentials")
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 px-4">

            <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl p-12">

                <div className="text-center mb-10">

                    <h1 className="text-5xl font-bold text-blue-700 mb-3">
                        AtomQuest Portal
                    </h1>

                    <p className="text-gray-500 text-lg">
                        Employee Performance Management System
                    </p>

                </div>

                <div className="space-y-6">

                    <div>

                        <label className="text-lg font-semibold text-gray-700 block mb-2">
                            Email Address
                        </label>

                        <div className="flex items-center border-2 border-gray-200 rounded-2xl px-5 py-4 bg-gray-50">

                            <User className="text-blue-600 mr-4" size={28} />

                            <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-transparent outline-none text-lg"
                            />

                        </div>

                    </div>

                    <div>

                        <label className="text-lg font-semibold text-gray-700 block mb-2">
                            Password
                        </label>

                        <div className="flex items-center border-2 border-gray-200 rounded-2xl px-5 py-4 bg-gray-50">

                            <Lock className="text-blue-600 mr-4" size={28} />

                            <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-transparent outline-none text-lg"
                            />

                        </div>

                    </div>

                    <div>

                        <label className="text-lg font-semibold text-gray-700 block mb-2">
                            Select Role
                        </label>

                        <div className="flex items-center border-2 border-gray-200 rounded-2xl px-5 py-4 bg-gray-50">

                            <Briefcase className="text-blue-600 mr-4" size={28} />

                            <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full bg-transparent outline-none text-lg"
                            >

                                <option value="employee">
                                    Employee
                                </option>

                                <option value="manager">
                                    Manager
                                </option>

                                <option value="admin">
                                    Admin
                                </option>

                            </select>

                        </div>

                    </div>

                    <button
                    onClick={handleLogin}
                    className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white text-xl font-semibold py-4 rounded-2xl shadow-lg mt-4"
                    >
                        Login
                    </button>

                </div>

                <div className="mt-10 bg-blue-50 rounded-2xl p-6 border border-blue-100">

                    <h2 className="text-xl font-bold text-blue-700 mb-4">
                        Demo Credentials
                    </h2>

                    <div className="space-y-3 text-gray-700 text-base">

                        <p>
                            <span className="font-semibold">
                                Employee:
                            </span>

                            {" "}employee@gmail.com / 1234
                        </p>

                        <p>
                            <span className="font-semibold">
                                Manager:
                            </span>

                            {" "}manager@gmail.com / 1234
                        </p>

                        <p>
                            <span className="font-semibold">
                                Admin:
                            </span>

                            {" "}admin@gmail.com / 1234
                        </p>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Login
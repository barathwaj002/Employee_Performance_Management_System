// AdminDashboard.jsx

import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import { CSVLink } from "react-csv"

import {
    ShieldCheck,
    CheckCircle,
    Activity
} from "lucide-react"

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts"

function AdminDashboard() {

    const [goals, setGoals] = useState([])

    useEffect(() => {

        const storedGoals =
        JSON.parse(localStorage.getItem("employeeGoals"))

        if(storedGoals){
            setGoals(storedGoals)
        }

    }, [])

    const unlockGoals = () => {

        localStorage.setItem(
            "submitted",
            JSON.stringify(false)
        )

        alert("Goals unlocked successfully")
    }

    const completedGoals =
    goals.filter(goal => goal.status === "Completed").length

    const chartData = [
        {
            name: "Completed",
            value: completedGoals
        },
        {
            name: "Pending",
            value: goals.length - completedGoals
        }
    ]

    const COLORS = ["#22c55e", "#ef4444"]

    const csvData = goals.map((goal) => ({
        Goal: goal.title,
        Target: goal.target,
        Weightage: goal.weightage,
        Achievement: goal.achievement,
        EmployeeStatus: goal.status,
        ManagerApproval: goal.managerStatus,
        ManagerComment: goal.managerComment
    }))

    return (

        <div className="min-h-screen bg-gray-100">

            <Navbar title="Admin Dashboard" />

            <div className="p-10">

                <div className="grid grid-cols-3 gap-6 mb-10">

                    <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4">

                        <ShieldCheck className="text-blue-600" size={40} />

                        <div>

                            <h2 className="text-xl font-semibold">
                                Total Goals
                            </h2>

                            <p className="text-4xl font-bold mt-2">
                                {goals.length}
                            </p>

                        </div>

                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4">

                        <CheckCircle className="text-green-600" size={40} />

                        <div>

                            <h2 className="text-xl font-semibold">
                                Completed Goals
                            </h2>

                            <p className="text-4xl font-bold mt-2 text-green-600">
                                {completedGoals}
                            </p>

                        </div>

                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4">

                        <Activity className="text-red-500" size={40} />

                        <div>

                            <h2 className="text-xl font-semibold">
                                Portal Status
                            </h2>

                            <p className="text-2xl font-bold mt-2 text-blue-600">
                                Active
                            </p>

                        </div>

                    </div>

                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg mb-10">

                    <h2 className="text-2xl font-bold mb-6">
                        Organization Performance Analytics
                    </h2>

                    <ResponsiveContainer width="100%" height={300}>

                        <PieChart>

                            <Pie
                            data={chartData}
                            dataKey="value"
                            outerRadius={100}
                            label
                            >

                                {chartData.map((entry, index) => (

                                    <Cell
                                    key={index}
                                    fill={COLORS[index % COLORS.length]}
                                    />

                                ))}

                            </Pie>

                            <Tooltip />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg">

                    <div className="flex justify-between items-center mb-4">

                        <h2 className="text-2xl font-semibold">
                            Employee Goal Overview
                        </h2>

                        <CSVLink
                        data={csvData}
                        filename={"achievement-report.csv"}
                        className="bg-green-500 text-white px-6 py-3 rounded-lg"
                        >
                            Download Report
                        </CSVLink>

                    </div>

                    <table className="w-full border">

                        <thead className="bg-gray-200">

                            <tr>

                                <th className="p-3 border">
                                    Goal
                                </th>

                                <th className="p-3 border">
                                    Target
                                </th>

                                <th className="p-3 border">
                                    Weightage
                                </th>

                                <th className="p-3 border">
                                    Achievement
                                </th>

                                <th className="p-3 border">
                                    Employee Status
                                </th>

                                <th className="p-3 border">
                                    Manager Approval
                                </th>

                                <th className="p-3 border">
                                    Manager Comment
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {goals.map((goal, index) => (

                                <tr key={index}>

                                    <td className="p-3 border">
                                        {goal.title}
                                    </td>

                                    <td className="p-3 border">
                                        {goal.target}
                                    </td>

                                    <td className="p-3 border">
                                        {goal.weightage}%
                                    </td>

                                    <td className="p-3 border">
                                        {goal.achievement}
                                    </td>

                                    <td className="p-3 border">
                                        {goal.status}
                                    </td>

                                    <td className="p-3 border font-semibold">
                                        {goal.managerStatus}
                                    </td>

                                    <td className="p-3 border">
                                        {goal.managerComment}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    <button
                    onClick={unlockGoals}
                    className="bg-red-500 text-white px-6 py-3 rounded-lg mt-6"
                    >
                        Unlock Goals
                    </button>

                </div>

            </div>

        </div>
    )
}

export default AdminDashboard
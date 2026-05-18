// ManagerDashboard.jsx

import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"

import {
    Users,
    CheckCircle,
    Clock3
} from "lucide-react"

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts"

function ManagerDashboard() {

    const [goals, setGoals] = useState([])
    const [comments, setComments] = useState({})

    useEffect(() => {

        const storedGoals =
        JSON.parse(localStorage.getItem("employeeGoals"))

        if(storedGoals){
            setGoals(storedGoals)
        }

    }, [])

    const approveGoal = (index) => {

        const updatedGoals = [...goals]

        updatedGoals[index].managerStatus = "Approved"

        setGoals(updatedGoals)

        localStorage.setItem(
            "employeeGoals",
            JSON.stringify(updatedGoals)
        )

        alert("Goal Approved")
    }

    const rejectGoal = (index) => {

        const updatedGoals = [...goals]

        updatedGoals[index].managerStatus = "Rejected"

        setGoals(updatedGoals)

        localStorage.setItem(
            "employeeGoals",
            JSON.stringify(updatedGoals)
        )

        alert("Goal Rejected")
    }

    const handleComment = (index, value) => {

        const updatedGoals = [...goals]

        updatedGoals[index].managerComment = value

        setGoals(updatedGoals)

        localStorage.setItem(
            "employeeGoals",
            JSON.stringify(updatedGoals)
        )

        setComments({
            ...comments,
            [index]: value
        })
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

    return (

        <div className="min-h-screen bg-gray-100">

            <Navbar title="Manager Dashboard" />

            <div className="p-10">

                <div className="grid grid-cols-3 gap-6 mb-10">

                    <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4">

                        <Users className="text-blue-600" size={40} />

                        <div>

                            <h2 className="text-xl font-semibold">
                                Team Goals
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

                        <Clock3 className="text-red-500" size={40} />

                        <div>

                            <h2 className="text-xl font-semibold">
                                Pending Reviews
                            </h2>

                            <p className="text-2xl font-bold mt-2 text-blue-600">

                                {
                                    goals.filter(
                                        goal =>
                                        goal.managerStatus === "Pending"
                                    ).length
                                }

                            </p>

                        </div>

                    </div>

                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg mb-10">

                    <h2 className="text-2xl font-bold mb-6">
                        Team Performance Analytics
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

                    <h2 className="text-2xl font-semibold mb-4">
                        Employee Goals Review
                    </h2>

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

                                <th className="p-3 border">
                                    Actions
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

                                        <input
                                        type="text"
                                        placeholder="Add Comment"
                                        value={goal.managerComment || ""}
                                        onChange={(e) =>
                                            handleComment(
                                                index,
                                                e.target.value
                                            )
                                        }
                                        className="border p-2 rounded w-full"
                                        />

                                    </td>

                                    <td className="p-3 border">

                                        <div className="flex gap-2">

                                            <button
                                            onClick={() =>
                                                approveGoal(index)
                                            }
                                            className="bg-green-500 text-white px-4 py-2 rounded-lg"
                                            >
                                                Approve
                                            </button>

                                            <button
                                            onClick={() =>
                                                rejectGoal(index)
                                            }
                                            className="bg-red-500 text-white px-4 py-2 rounded-lg"
                                            >
                                                Reject
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    )
}

export default ManagerDashboard
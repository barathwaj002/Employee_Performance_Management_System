// EmployeeDashboard.jsx

import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"

import {
    Target,
    CheckCircle,
    ClipboardList,
    Trash2
} from "lucide-react"

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts"

function EmployeeDashboard() {

    const [title, setTitle] = useState("")
    const [target, setTarget] = useState("")
    const [weightage, setWeightage] = useState("")

    const [goals, setGoals] = useState([])

    useEffect(() => {

        const storedGoals =
        JSON.parse(localStorage.getItem("employeeGoals"))

        if(storedGoals){
            setGoals(storedGoals)
        }

    }, [])

    const addGoal = () => {

        if(title.trim() === ""){
            alert("Enter Goal Title")
            return
        }

        if(target.trim() === ""){
            alert("Enter Goal Target")
            return
        }

        if(weightage.trim() === ""){
            alert("Enter Goal Weightage")
            return
        }

        if(goals.length >= 8){
            alert("Maximum 8 goals allowed")
            return
        }

        if(Number(weightage) < 10){
            alert("Minimum weightage is 10%")
            return
        }

        const totalWeightage =
        goals.reduce(
            (sum, goal) =>
            sum + Number(goal.weightage),
            0
        ) + Number(weightage)

        if(totalWeightage > 100){
            alert("Total weightage cannot exceed 100%")
            return
        }

        const newGoal = {
            title,
            target,
            weightage,
            achievement: "",
            status: "Not Started",
            managerStatus: "Pending",
            managerComment: ""
        }

        const updatedGoals = [...goals, newGoal]

        setGoals(updatedGoals)

        localStorage.setItem(
            "employeeGoals",
            JSON.stringify(updatedGoals)
        )

        setTitle("")
        setTarget("")
        setWeightage("")
    }

    const updateAchievement = (index, field, value) => {

        const updatedGoals = [...goals]

        updatedGoals[index][field] = value

        setGoals(updatedGoals)

        localStorage.setItem(
            "employeeGoals",
            JSON.stringify(updatedGoals)
        )
    }

    const deleteGoal = (index) => {

        const updatedGoals =
        goals.filter((goal, i) => i !== index)

        setGoals(updatedGoals)

        localStorage.setItem(
            "employeeGoals",
            JSON.stringify(updatedGoals)
        )
    }

    const completedGoals =
    goals.filter(
        goal => goal.status === "Completed"
    ).length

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

        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100">

            <Navbar title="Employee Dashboard" />

            <div className="p-10">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

                    <div className="bg-white p-8 rounded-3xl shadow-xl flex items-center gap-5">

                        <ClipboardList
                        className="text-blue-600"
                        size={50}
                        />

                        <div>

                            <h2 className="text-xl font-semibold text-gray-700">
                                Total Goals
                            </h2>

                            <p className="text-5xl font-bold mt-2 text-blue-700">
                                {goals.length}
                            </p>

                        </div>

                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-xl flex items-center gap-5">

                        <CheckCircle
                        className="text-green-600"
                        size={50}
                        />

                        <div>

                            <h2 className="text-xl font-semibold text-gray-700">
                                Completed Goals
                            </h2>

                            <p className="text-5xl font-bold mt-2 text-green-600">
                                {completedGoals}
                            </p>

                        </div>

                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-xl flex items-center gap-5">

                        <Target
                        className="text-red-500"
                        size={50}
                        />

                        <div>

                            <h2 className="text-xl font-semibold text-gray-700">
                                Pending Goals
                            </h2>

                            <p className="text-5xl font-bold mt-2 text-red-500">
                                {goals.length - completedGoals}
                            </p>

                        </div>

                    </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

                    <div className="bg-white p-8 rounded-3xl shadow-xl">

                        <h2 className="text-3xl font-bold mb-6 text-gray-800">
                            Goal Progress Overview
                        </h2>

                        <ResponsiveContainer width="100%" height={320}>

                            <PieChart>

                                <Pie
                                data={chartData}
                                dataKey="value"
                                outerRadius={110}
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

                    <div className="bg-white p-8 rounded-3xl shadow-xl">

                        <h2 className="text-3xl font-bold mb-6 text-gray-800">
                            Create Goal
                        </h2>

                        <div className="flex flex-col gap-5">

                            <input
                            type="text"
                            placeholder="Enter Goal Name"
                            value={title}
                            onChange={(e) =>
                                setTitle(e.target.value)
                            }
                            className="border-2 border-gray-300 focus:border-blue-500 outline-none p-4 rounded-xl text-lg"
                            />

                            <input
                            type="text"
                            placeholder="Enter Goal Target"
                            value={target}
                            onChange={(e) =>
                                setTarget(e.target.value)
                            }
                            className="border-2 border-gray-300 focus:border-blue-500 outline-none p-4 rounded-xl text-lg"
                            />

                            <input
                            type="number"
                            placeholder="Enter Weightage %"
                            value={weightage}
                            onChange={(e) =>
                                setWeightage(e.target.value)
                            }
                            className="border-2 border-gray-300 focus:border-blue-500 outline-none p-4 rounded-xl text-lg"
                            />

                            <button
                            onClick={addGoal}
                            className="bg-blue-600 hover:bg-blue-700 transition-all text-white p-4 rounded-xl text-lg font-semibold shadow-md"
                            >
                                Add Goal
                            </button>

                        </div>

                    </div>

                </div>

                <div className="bg-white p-8 rounded-3xl shadow-xl">

                    <h2 className="text-3xl font-bold mb-6 text-gray-800">
                        Goal List
                    </h2>

                    <div className="overflow-x-auto">

                        <table className="w-full border">

                            <thead className="bg-gray-200">

                                <tr>

                                    <th className="p-4 border">
                                        Goal
                                    </th>

                                    <th className="p-4 border">
                                        Target
                                    </th>

                                    <th className="p-4 border">
                                        Weightage
                                    </th>

                                    <th className="p-4 border">
                                        Achievement
                                    </th>

                                    <th className="p-4 border">
                                        Status
                                    </th>

                                    <th className="p-4 border">
                                        Manager Approval
                                    </th>

                                    <th className="p-4 border">
                                        Manager Comment
                                    </th>

                                    <th className="p-4 border">
                                        Delete
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {goals.map((goal, index) => (

                                    <tr key={index}>

                                        <td className="p-4 border">
                                            {goal.title}
                                        </td>

                                        <td className="p-4 border">
                                            {goal.target}
                                        </td>

                                        <td className="p-4 border">
                                            {goal.weightage}%
                                        </td>

                                        <td className="p-4 border">

                                            <input
                                            type="text"
                                            value={goal.achievement}
                                            onChange={(e) =>
                                                updateAchievement(
                                                    index,
                                                    "achievement",
                                                    e.target.value
                                                )
                                            }
                                            className="border p-3 rounded-lg w-full"
                                            />

                                        </td>

                                        <td className="p-4 border">

                                            <select
                                            value={goal.status}
                                            onChange={(e) =>
                                                updateAchievement(
                                                    index,
                                                    "status",
                                                    e.target.value
                                                )
                                            }
                                            className="border p-3 rounded-lg w-full"
                                            >

                                                <option>
                                                    Not Started
                                                </option>

                                                <option>
                                                    On Track
                                                </option>

                                                <option>
                                                    Completed
                                                </option>

                                            </select>

                                        </td>

                                        <td className="p-4 border font-semibold">
                                            {goal.managerStatus}
                                        </td>

                                        <td className="p-4 border">
                                            {goal.managerComment}
                                        </td>

                                        <td className="p-4 border text-center">

                                            <button
                                            onClick={() =>
                                                deleteGoal(index)
                                            }
                                            className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-xl"
                                            >

                                                <Trash2 size={20} />

                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default EmployeeDashboard
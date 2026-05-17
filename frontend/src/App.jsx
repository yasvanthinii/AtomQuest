import { useState, useEffect } from "react";
import axios from "axios";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from "recharts";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  const [page, setPage] = useState("dashboard");
    // Authentication
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [isSignup, setIsSignup] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Goal States
  const [goalTitle, setGoalTitle] = useState("");
  const [target, setTarget] = useState("");
  const [weightage, setWeightage] = useState("");
  const [uom, setUom] = useState("Numeric");

  // Search
  const [searchTerm, setSearchTerm] = useState("");

  // Edit States
  const [editingIndex, setEditingIndex] = useState(null);

  const [editGoalTitle, setEditGoalTitle] = useState("");
  const [editTarget, setEditTarget] = useState("");
  const [editWeightage, setEditWeightage] = useState("");

  // Goals Local Storage
  const [goals, setGoals] = useState(() => {

    const savedGoals =
      localStorage.getItem("goals");

    return savedGoals
      ? JSON.parse(savedGoals)
      : [];

  });

  // Check-ins Local Storage
  const [checkins, setCheckins] = useState(() => {

    const savedCheckins =
      localStorage.getItem("checkins");

    return savedCheckins
      ? JSON.parse(savedCheckins)
      : [];

  });

  // Check-in States
  const [employeeName, setEmployeeName] = useState("");
  const [department, setDepartment] = useState("");
  const [checkinDate, setCheckinDate] = useState("");
  const [checkinStatus, setCheckinStatus] = useState("On Track");
  const [progressUpdate, setProgressUpdate] = useState("");

  const [backendMessage, setBackendMessage] = useState("");

  // Analytics
  const completedGoals =
    goals.filter(goal => goal.status === "Completed").length;

  const pendingGoals = goals.length - completedGoals;

  const progressValue =
    goals.length > 0
      ? Math.round((completedGoals / goals.length) * 100)
      : 0;

  // Search Filter
  const filteredGoals = goals.filter((goal) =>
    goal.title.toLowerCase().includes(
      searchTerm.toLowerCase()
    )
  );

  // Chart Data
  const pieData = [
    { name: "Completed", value: completedGoals },
    { name: "Pending", value: pendingGoals }
  ];

  const barData = [
    {
      name: "Goal Progress",
      progress: progressValue
    }
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  // Backend API
  useEffect(() => {

    axios.get("http://127.0.0.1:5000/")
      .then((response) => {
        setBackendMessage(response.data.message);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  // Save Goals
  useEffect(() => {

    localStorage.setItem(
      "goals",
      JSON.stringify(goals)
    );

  }, [goals]);

  // Save Check-ins
  useEffect(() => {

    localStorage.setItem(
      "checkins",
      JSON.stringify(checkins)
    );

  }, [checkins]);

    // Login / Signup
  const handleAuth = () => {

    if (!email || !password) {
      toast.error("Fill all fields");
      return;
    }

    const savedUser = JSON.parse(
      localStorage.getItem("authUser")
    );

    if (isSignup) {

      localStorage.setItem(
        "authUser",
        JSON.stringify({ email, password })
      );

      toast.success("Signup Successful!");

      setIsSignup(false);

    } else {

      if (
        savedUser &&
        savedUser.email === email &&
        savedUser.password === password
      ) {

        localStorage.setItem(
          "user",
          JSON.stringify(savedUser)
        );

        setUser(savedUser);

        toast.success("Login Successful!");

      } else {

        toast.error("Invalid Credentials");

      }
    }
  };

  // Logout
  const logout = () => {

    localStorage.removeItem("user");

    setUser(null);

    toast.success("Logged Out");

  };

  // Add Goal
  const addGoal = () => {

    if (!goalTitle || !target || !weightage) {
      toast.error("Please fill all fields");
      return;
    }

    const newGoal = {
      title: goalTitle,
      target: target,
      weightage: weightage,
      uom: uom,
      status: "Pending"
    };

    setGoals([...goals, newGoal]);

    toast.success("Goal Added Successfully");

    setGoalTitle("");
    setTarget("");
    setWeightage("");
    setUom("Numeric");

  };

  // Complete Goal
  const completeGoal = (index) => {

    const updatedGoals = [...goals];

    updatedGoals[index].status = "Completed";

    setGoals(updatedGoals);

    toast.success("Goal Completed");

  };

  // Delete Goal
  const deleteGoal = (index) => {

    const updatedGoals =
      goals.filter((goal, i) => i !== index);

    setGoals(updatedGoals);

    toast.success("Goal Deleted");

  };

  // Start Edit
  const startEdit = (goal, index) => {

    setEditingIndex(index);

    setEditGoalTitle(goal.title);
    setEditTarget(goal.target);
    setEditWeightage(goal.weightage);

  };

  // Save Edit
  const saveEdit = (index) => {

    const updatedGoals = [...goals];

    updatedGoals[index] = {
      ...updatedGoals[index],
      title: editGoalTitle,
      target: editTarget,
      weightage: editWeightage
    };

    setGoals(updatedGoals);

    setEditingIndex(null);

    toast.success("Goal Updated");

  };

  // Submit Check-in
  const submitCheckin = () => {

    if (
      !employeeName ||
      !department ||
      !checkinDate ||
      !progressUpdate
    ) {
      toast.error("Please fill all fields");
      return;
    }

    const newCheckin = {
      employeeName,
      department,
      checkinDate,
      checkinStatus,
      progressUpdate
    };

    setCheckins([newCheckin, ...checkins]);

    toast.success("Check-in Submitted");

    setEmployeeName("");
    setDepartment("");
    setCheckinDate("");
    setCheckinStatus("On Track");
    setProgressUpdate("");

  };

    // Login Screen
  if (!user) {

    return (

      <div className="flex justify-center items-center min-h-screen bg-gray-100">

        <div className="bg-white p-10 rounded-3xl shadow-2xl w-[400px]">

          <h1 className="text-4xl font-bold text-center mb-6 text-blue-800">
            AtomQuest
          </h1>

          <h2 className="text-2xl font-semibold text-center mb-8">
            {isSignup ? "Signup" : "Login"}
          </h2>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full p-4 border rounded-xl mb-5 outline-none"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full p-4 border rounded-xl mb-5 outline-none"
          />

          <button
            onClick={handleAuth}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl text-lg"
          >
            {isSignup ? "Signup" : "Login"}
          </button>

          <p
            onClick={() =>
              setIsSignup(!isSignup)
            }
            className="text-center mt-6 text-blue-700 cursor-pointer"
          >
            {isSignup
              ? "Already have account? Login"
              : "Don't have account? Signup"}
          </p>

        </div>

        <ToastContainer position="top-right" />

      </div>

    );
  }

  return (

    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-blue-900 text-white p-6">

        <h1 className="text-3xl font-bold mb-10">
          AtomQuest
        </h1>

        <ul className="space-y-6 text-lg">

          <li
            onClick={() => setPage("dashboard")}
            className="hover:text-blue-300 cursor-pointer"
          >
            Dashboard
          </li>

          <li
            onClick={() => setPage("goals")}
            className="hover:text-blue-300 cursor-pointer"
          >
            Goals
          </li>

          <li
            onClick={() => setPage("checkins")}
            className="hover:text-blue-300 cursor-pointer"
          >
            Check-ins
          </li>

          <li
            onClick={() => setPage("reports")}
            className="hover:text-blue-300 cursor-pointer"
          >
            Reports
          </li>

          <li
            onClick={logout}
            className="hover:text-red-300 cursor-pointer"
          >
            Logout
          </li>

        </ul>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">

        {/* Dashboard */}
        {page === "dashboard" && (

          <div>

            <h1 className="text-4xl font-bold mb-4">
              Employee Dashboard
            </h1>

            <p className="text-green-600 font-semibold mb-8">
              {backendMessage}
            </p>

            <div className="grid grid-cols-3 gap-6 mb-10">

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-gray-500 text-lg">
                  Total Goals
                </h2>

                <p className="text-4xl font-bold text-blue-700 mt-4">
                  {goals.length}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-gray-500 text-lg">
                  Completed Goals
                </h2>

                <p className="text-4xl font-bold text-green-600 mt-4">
                  {completedGoals}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-gray-500 text-lg">
                  Pending Goals
                </h2>

                <p className="text-4xl font-bold text-red-500 mt-4">
                  {pendingGoals}
                </p>
              </div>

            </div>

          </div>

        )}

        {/* Goals */}
        {page === "goals" && (

          <div>

            <h1 className="text-4xl font-bold mb-8">
              Goal Management
            </h1>

            {/* Add Goal */}
            <div className="bg-white p-8 rounded-2xl shadow-lg mb-10">

              <h2 className="text-2xl font-bold mb-6">
                Add Goal
              </h2>

              <div className="grid grid-cols-2 gap-6">

                <input
                  type="text"
                  placeholder="Goal Title"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  className="p-3 border rounded-xl outline-none"
                />

                <input
                  type="number"
                  placeholder="Target"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="p-3 border rounded-xl outline-none"
                />

                <input
                  type="number"
                  placeholder="Weightage %"
                  value={weightage}
                  onChange={(e) => setWeightage(e.target.value)}
                  className="p-3 border rounded-xl outline-none"
                />

                <select
                  value={uom}
                  onChange={(e) => setUom(e.target.value)}
                  className="p-3 border rounded-xl outline-none"
                >
                  <option>Numeric</option>
                  <option>Percentage</option>
                  <option>Timeline</option>
                  <option>Zero Based</option>
                </select>

              </div>

              <button
                onClick={addGoal}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
              >
                Add Goal
              </button>

            </div>

            {/* Goal Table */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">

              <h2 className="text-2xl font-bold mb-6">
                Goal List
              </h2>

              <input
                type="text"
                placeholder="Search Goals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full mb-6 p-3 border rounded-xl outline-none"
              />

              <table className="w-full">

                <thead>

                  <tr className="border-b text-left">

                    <th className="pb-4">Goal</th>
                    <th className="pb-4">Target</th>
                    <th className="pb-4">Weightage</th>
                    <th className="pb-4">UoM</th>
                    <th className="pb-4">Status</th>
                    <th className="pb-4">Action</th>

                  </tr>

                </thead>

                <tbody>

                  {filteredGoals.map((goal, index) => (

                    <tr key={index} className="border-b">

                      <td className="py-4">

                        {editingIndex === index ? (

                          <input
                            value={editGoalTitle}
                            onChange={(e) =>
                              setEditGoalTitle(e.target.value)
                            }
                            className="border p-2 rounded"
                          />

                        ) : (
                          goal.title
                        )}

                      </td>

                      <td>

                        {editingIndex === index ? (

                          <input
                            value={editTarget}
                            onChange={(e) =>
                              setEditTarget(e.target.value)
                            }
                            className="border p-2 rounded w-24"
                          />

                        ) : (
                          goal.target
                        )}

                      </td>

                      <td>

                        {editingIndex === index ? (

                          <input
                            value={editWeightage}
                            onChange={(e) =>
                              setEditWeightage(e.target.value)
                            }
                            className="border p-2 rounded w-24"
                          />

                        ) : (
                          `${goal.weightage}%`
                        )}

                      </td>

                      <td>{goal.uom}</td>

                      <td>

                        <span
                          className={
                            goal.status === "Completed"
                              ? "bg-green-100 text-green-700 px-3 py-1 rounded-full"
                              : "bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full"
                          }
                        >
                          {goal.status}
                        </span>

                      </td>

                      <td className="space-x-2">

                        {goal.status !== "Completed" && (

                          <button
                            onClick={() => completeGoal(index)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg"
                          >
                            Complete
                          </button>

                        )}

                        <button
                          onClick={() => startEdit(goal, index)}
                          className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
                        >
                          Edit
                        </button>

                        {editingIndex === index && (

                          <button
                            onClick={() => saveEdit(index)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                          >
                            Save
                          </button>

                        )}

                        <button
                          onClick={() => deleteGoal(index)}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        )}

        {/* Check-ins */}
        {page === "checkins" && (

          <div>

            <h1 className="text-4xl font-bold mb-8">
              Check-ins
            </h1>

            <div className="bg-white p-8 rounded-2xl shadow-lg mb-10">

              <h2 className="text-2xl font-bold mb-6">
                Submit Weekly Update
              </h2>

              <div className="grid grid-cols-2 gap-6">

                <input
                  type="text"
                  placeholder="Employee Name"
                  value={employeeName}
                  onChange={(e) =>
                    setEmployeeName(e.target.value)
                  }
                  className="p-3 border rounded-xl outline-none"
                />

                <input
                  type="text"
                  placeholder="Department"
                  value={department}
                  onChange={(e) =>
                    setDepartment(e.target.value)
                  }
                  className="p-3 border rounded-xl outline-none"
                />

                <input
                  type="date"
                  value={checkinDate}
                  onChange={(e) =>
                    setCheckinDate(e.target.value)
                  }
                  className="p-3 border rounded-xl outline-none"
                />

                <select
                  value={checkinStatus}
                  onChange={(e) =>
                    setCheckinStatus(e.target.value)
                  }
                  className="p-3 border rounded-xl outline-none"
                >
                  <option>On Track</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                  <option>Delayed</option>
                </select>

              </div>

              <textarea
                placeholder="Enter Weekly Progress Update..."
                rows="5"
                value={progressUpdate}
                onChange={(e) =>
                  setProgressUpdate(e.target.value)
                }
                className="w-full mt-6 p-4 border rounded-xl outline-none"
              ></textarea>

              <button
                onClick={submitCheckin}
                className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
              >
                Submit Check-in
              </button>

            </div>

            {/* Recent Check-ins */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">

              <h2 className="text-2xl font-bold mb-6">
                Recent Check-ins
              </h2>

              <div className="space-y-6">

                {checkins.map((item, index) => (

                  <div
                    key={index}
                    className="border rounded-xl p-5"
                  >

                    <div className="flex justify-between mb-2">

                      <h3 className="text-xl font-semibold">
                        {item.department}
                      </h3>

                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                        {item.checkinStatus}
                      </span>

                    </div>

                    <p className="text-gray-600 mb-2">
                      Employee: {item.employeeName}
                    </p>

                    <p className="text-gray-700 mb-2">
                      {item.progressUpdate}
                    </p>

                    <p className="text-sm text-gray-500">
                      Date: {item.checkinDate}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        )}

        {/* Reports */}
        {page === "reports" && (

          <div>

            <h1 className="text-4xl font-bold mb-8">
              Reports & Analytics
            </h1>

            <div className="grid grid-cols-3 gap-6 mb-10">

              <div className="bg-white p-6 rounded-2xl shadow-lg">

                <h2 className="text-gray-500 text-lg">
                  Total Goals
                </h2>

                <p className="text-4xl font-bold text-blue-700 mt-4">
                  {goals.length}
                </p>

              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">

                <h2 className="text-gray-500 text-lg">
                  Completed Goals
                </h2>

                <p className="text-4xl font-bold text-green-600 mt-4">
                  {completedGoals}
                </p>

              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">

                <h2 className="text-gray-500 text-lg">
                  Pending Goals
                </h2>

                <p className="text-4xl font-bold text-red-500 mt-4">
                  {pendingGoals}
                </p>

              </div>

            </div>

            {/* Charts */}
            <div className="grid grid-cols-2 gap-10">

              <div className="bg-white p-8 rounded-2xl shadow-lg">

                <h2 className="text-2xl font-bold mb-6">
                  Goal Status Overview
                </h2>

                <PieChart width={350} height={300}>

                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label
                  >

                    {pieData.map((entry, index) => (

                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />

                    ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg">

                <h2 className="text-2xl font-bold mb-6">
                  Employee Performance
                </h2>

                <BarChart
                  width={450}
                  height={300}
                  data={barData}
                >

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Legend />

                  <Bar
                    dataKey="progress"
                    fill="#2563eb"
                  />

                </BarChart>

              </div>

            </div>

          </div>

        )}

      </div>

      <ToastContainer position="top-right" />

    </div>

  );
}

export default App;
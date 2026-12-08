
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Projects from "./pages/projects";
import Tasks from "./pages/tasks";
import Team from "./pages/team";
import Settings from "./pages/settings";
import Dashboard from "./pages/dashboard";
import Clients from "./pages/client";
import Calender from "./pages/calendar";
import Register from "./pages/register";

import Admin from "./pages/Admin/adminlayout";
import UserDetails from "./pages/Admin/userdetails";
import AdminDashboard from "./pages/Admin/dashboard";
import AdminSettings from "./pages/Admin/settings";

import "./App.css";

function App() {

    return (
        <>
            <BrowserRouter>
                <Routes>

                    <Route path="/" element={<Login />} />

                    <Route path="/project" element={<Projects />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/team" element={<Team />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/clients" element={<Clients />} />
                    <Route path="/calendar" element={<Calender />} />
                    <Route path="/register" element={<Register />} />

                    <Route path="/adminlayout" element={<Admin />}>

                        <Route
                            path="admindashboard"
                            element={<AdminDashboard />}
                        />

                        <Route
                            path="adminsettings"
                            element={<AdminSettings />}
                        />

                        <Route
                            path="userdetails"
                            element={<UserDetails />}
                        />

                    </Route>

                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;

import React from "react";
import {Navigate, Route, Routes, useLocation} from "react-router-dom";
import Home from "./components/pages/Home";
import Admin from "./components/pages/Admin";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import UserList from "./components/user/UserList";
import Profile from "./components/pages/Profile";
import Footer from "./components/pages/Footer";
import Header from "./components/layout/Header";
import useSession from "./hooks/useSession";
import "./styles/App.css";

const App = () => {
    const location = useLocation();
    const {token, role, name, lastName, refresh, logout} = useSession();

    const isAdmin = role === 'ADMIN';
    const isAdminPage = location.pathname.startsWith('/admin');

    return (
        <div className="app-wrapper">
            <Header isLoggedIn={!!token} isAdmin={isAdmin} name={name} lastName={lastName} onLogout={logout}/>

            <main className="content">
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/login" element={<Login onLoginSuccess={refresh}/>}/>
                    <Route path="/register" element={isAdmin ? <Register/> : <Navigate to="/"/>}/>
                    <Route path="/profile" element={token ? <Profile/> : <Navigate to="/login"/>}/>
                    <Route path="/admin/*" element={isAdmin ? <Admin/> : <Navigate to="/"/>}/>
                    <Route path="/users/*" element={<UserList/>}/>
                    <Route path="*" element={<Navigate to="/"/>}/>
                </Routes>
            </main>

            {!isAdminPage && <Footer/>}
        </div>
    );
};

export default App;

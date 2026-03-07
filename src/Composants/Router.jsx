import {Routes, Route} from "react-router-dom"
import Home from "../Pages/Home"
import Login from "../Pages/Login"
import Profile from "../Pages/Profile"
import PrivateRoute from "./PrivateRoute"

function Router () {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile"  element={
                <PrivateRoute>
                    <Profile />
                </PrivateRoute>} 
            />
        </Routes>
    )
}

export default Router
import { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { logInSuccess, logInFailed } from "../Slices/authSlice"
import api from "../API"

function FormSignIn () {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [email, setEmail] = useState ("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        try {
            const response = await api.post("/user/login", { email, password})
            const token = response.data.body.token

            dispatch(logInSuccess(token))
            localStorage.setItem("token", token)
            navigate("/profile")

        } catch (err) {
            const message = err.response?.data?.message || "Email ou mot de passe incorrect"

            setError(message)
            dispatch(logInFailed(message))
        }
    }

    return (
        <section className="sign-in-content">
            <i className="fa fa-user-circle sign-in-icon"></i>
            <h1>Sign In</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-wrapper">
                    <label htmlFor="username">Username</label>
                    <input 
                        type="email" 
                        id="username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} 
                    />
                </div>
                <div className="input-wrapper">
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password"    
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        />
                </div>
                <div className="input-remember">
                    <input type="checkbox" id="remember-me" />
                    <label htmlFor="remember-me">Remember me</label>
                </div>
                <button type="submit" className="sign-in-button">Sign In</button>
                {error && <p style={{color: "red"}}>{error}</p>}
            </form>
        </section>
    )
}

export default FormSignIn
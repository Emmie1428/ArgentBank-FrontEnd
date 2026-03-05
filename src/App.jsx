import { BrowserRouter } from "react-router-dom"
import Router from "./Composants/Router"
import Header from "./Composants/Header"
import Footer from "./Composants/Footer"
import "./main.css";
import { logInSuccess } from "./Slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import api from "./API";
import { setUser } from "./Slices/userSlice"
 
function App() {
    /*Garde connecté si refresh du navigateur*/
    const dispatch = useDispatch()
    const token = useSelector((state) => state.auth.token)

    /*Récupère le token*/
    useEffect(() => {
        const token = sessionStorage.getItem("token")
        if (token) {
            dispatch(logInSuccess(token))
        }
    }, [dispatch])

    /*Récupère le profil utilisateur*/
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.post("/user/profile")
                const {firstName, lastName} = response.data.body 
                dispatch(setUser({firstName, lastName}))
            } catch (err) {
                console.error("Erreur profile:", err)
            }
        }
        if (token) {
            fetchProfile()
        }
    }, [token, dispatch])


 return (
    <BrowserRouter>
    <Header />
        <div className="App">
              <Router />
        </div>
    <Footer />
    </BrowserRouter>
 )
}

export default App
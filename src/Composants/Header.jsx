import { useSelector, useDispatch } from "react-redux"
import argentBankLogo from "../Assets/argentBankLogo.png"
import { Link } from "react-router-dom"
import { logOut } from "../Slices/authSlice"

function Header () {

    const isLogIn = useSelector((state) => state.auth.isLogIn)
    const firstName = useSelector((state) => state.user.firstName)

    const dispatch = useDispatch()
    const handleLogOut = () => {
        dispatch(logOut())
        sessionStorage.removeItem("token")
    }

    return (
        <nav className="main-nav">
            <Link to="/" className="main-nav-logo" onClick={handleLogOut}>
                <img
                className="main-nav-logo-image"
                src={argentBankLogo}
                alt="Argent Bank Logo"
                />
                <h1 className="sr-only">Argent Bank</h1>
            </Link>
            <div>
                { !isLogIn ? (<Link to="/login" className="main-nav-item">
                    <i className="fa fa-user-circle"></i>
                    Sign In
                </Link>
                ):(
                    <div>
                        <Link to="/profile" className="main-nav-item" >
                        <i className="fa fa-user-circle"></i>
                        {firstName}
                        </Link>
                        <Link to="/login" className="main-nav-item" onClick={handleLogOut}>
                        <i className="fa fa-sign-out"></i>
                        Sign Out
                        </Link>
                    </div>
                ) }
                
            </div>
        </nav>
    )
}

export default Header
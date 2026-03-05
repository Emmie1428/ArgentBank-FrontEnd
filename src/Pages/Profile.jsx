import { useSelector } from "react-redux"
import Account from "../Composants/Account"


function Profile () {

    const firstName = useSelector((state => state.user.firstName))
    const lastName = useSelector((state => state.user.lasttName))

    return (
        <main className="main bg-dark">
            <div className="header">
                <h1>Welcome back<br />{firstName} {lastName}</h1>
                <button className="edit-button">Edit Name</button>
            </div>
            <Account />
        </main>
    )
}

export default Profile
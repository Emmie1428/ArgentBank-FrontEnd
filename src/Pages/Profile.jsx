import EditUserName from "../Composants/EditUserName"
import Account from "../Composants/Account"


function Profile () {

    return (
        <main className="main bg-dark">
            <EditUserName />
            <Account />
        </main>
    )
}

export default Profile
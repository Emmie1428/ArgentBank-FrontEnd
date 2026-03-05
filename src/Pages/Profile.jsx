import { useSelector, useDispatch } from "react-redux"
import { useState } from "react"
import { setUser } from "../Slices/userSlice"
import Account from "../Composants/Account"
import api from "../API"

function Profile () {
    const dispatch = useDispatch()
   
    const firstName = useSelector((state) => state.user.firstName)
    const lastName = useSelector((state) => state.user.lastName)
    
    const [newFirstName, setNewFirstName] = useState("")
    const [newLastName, setNewLastName] = useState("")
    const [editing, setEditing] = useState(false)

    const handleEdit = () => {
        setNewFirstName(firstName)
        setNewLastName(lastName)
        setEditing(true)
    }

    const handleCancelEdit = () => {
        setEditing(false)
        setNewFirstName("")
        setNewLastName("")
    }

    const handleSaveEdit = async () => {
        try {
            const response = await api.put("/user/profile", {
                firstName: newFirstName,
                lastName: newLastName
            })
            const { firstName, lastName } = response.data.body
            dispatch(setUser({ firstName, lastName}))   
            setEditing(false)     
        } catch (err) {
            console.error("Erreur modification:", err)
        }
    }

    return (
        <main className="main bg-dark">
            <div className="header">
                { editing ? (
                    <>
                        <h1 className="header-welcome">Welcome back</h1>
                        <div className="edit-wrapper">
                            <input  
                                type="text"
                                value={newFirstName}
                                onChange={(e) => setNewFirstName(e.target.value)}
                                placeholder={firstName}
                                className="input-edit-placeholder"
                            />
                            <input  
                                type="text"
                                value={newLastName}
                                onChange={(e) => setNewLastName(e.target.value)}
                                placeholder={lastName}
                                className="input-edit-placeholder"
                            />
                        </div>
                        <div className="edit-wrapper"> 
                            <button onClick={handleSaveEdit} className="transaction-button">Save</button>
                            <button onClick={handleCancelEdit} className="transaction-button">Cancel</button>
                        </div>
                    </>
                ) : (
                    <>
                        <h1>Welcome back<br />{firstName} {lastName}</h1>
                        <button onClick={handleEdit} className="edit-button">Edit Name</button>
                    </>
                )}
            </div>
            <Account />
        </main>
    )
}

export default Profile
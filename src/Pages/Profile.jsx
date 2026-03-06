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
    const [error, setError] = useState("")

    const handleEdit = () => {
        setNewFirstName(firstName)
        setNewLastName(lastName)
        setEditing(true)
    }

    const handleCancelEdit = () => {
        setEditing(false)
        setNewFirstName("")
        setNewLastName("")
        setError("")
    }   

    const handleSaveEdit = async () => {
        /*Prevent saving empty or invalid inputs*/
        const nameRegex = /^[a-zA-ZÀ-ÿ\s\-']{2,50}$/
        if (!nameRegex.test(newFirstName.trim()) || !nameRegex.test(newLastName.trim())) {
            setError("Please enter a valid name")
            return
        } setError("")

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
                        {error && <p style={{color: "red"}}>{error}</p>}
                        <div className="edit-wrapper">
                            <input  
                                type="text"
                                value={newFirstName}
                                onChange={(e) => setNewFirstName(e.target.value)}
                                placeholder="First Name"
                                className="input-edit-placeholder"
                            />
                            <input  
                                type="text"
                                value={newLastName}
                                onChange={(e) => setNewLastName(e.target.value)}
                                placeholder="Last Name"
                                className="input-edit-placeholder"
                            />
                        </div>
                        <div className="edit-wrapper"> 
                            <button onClick={handleSaveEdit} className="editing-button">Save</button>
                            <button onClick={handleCancelEdit} className="editing-button">Cancel</button>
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
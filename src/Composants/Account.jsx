import { ACCOUNT_INFO } from "../Mocks/AccountMockData"
import React from "react"

function Account () {
    return ( 
    <div className="account-wrapper">
        <h2 className="sr-only">Accounts</h2>
        {ACCOUNT_INFO.map((item, index) => (
            <React.Fragment key={index}>
                <section className="account">
                    <div className="account-content-wrapper">
                        <h3 className="account-title">{item.title}</h3>
                        <p className="account-amount">{item.amount}</p>
                        <p className="account-amount-description">{item.description}</p>
                    </div>  
                    <div className="account-content-wrapper cta">
                        <button className="transaction-button">View transactions</button>
                    </div>
                </section>
            </React.Fragment>
        ))}
    </div>
    )
}
export default Account
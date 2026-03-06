import iconChat from "../Assets/iconChat.png"
import iconMoney from "../Assets/iconMoney.png"
import iconSecurity from "../Assets/iconSecurity.png"

const PROMOTED_CONTENT = 
    {
        promo: [ "No fees", "No minimum deposit.", "High interest rates"],
        callToAction: "Open a savings account with Argent Bank today!"
    }

 const FEATURES =
    [
        {
            "icon": iconChat,
            "alt": "Chat icon",
            "title": "You are our #1 priority",
            "feature": "Need to talk to a representative? You can get in touch through our 24/7 chat or through a phone call in less than 5 minutes."
        },
        {
            "icon": iconMoney,
            "alt": "Money icon",
            "title": "More savings means higher rates",
            "feature": "The more you save with us, the higher your interest rate will be!"
        },
        {
            "icon": iconSecurity,
            "alt": "Security icon",
            "title": "Security you can trust",
            "feature": "We use top of the line encryption to make sure your data and money is always safe."
        }
    ]

    export { PROMOTED_CONTENT, FEATURES }


# ArgentBank

## 📖 Description
A secure banking application that allows you to log in, view your accounts, funds and transactions.

## 🛠️ Used technologies
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=white)
![React DOM](https://img.shields.io/badge/React--DOM-19.2.0-61DAFB?logo=react&logoColor=white)
![React Router DOM](https://img.shields.io/badge/React--Router--DOM-7.13.1-CA4245?logo=reactrouter&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux--Toolkit-2.11.2-764ABC?logo=redux&logoColor=white)
![React Redux](https://img.shields.io/badge/React--Redux-9.2.0-764ABC?logo=redux&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1.13.6-5A29E4?logo=axios&logoColor=white)

## 🚀 Installation

### ⚠️ Perequisite
- [Node.js v12](https://nodejs.org/en/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)

Please make sure you have the right versions and download both packages. You can verify this by using the following commands in your terminal:

```bash
# Check Node.js version
node --version

# Check Mongo version
mongo --version
```
### BackEnd (API)
Clone the repo and follow the instructions on README : 
https://github.com/Emmie1428/ArgentBank-BackEnd

### FrontEnd 
``` bash
git clone https://github.com/Emmie1428/ArgentBank-FrontEnd
npm install
npm start
```

## 🌐 Endpoints API
- POST /user/login  -- API for Login
- POST /user/signup -- API for Signup
- POST /user/profile -- API for fetching a user profile. Visualisation of all the accounts, the founds and number of transactions
- PUT /user/profile --Modification of the first and last name of the user. 

## 👥 Available users (mock)
### Tony Stark
- First Name: `Tony`
- Last Name: `Stark`
- Email: `tony@stark.com`
- Password: `password123`

### Steve Rogers
- First Name: `Steve`,
- Last Name: `Rogers`,
- Email: `steve@rogers.com`,
- Password: `password456`
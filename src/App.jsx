import { BrowserRouter } from "react-router-dom"
import Router from "./Composants/Router"
import Header from "./Composants/Header"
import Footer from "./Composants/Footer"
import "./main.css";

 
function App() {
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
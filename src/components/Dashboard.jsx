import "../context/child";
import "./Dashboard.css";
import Child from "../context/child";
import { Link, Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <Child/>
        </div>
      
      <nav >
        <Link to="/dashboard"><h1>Dashboard</h1></Link>
        <Link to="/dashboard/home">Home</Link>
        <Link to="/dashboard/aboutUs">About Us</Link>
        <Link to="/dashboard/contactUs">Contact Us</Link>
        <Link to="/dashboard/services">Services</Link>
        <Link to="/dashboard/feedback">Feedback</Link>
      </nav>
      <div>
         
        <Outlet /> {/* where child pages load */}
      </div>
    </div>
      
    
   
  )
}

export default Dashboard

import "./index.css";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import Dashboard from "./components/Dashboard";
import Feedback from "./components/Feedback";
import Home from "./components/Home";
import Parent from "./Context/Parent";
import Register from "./components/Register";
import Services from "./components/Services";
import UserProvider from "./Context/UserContext";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
    <UserProvider>
          
          <Routes>
        <Route path="/" element={<Parent />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard/>}>
 
          <Route index element={<h1>Dashboard Main Page</h1>} /> {/* default when /dashboard */}
          <Route path="home" element={<Home />} />
          <Route path="aboutUs" element={<AboutUs />}/>
          <Route path="contactUs" element={<ContactUs />} />
          <Route path="services" element={<Services />} />
          <Route path="feedback" element={<Feedback />} />
        </Route>
        
        </Routes>
  
    </UserProvider>
      
        
    </BrowserRouter>  
    
  
  </StrictMode>,
)

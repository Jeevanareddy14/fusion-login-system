import "./Child.css";
import React, { useContext } from "react";
import { UserContext } from "./UserContext";

const Child = () => {
    const {user}=useContext(UserContext);
  return (
    <div>
    <div className="header">
      <img className="logo" src={user.logo} alt="logo"></img>
      <h1 className="app-name">{user.name}</h1>
    </div>
    </div>
  )
}

export default Child

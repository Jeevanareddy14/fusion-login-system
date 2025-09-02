import "./Login.css";
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    const [uname,setUname]=useState('');
    const [pword,setPword]=useState('');
    const [errors,setErrors]=useState({});

    const navigate=useNavigate()
    const OnLogin=(e)=>{
        e.preventDefault();
     
        let validationErrors={};
        const usernameRegex=/^[A-Za-z0-9]{6,}$/;
        const pwordRegex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;

        if(!uname.trim()){
          validationErrors.uname="Username can't be empty...!"
        }
        else if(!usernameRegex.test(uname)){
          validationErrors.uname="Username must be atleast 6 characters...!"
        }

        if(!pword.trim()){
          validationErrors.pword="Password can't be empty...!"
        }
        else if(!pwordRegex.test(pword)){
          validationErrors.pword=(
            <div>
              <p style={{margin:0}}>Atleast 6 characters</p>
              <p style={{margin:0}}>Must contain at least:</p>
              <ul style={{marginTop:2,paddingLeft:'20px'}}>
                <li>1 UpperCase letter</li>
                <li>1 LowerCase letter</li>
                <li>1 number</li>
                <li>1 special character</li>
              </ul>
            </div>
          )
        }
        setErrors(validationErrors)
        if (Object.keys(validationErrors).length === 0) {
    navigate("/Dashboard");
  } 
        
        
    }
  return (
  
    <div className="login-container" > 
    
  
        <form onSubmit={OnLogin} className="login-form">
         <h2 style={{ textAlign: "center" }}>Login</h2>
          <div>
      UserName : <input type="text" value={uname} onChange={(e)=>{setUname(e.target.value)}} placeholder="Enter username"></input><br/>
      {errors.uname && <p style={{color:'red',margin:'5px 0'}}>{errors.uname}</p>}
      
      </div>
      <div>
      Password : <input type="password" value={pword} placeholder="Enter Password" onChange={(e)=>{setPword(e.target.value)}}></input><br/>
      {errors.pword && <p style={{color:'red',margin:'5px 0'}}>{errors.pword}</p>}
     
      </div>
      <button type="submit">Login</button>
      <div>
        <h5 className="register-text"><Link to="/register">New User? Register</Link></h5>
      </div>
      </form>
    </div>
  )
}

export default Login


// const rules = [
//       { test: /.{6,}/, message: "At least 6 characters" },
//       { test: /[A-Z]/, message: "1 UpperCase letter" },
//       { test: /[a-z]/, message: "1 LowerCase letter" },
//       { test: /[0-9]/, message: "1 number" },
//       { test: /[^A-Za-z0-9]/, message: "1 special character" },
// <div>
        //   <label>Password:</label>
        //   <input
        //     type="password"
        //     value={pword}
        //     onChange={(e) => setPword(e.target.value)}
        //     placeholder="Enter password"
        //   />
        //   {errors.pword && (
        //     <ul className="error-list">
        //       {Array.isArray(errors.pword) ? (
        //         errors.pword.map((err, idx) => (
        //           <li key={idx}>{err}</li>
        //         ))
        //       ) : (
        //         <li>{errors.pword}</li>
        //       )}
        //     </ul>
        //   )}
        // </div>
        // for password another aproach
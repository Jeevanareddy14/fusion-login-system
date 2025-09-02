import "./Register.css";
import Child from "../context/child";
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {

    const [fname,setFname]=useState('');
    const [uname,setUname]=useState('');
    const [email,setEmail]=useState('');
    const [pnum,setPnum]=useState('');
    const [pword,setPword]=useState('');
    const [cpword,setCpword]=useState('');
    const [errors,setErrors]=useState({});
    
    const navigate=useNavigate();
    const onRegister=(e)=>{
        e.preventDefault();
        
        let ValidationError={};

        const emailRegex=/^[A-za-z0-9._%+-]+@gmail\.com$/
        const usernameRegex=/^[A-Za-z0-9]{6,}$/;
        const pwordRegex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;
        const pnumRegex=/^[6-9][0-9]{9}$/;

        if(!fname.trim()){
            ValidationError.fname="Full name can't be empty...!";
        }
        if(!uname.trim()){
          ValidationError.uname="Username can't be empty...!"
        }
        else if(!usernameRegex.test(uname)){
          ValidationError.uname="Username must be atleast 6 characters...!"
        }
        if(!email.trim()){
            ValidationError.email="Email can't be empty...!"
        }else if(!emailRegex.test(email)){
            ValidationError.email="Email must match with requirements..(eg.abc@gmail.com)";
        }
        if(!pnum.trim()){
            ValidationError.pnum="Phone number Cant be empty...!"
        }
        else if(!pnumRegex.test(pnum)){
            ValidationError.pnum="Phone number must start with 6-9(10 digits)"
        }

        if(!pword.trim()){
          ValidationError.pword="Password can't be empty...!"
        }
        else if(!pwordRegex.test(pword)){
          ValidationError.pword=(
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
        if(!cpword.trim()){
            ValidationError.cpword="Confirm password can't be empty...!";
        }
        else if(cpword!==pword){
            ValidationError.cpword="Confirm password must match with password..!";
        }
         setErrors(ValidationError)
          if (Object.keys(ValidationError).length === 0) {
    navigate("/Dashboard");
  }

    } 
   


  return (
    <div className="register-wrapper">
      <Child></Child>
      <div className="register-card">
      <form onSubmit={onRegister} className="register-form">
        <h2>Registeration Form</h2>
        <div>
        Full Name : <input type="text" placeholder="Enter Full Name" onChange={(e)=>{setFname(e.target.value)}}></input><br></br>
        {errors.fname && <p style={{color:'red',margin:'5px 0'}}>{errors.fname}</p>}
        </div>
        <div>
        UserName : <input type="text" placeholder="Enter Full Name" onChange={(e)=>{setUname(e.target.value)}}></input><br></br>
        {errors.uname && <p style={{color:'red',margin:'5px 0'}}>{errors.uname}</p>}
        </div>
        <div>
        Email : <input type="text" placeholder="Enter Full Name" onChange={(e)=>{setEmail(e.target.value)}}></input><br></br>
        {errors.email && <p style={{color:'red',margin:'5px 0'}}>{errors.email}</p>}
        </div>
        <div>
        Phone Number : <input type="number" placeholder="Enter Full Name" onChange={(e)=>{setPnum(e.target.value)}}></input><br></br>
        {errors.pnum && <p style={{color:'red',margin:'5px 0'}}>{errors.pnum}</p>}
        </div>
        <div>
        Password : <input type="password" placeholder="Enter Full Name" onChange={(e)=>{setPword(e.target.value)}}></input><br></br>
        {errors.pword && <p style={{color:'red',margin:'5px 0'}}>{errors.pword}</p>}
        </div>
        <div>
        Confirm PassWord : <input type="password" placeholder="Enter Full Name" onChange={(e)=>{setCpword(e.target.value)}}></input><br></br>
        {errors.cpword && <p style={{color:'red',margin:'5px 0'}}>{errors.cpword}</p>}
        </div>
        <button type="submit">Register</button>
        </form>
        </div>
      </div>
    
  )
}

export default Register

import React, { useState } from "react";
import "./LoginSignUp.css";

import user_icon from "../assets/person.png";
import email_icon from "../assets/email.png";
import password_icon from "../assets/password.png";

const LoginSignUp = () => {

    const [name, setName] = useState("Sign Up")

    const setAction = () => {

    }

  return (
    <div className="main">
      <div className="container">
        <div className="header">
          <div className="text">{name}</div>
          <div className="underline"></div>
        </div>
        <div className="inputs">
            {/*------- conditional rendering */}
          {name === "Login" ? <div></div> : <div className="input">
            <img src={user_icon} alt="" />
            <input type="text" placeholder="Enter Name" />
          </div>}
          <div className="input">
            <img src={email_icon} alt="" />
            <input type="email" placeholder="Enter Email" />
          </div>
          <div className="input">
            <img src={password_icon} alt="" />
            <input type="password" placeholder="Enter password" />
          </div>
          {name === "Login" ? <div className="forgot-password">
            Lost Password? <span>Click Here!</span>
          </div> : <div></div> }
          
          <div className="sumbit-container">
            <div className={name === "Login" ? "submit gray": "submit" } onClick={() => {setName("Sign Up")}}>Sing Up</div>
            <div className={name === "Sign Up" ? "submit gray": "submit" } onClick={() => {setName("Login")}}>Login</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignUp;

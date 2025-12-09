import React from 'react';
import { useState } from 'react';
import axios from 'axios';

const Signin = () => {


    const [signinData, setSigninData] = useState({
        username: "",
        password: ""
    });


    const handleChange =(e)=>{
     const {name,value}=e.target;
    setSigninData((prevState)=>({ ...prevState, [name]:value}));
    }

    const handleSubmit =async (e)=>{
        e.preventDefault();
        try {
        const usersign = await axios.post("http://localhost:4000/api/user/signin", signinData, {
            headers: {
                "Content-Type": "application/json",
            },
        });
        console.log("Signin Data:", signinData);
        localStorage.setItem("token", usersign.data.token);
        alert("Signin Successful");
    } catch (err) {
        console.error("Error during signin:", err.response?.data || err.message);
    }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
        <div className="col-md-6">
            <div className="card-body">
                <div className="card-header">
              <h3>Sign In</h3>
            </div>
            <form className="signin-form " onSubmit={handleSubmit}>
                
                <div className="mb-3">    
                    <label htmlFor="email" className="form-label">Email:</label>
                    <input type="email" className="form-control" value={signinData.username} onChange={handleChange} id="username" name="username" required />
                </div>
                <div className="mb-3">    
                    <label htmlFor="password" className="form-label">Password:</label>
                    <input type="password" className="form-control" value={signinData.password} onChange={handleChange} id="password" name="password" required />
                </div>
                <button type="submit" className="btn btn-primary w-100">Sign In</button>
            </form>
            </div>
            </div>
            </div>
        </div>
    );
};

export default Signin;
import React, { Component, useState } from 'react';
import axios from 'axios';

function SIgnup() {

    const [userObject, setUserObject] = useState({
        username: "",
        password: "",
        country: ""
    });

    const handleChange =(e)=>{
     const {name,value}=e.target;
    //  setUserObject({...userObject, [name]:value})
    setUserObject((prevState)=>({ ...prevState, [name]:value}));
    }

 const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:4000/api/user/signup",
        userObject,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("✅ Success:", res.data);
      alert(res.data.message);
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Signup failed");
    }
  };

        return (
           <div className="container mt-5">
            <div className="row justify-content-center">
        <div className="col-md-6">
            <div className="card-body">
                <div className="card-header">
              <h3>Sign UP</h3>
            </div>
            <form className="signin-form" onSubmit={handleSubmit}>
                
                <div className="mb-3">    
                    <label htmlFor="email" className="form-label">Email:</label>
                    <input type="email" className="form-control" value={userObject.email} onChange={handleChange} id="username" name="username" required />
                </div>
                <div className="mb-3">    
                    <label htmlFor="password" className="form-label">Password:</label>
                    <input type="password" className="form-control" value={userObject.password} onChange={handleChange} id="password" name="password" required />
                </div>
                 <div className="mb-3">    
                    <label htmlFor="country" className="form-label">country:</label>
                    <input type="text" className="form-control" value={userObject.country} onChange={handleChange} id="country" name="country" required />
                </div>
                <button type="submit" className="btn btn-primary w-100">Sign Up</button>
            </form>
            </div>
            </div>
            </div>
        </div>
        );
}

export default SIgnup;
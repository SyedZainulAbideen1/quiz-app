import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";

import { auth } from "../firebase/firebase";


function Signup(){

  const navigate = useNavigate();


  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");



  const handleSignup = async(e)=>{

    e.preventDefault();


    try{

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );


      alert("Signup Successful!");

      navigate("/");


    }catch(error){

      alert(error.message);

    }

  };



  return(

    <div className="page-container">


      <div
        className="glass-card fade-in"
        style={{
          width:"400px",
        }}
      >


        <h1
          style={{
            textAlign:"center",
            marginBottom:"10px",
          }}
        >
          Create Account 🚀
        </h1>


        <p
          style={{
            textAlign:"center",
            color:"#6b7280",
            marginBottom:"30px",
          }}
        >
          Join and test your knowledge
        </p>



        <form onSubmit={handleSignup}>


          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
            style={{
              width:"100%",
              padding:"14px",
              marginBottom:"15px",
              borderRadius:"10px",
              border:"1px solid #ddd",
            }}
          />



          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
            style={{
              width:"100%",
              padding:"14px",
              marginBottom:"15px",
              borderRadius:"10px",
              border:"1px solid #ddd",
            }}
          />



          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
            style={{
              width:"100%",
              padding:"14px",
              marginBottom:"20px",
              borderRadius:"10px",
              border:"1px solid #ddd",
            }}
          />



          <button
            type="submit"
            style={{
              width:"100%",
              padding:"14px",
              borderRadius:"10px",
              border:"none",
              background:
              "linear-gradient(135deg,#16a34a,#059669)",
              color:"white",
              fontSize:"16px",
              fontWeight:"bold",
              cursor:"pointer",
            }}
          >
            Create Account
          </button>



        </form>



        <p
          style={{
            textAlign:"center",
            marginTop:"25px",
          }}
        >

          Already have an account?{" "}

          <Link
            to="/"
            style={{
              color:"#2563eb",
              fontWeight:"bold",
            }}
          >
            Login
          </Link>

        </p>


      </div>


    </div>

  );

}


export default Signup;
import { useState } from "react";
import { supabase } from "./services/supabase";

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  async function signUp(){

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password
    });

    if(error){
      alert(error.message);
    } else {
      alert("Signup successful");
    }

  }

  async function signIn(){

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password
    });

    if(error){
      alert(error.message);
    } else {
      alert("Login successful");
    }

  }

  return(

    <div style={{padding:"40px"}}>

      <h1>Gharpayy CRM Login</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <br/><br/>

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <br/><br/>

      <button onClick={signUp}>
        Sign Up
      </button>

      <br/><br/>

      <button onClick={signIn}>
        Login
      </button>

    </div>

  );

}

export default Login;
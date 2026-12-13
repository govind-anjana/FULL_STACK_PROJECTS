import { useState } from "react";
import axios from "axios";

function RegisterForm1() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        alert()
      const res = await axios.post(
        "http://localhost:4003/register",
        {
          email,
          password,
        }
       
      );
      console.log(res)
      alert("Registration successful: " + res.data.message);
    } catch (err) {
      console.log(err);
      alert("Error: " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Registers</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
        
          placeholder="Name"
         
        
          style={{ marginBottom: "10px", width: "100%", padding: "8px" }}
        />
        <input
          type="text"
          name="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
         
          style={{ marginBottom: "10px", width: "100%", padding: "8px" }}
        />
        <input
          type="text"
          name="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
         
          style={{ marginBottom: "10px", width: "100%", padding: "8px" }}
        />
        <button type="submit" style={{ padding: "10px 20px" }}>
          Register
        </button>
      </form>
    </div>
  );
}

export default RegisterForm1;

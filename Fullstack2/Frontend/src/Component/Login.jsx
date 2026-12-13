import { useState } from "react";
import axios from "axios";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4002/student/login", {
        name,
        password,
      });
      // console.log(res)
      if(res.status==200){
        const token = res.data.token;
        localStorage.setItem("token", token);
        alert("Login Successfully")
      }else {
        alert("user Not Exsity")
      }

    }catch(err) {
      alert(err.response.data.message);
    }
  };
  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          name="name"
          placeholder="Username"
          onChange={(e) => setName(e.target.value)}
          required
          style={{ marginBottom: "10px", width: "100%", padding: "8px" }}
        />
        <input
          type="text"
          name="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ marginBottom: "10px", width: "100%", padding: "8px" }}
        />
        <button type="submit" style={{ padding: "10px 20px" }}>
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;

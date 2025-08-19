import Button from "../components/Button";
import InputField from "../components/InputField";
import Header from "../components/Header";

function Login() {
  return (
    <div className="max-w-md mx-auto mt-10">
      {/* Page Header */}
      <Header title="Login Page" />

      {/* Input fields */}
      <InputField placeholder="Email" />
      <InputField placeholder="Password" type="password" />

      {/* Button */}
      <Button onClick={() => alert("Login clicked")}>Login</Button>
    </div>
  );
}

export default Login;

import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import InputField from "../components/InputField";
import Header from "../components/Header";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // For now, just go to the tutorial
    navigate("/tutorial");
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <Header title="Login Page" />
      <InputField placeholder="Email" />
      <InputField placeholder="Password" type="password" />
      <Button onClick={handleLogin}>Login</Button>
    </div>
  );
}

export default Login;

import { Link, useNavigate  } from "react-router-dom";
import Button from "../shared/Button";
import Input from "../shared/Input";

const Login = () => {
    const navigate = useNavigate();

    const login = (): void => {
        navigate("/home");
    }

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-700">
      <div className="w-[400px] p-8 rounded-2xl bg-white/10 backdrop-blur-lg shadow-2xl text-white">
        <h2 className="text-center text-xl font-semibold mb-5">Login</h2>

        <div className="mb-4">
          <Input type="text" placeholder="Enter Email or Phone" />
        </div>

        <div className="mb-4">
          <Input type="password" placeholder="Password" />
        </div>

        <Button label="Login" onClick={login} />
        <div className="text-center mt-4 text-sm">
          Create an account?{" "}
          <Link to="/register" className="underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

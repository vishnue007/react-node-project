import { Link } from "react-router-dom";
import Button from "../shared/Button";
import Input from "../shared/Input";

const Register = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-700">
      <div className="w-[400px] p-8 rounded-2xl bg-white/10 backdrop-blur-lg shadow-2xl text-white">
        <h2 className="text-center text-xl font-semibold mb-5">
          Create Account
        </h2>

        <div className="mb-4">
          <Input type="text" placeholder="Full Name" />
        </div>

        <div className="mb-4">
          <Input type="email" placeholder="Email" />
        </div>

        <div className="mb-4">
          <Input type="phone" placeholder="Phone" />
        </div>

        <div className="mb-4">
          <Input type="password" placeholder="Password" />
        </div>

        <div className="mb-4">
          <Input type="password" placeholder="Confirm Password" />
        </div>

        <Button label="Register" />

        <div className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;

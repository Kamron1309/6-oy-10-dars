import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginUser, clearError } from "../features/authSlice";

const Login = ({ onToggle }) => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ username: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(form));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-[400px] bg-glass backdrop-blur-md rounded-xl border-2 border-glass shadow-glass p-12"
    >
      <h3 className="text-white text-3xl font-medium text-center mb-8">
        Login
      </h3>
      <input
        name="username"
        value={form.username}
        onChange={handleChange}
        placeholder="Email or Phone"
        className="w-full h-12 bg-input-bg rounded-md px-3 mt-4 text-white"
      />
      <input
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="Password"
        className="w-full h-12 bg-input-bg rounded-md px-3 mt-4 text-white"
      />
      <button
        type="submit"
        className="w-full bg-white text-black py-3 rounded-md text-lg font-semibold mt-8"
      >
        Log In
      </button>
      <p className="text-center mt-6 text-white">
        Don’t have an account?{" "}
        <button
          type="button"
          onClick={() => {
            dispatch(clearError());
            onToggle();
          }}
          className="text-blue-300 underline"
        >
          Sign Up
        </button>
      </p>
    </form>
  );
};

export default Login;

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser, clearError } from "../features/authSlice";

const Register = ({ onToggle }) => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    dispatch(registerUser(form));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-[400px] bg-glass backdrop-blur-md rounded-xl border-2 border-glass shadow-glass p-12"
    >
      <h3 className="text-white text-3xl font-medium text-center mb-8">
        Create Account
      </h3>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Full Name"
        className="w-full h-12 bg-input-bg rounded-md px-3 mt-4 text-white"
      />
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email Address"
        className="w-full h-12 bg-input-bg rounded-md px-3 mt-4 text-white"
      />
      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Phone Number"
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
      <input
        type="password"
        name="confirmPassword"
        value={form.confirmPassword}
        onChange={handleChange}
        placeholder="Confirm Password"
        className="w-full h-12 bg-input-bg rounded-md px-3 mt-4 text-white"
      />
      <button
        type="submit"
        className="w-full bg-white text-black py-3 rounded-md text-lg font-semibold mt-8"
      >
        Sign Up
      </button>
      <p className="text-center mt-6 text-white">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => {
            dispatch(clearError());
            onToggle();
          }}
          className="text-blue-300 underline"
        >
          Log In
        </button>
      </p>
    </form>
  );
};

export default Register;

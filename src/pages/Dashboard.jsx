import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

const Dashboard = ({ user }) => {
  const dispatch = useDispatch();

  return (
    <div className="w-[500px] bg-glass backdrop-blur-md rounded-xl border-2 border-glass shadow-glass p-12">
      <div className="flex justify-between mb-8">
        <h3 className="text-white text-3xl font-medium">Dashboard</h3>
        <button
          onClick={() => dispatch(logout())}
          className="bg-red-500 text-white px-4 py-2 rounded-md"
        >
          Logout
        </button>
      </div>
      <div className="text-white">
        <p>
          <b>Name:</b> {user.name}
        </p>
        <p>
          <b>Email:</b> {user.email}
        </p>
        <p>
          <b>Phone:</b> {user.phone}
        </p>
      </div>
    </div>
  );
};

export default Dashboard;

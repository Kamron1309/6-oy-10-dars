// import { useState } from "react";

// const RegisterForm = ({ onToggleForm, onRegister }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.id]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords don’t match");
//       return;
//     }
//     onRegister(formData);
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="relative w-[400px] bg-glass backdrop-blur-md rounded-xl border-2 border-glass shadow-glass p-12 fade-in"
//     >
//       <h3 className="text-white text-3xl font-medium text-center mb-8">
//         Create Account
//       </h3>

//       {["name", "email", "phone", "password", "confirmPassword"].map((field) => (
//         <div key={field} className="mt-4">
//           <label className="text-white capitalize">
//             {field.replace("confirmPassword", "Confirm Password")}
//           </label>
//           <input
//             type={field.includes("password") ? "password" : "text"}
//             id={field}
//             placeholder={field}
//             value={formData[field]}
//             onChange={handleChange}
//             className="w-full h-12 bg-input-bg rounded-md px-3 mt-2 text-white placeholder-white"
//           />
//         </div>
//       ))}

//       <button
//         type="submit"
//         className="w-full bg-white text-[#080710] py-3 rounded-md text-lg font-semibold mt-10 hover:bg-opacity-90 transition"
//       >
//         Sign Up
//       </button>

//       <div className="text-center mt-6">
//         <span className="text-white">Already have an account? </span>
//         <button
//           type="button"
//           onClick={onToggleForm}
//           className="text-blue-300 hover:underline"
//         >
//           Log In
//         </button>
//       </div>
//     </form>
//   );
// };

// export default RegisterForm;

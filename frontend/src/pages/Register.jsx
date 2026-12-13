// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext.jsx";

// export default function Register() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const { register } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (password.length < 8) {
//       setError("Password must be at least 8 characters long.");
//       return;
//     }

//     setLoading(true);

//     try {
//       await register(name.trim(), email.trim(), password);
//       navigate("/dashboard");
//     } catch (err) {
//       setError(err.message || "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
//       <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 border border-slate-200">
//         <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Create an Account</h2>
//         {error && (
//           <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
//             {error}
//           </div>
//         )}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-slate-700">Full Name</label>
//             <input
//               type="text"
//               required
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-indigo-600"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-slate-700">Email Address</label>
//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-indigo-600"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-slate-700">Password</label>
//             <input
//               type="password"
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-indigo-600"
//             />
//           </div>
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700 font-medium text-sm transition"
//           >
//             {loading ? "Registering..." : "Sign Up"}
//           </button>
//         </form>
//         <p className="mt-4 text-center text-sm text-slate-600">
//           Already have an account?{" "}
//           <Link to="/login" className="text-indigo-600 hover:underline">
//             Log in
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loadUser } from "./features/authSlice";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import LoadingSpinner from "./components/LoadingSpinner.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";

function App() {
  const { auth } = useSelector((state) => state);
  const dispatch = useDispatch();
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  const background = (
    <div className="fixed inset-0">
      <div className="absolute w-[200px] h-[200px] rounded-full bg-gradient-to-br from-blue-600 to-blue-400 -left-20 -top-20"></div>
      <div className="absolute w-[200px] h-[200px] rounded-full bg-gradient-to-r from-orange-500 to-yellow-400 -right-8 -bottom-20"></div>
    </div>
  );

  let content;
  if (auth.loading) content = <LoadingSpinner />;
  else if (auth.isAuthenticated && auth.user)
    content = <Dashboard user={auth.user} />;
  else if (isLogin) content = <Login onToggle={() => setIsLogin(false)} />;
  else content = <Register onToggle={() => setIsLogin(true)} />;

  return (
    <>
      {background}
      {content}
      {auth.error && <ErrorMessage message={auth.error} />}
    </>
  );
}

export default App;

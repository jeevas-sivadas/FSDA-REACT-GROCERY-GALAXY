import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './Components/Navbar';
import About from './Components/About';
import Header from './Components/Header';
import Body from './Components/Body';
import ProductDetails from './Components/ProductDetails';
import Footer from './Components/Footer';
import CartPage from './Components/CartPage';
import LoginRegisterForm from './Components/LoginRegisterForm';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Provider } from 'react-redux';
import appStore from './Components/Store';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("authToken"));
  const [showLoginForm, setShowLoginForm] = useState(false);
  const navigate = useNavigate(); // ✅ Use useNavigate for navigation

  const handleLogin = (username) => {
    setIsLoggedIn(true);
    localStorage.setItem("authToken", "your-secure-auth-token"); // ✅ Store Auth Token
    toast.success(`Welcome, ${username}!`);
    setShowLoginForm(false);

    // ✅ Redirect to Berry Dashboard (Separate Project)
    window.location.href = "http://localhost:3000/free/dashboard/default";
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("authToken"); // ✅ Remove Auth Token
    toast.success('Logged out successfully!');
    navigate("/"); // ✅ Redirect to Home
  };

  return (
    <Provider store={appStore}>
      <div className="text-center p-2 bg-black">
        <Navbar isLoggedIn={isLoggedIn} onLogin={() => setShowLoginForm(true)} onLogout={handleLogout} />

        {showLoginForm && !isLoggedIn && (
          <LoginRegisterForm
            onLogin={(username) => handleLogin(username)}
            onClose={() => setShowLoginForm(false)}
          />
        )}

        <Routes>
          <Route path="/header" element={<Header />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/ProductDetails/:id" element={<ProductDetails />} />
          
          {/* ❌ Removed the Dashboard Route since it's in another project */}
          
          <Route
            path="/"
            element={
              <>
                <Header />
                <About />
                <Body />
              </>
            }
          />
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
        
        <Footer />
        <ToastContainer />
      </div>
    </Provider>
  );
}

export default App;

import React from "react";

import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  ToastContainer
} from "react-toastify";

import
"react-toastify/dist/ReactToastify.css";

import Login from "./pages/login";

import Dashboard from "./pages/dashboard";

import Stores from "./pages/stores";

import Ratings from "./pages/ratings";

import ForgotPassword
from "./pages/forgotPassword";


// =====================================
// PROTECTED ROUTE
// =====================================

const ProtectedRoute = ({
  children,
}) => {

  const user =
    localStorage.getItem("user");

  return user
    ? children
    : <Navigate to="/login" />;

};


function App() {

  return (

    <>

      {/* TOAST */}

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

      <BrowserRouter>

        <Routes>

          {/* LOGIN */}

          <Route
            path="/login"
            element={<Login />}
          />

          {/* FORGOT PASSWORD */}

          <Route

            path="/forgot-password"

            element={
              <ForgotPassword />
            }

          />

          {/* DASHBOARD */}

          <Route

            path="/dashboard"

            element={

              <ProtectedRoute>

                <Dashboard />

              </ProtectedRoute>

            }

          />

          {/* STORES */}

          <Route

            path="/stores"

            element={

              <ProtectedRoute>

                <Stores />

              </ProtectedRoute>

            }

          />

          {/* RATINGS */}

          <Route

            path="/ratings"

            element={

              <ProtectedRoute>

                <Ratings />

              </ProtectedRoute>

            }

          />

          {/* DEFAULT */}

          <Route
            path="*"
            element={
              <Navigate to="/login" />
            }
          />

        </Routes>

      </BrowserRouter>

    </>

  );

}

export default App;
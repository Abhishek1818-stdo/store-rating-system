import React, {
  useState
} from "react";

import axios from "axios";

import {
  useNavigate
} from "react-router-dom";

import {
  toast
} from "react-toastify";

import "./login.css";

function Login() {

  const navigate =
    useNavigate();

  const [isLogin, setIsLogin] =
    useState(true);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");


  // =========================
  // FORGOT PASSWORD
  // =========================

  const goToForgotPassword =
    () => {

      navigate(
        "/forgot-password"
      );

    };


  // =========================
  // HANDLE SUBMIT
  // =========================

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        // =====================
        // LOGIN
        // =====================

        if (isLogin) {

          const response =
            await axios.post(

              "http://localhost:5000/api/users/login",

              {
                email,
                password,
              }

            );

          // SUCCESS TOAST

          toast.success(
            response.data.message
          );

          // SAVE USER

          localStorage.setItem(

            "user",

            JSON.stringify(
              response.data.user
            )

          );

          // REDIRECT

          navigate("/dashboard");

        }

        // =====================
        // REGISTER
        // =====================

        else {

          const response =
            await axios.post(

              "http://localhost:5000/api/users/register",

              {
                name,
                email,
                password,
              }

            );

          // SUCCESS TOAST

          toast.success(
            response.data.message
          );

          // SWITCH TO LOGIN

          setIsLogin(true);

        }

        // CLEAR FIELDS

        setName("");

        setEmail("");

        setPassword("");

      }

      catch (error) {

        // ERROR TOAST

        toast.error(

          error.response?.data?.message ||

          "Something went wrong"

        );

      }

    };


  return (

    <div className="login-container">

      <div className="login-card">

        <h1>

          {
            isLogin
              ? "Login"
              : "Register"
          }

        </h1>

        <form onSubmit={handleSubmit}>

          {
            !isLogin && (

              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                required
              />

            )
          }

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            required
          />

          <button type="submit">

            {
              isLogin
                ? "Login"
                : "Register"
            }

          </button>

        </form>


        {/* FORGOT PASSWORD */}

        <p
          onClick={
            goToForgotPassword
          }

          style={{
            cursor: "pointer",
            color: "red",
            marginTop: "10px",
            textAlign: "center",
          }}
        >

          Forgot Password?

        </p>


        {/* TOGGLE LOGIN */}

        <p
          onClick={() =>
            setIsLogin(!isLogin)
          }

          style={{
            cursor: "pointer",
            color: "blue",
            marginTop: "15px",
            textAlign: "center",
          }}
        >

          {

            isLogin

              ? "Don't have an account? Register"

              : "Already have an account? Login"

          }

        </p>

      </div>

    </div>

  );

}

export default Login;
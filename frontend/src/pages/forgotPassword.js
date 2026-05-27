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

function ForgotPassword() {

  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [newPassword,
    setNewPassword
  ] = useState("");


  // =========================
  // RESET PASSWORD
  // =========================

  const handleReset =
    async (e) => {

      e.preventDefault();

      try {

        const response =
          await axios.put(

            "http://localhost:5000/api/users/reset-password",

            {
              email,
              newPassword,
            }

          );

        // SUCCESS TOAST

        toast.success(

          response.data.message

        );

        // REDIRECT

        navigate("/login");

      }

      catch (error) {

        // ERROR TOAST

        toast.error(

          error.response?.data?.message ||

          "Error"

        );

      }

    };


  return (

    <div className="login-container">

      <div className="login-card">

        <h1>
          Reset Password
        </h1>

        <form onSubmit={handleReset}>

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
            placeholder="New Password"
            value={newPassword}
            onChange={(e) =>
              setNewPassword(
                e.target.value
              )
            }
            required
          />

          <button type="submit">

            Reset Password

          </button>

        </form>

      </div>

    </div>

  );

}

export default ForgotPassword;
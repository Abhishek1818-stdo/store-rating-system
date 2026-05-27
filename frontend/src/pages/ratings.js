import React, {
  useState,
  useEffect,
} from "react";

import axios from "axios";

import {
  useNavigate,
} from "react-router-dom";

import {
  toast
} from "react-toastify";

import {
  FaStar,
  FaTrash,
  FaEdit,
  FaPlus,
  FaSignOutAlt,
} from "react-icons/fa";


// =========================
// SAMPLE RATINGS
// =========================

const sampleRatings = [

  {
    storeName: "Dmart",
    userName: "Abhishek",
    rating: 5,
  },

  {
    storeName: "Reliance Mart",
    userName: "Rahul",
    rating: 4,
  },

  {
    storeName: "Mega Mart",
    userName: "Ajay",
    rating: 5,
  },

  {
    storeName: "Smart Bazaar",
    userName: "Kiran",
    rating: 3,
  },

  {
    storeName: "Fresh Choice",
    userName: "Vikram",
    rating: 4,
  },

];


function Ratings() {

  const navigate =
    useNavigate();

  const [ratings, setRatings] =
    useState([]);

  const [loading,
    setLoading
  ] = useState(true);

  const [search,
    setSearch
  ] = useState("");

  const [storeName,
    setStoreName
  ] = useState("");

  const [userName,
    setUserName
  ] = useState("");

  const [rating,
    setRating
  ] = useState("");

  const [editId,
    setEditId
  ] = useState(null);


  // =========================
  // FETCH RATINGS
  // =========================

  const fetchRatings =
    async () => {

      try {

        const response =
          await axios.get(

            "http://localhost:5000/api/ratings"

          );

        setRatings(
          response.data
        );

        setLoading(false);

      }

      catch (error) {

        toast.error(
          "Error Fetching Ratings"
        );

      }

    };


  // =========================
  // AUTO SAMPLE RATINGS
  // =========================

  const addSampleRatings =
    async () => {

      try {

        const existingRatings =
          await axios.get(

            "http://localhost:5000/api/ratings"

          );

        if (
          existingRatings.data.length > 0
        ) {
          return;
        }

        for (
          let item of sampleRatings
        ) {

          await axios.post(

            "http://localhost:5000/api/ratings",

            item

          );

        }

        fetchRatings();

      }

      catch (error) {

        console.log(error);

      }

    };


  useEffect(() => {

    fetchRatings();

    addSampleRatings();

  }, []);


  // =========================
  // ADD / UPDATE
  // =========================

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        if (editId) {

          await axios.put(

            `http://localhost:5000/api/ratings/${editId}`,

            {
              storeName,
              userName,
              rating,
            }

          );

          toast.success(
            "Rating Updated"
          );

          setEditId(null);

        }

        else {

          await axios.post(

            "http://localhost:5000/api/ratings",

            {
              storeName,
              userName,
              rating,
            }

          );

          toast.success(
            "Rating Added"
          );

        }

        setStoreName("");
        setUserName("");
        setRating("");

        fetchRatings();

      }

      catch (error) {

        toast.error(
          "Error"
        );

      }

    };


  // =========================
  // DELETE
  // =========================

  const deleteRating =
    async (id) => {

      await axios.delete(

        `http://localhost:5000/api/ratings/${id}`

      );

      toast.success(
        "Rating Deleted"
      );

      fetchRatings();

    };


  // =========================
  // EDIT
  // =========================

  const editRating =
    (item) => {

      setEditId(item._id);

      setStoreName(
        item.storeName
      );

      setUserName(
        item.userName
      );

      setRating(
        item.rating
      );

    };


  // =========================
  // LOGOUT
  // =========================

  const handleLogout =
    () => {

      localStorage.removeItem(
        "user"
      );

      navigate("/login");

    };


  return (

    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#1da1f2,#4b5cff)",
      }}
    >

      {/* SIDEBAR */}

      <div
        style={{
          width: "260px",
          background: "#000d4d",
          color: "white",
          padding: "25px",
          display: "flex",
          flexDirection: "column",
        }}
      >

        <h1
          style={{
            marginBottom: "50px",
          }}
        >
          ⭐ Store Rating
        </h1>

        <div
          style={menuStyle}
          onClick={() =>
            navigate("/dashboard")
          }
        >
          Dashboard
        </div>

        <div
          style={menuStyle}
          onClick={() =>
            navigate("/stores")
          }
        >
          🏪 Stores
        </div>

        <div style={activeMenu}>
          ⭐ Ratings
        </div>

        <button
          onClick={handleLogout}
          style={logoutBtn}
        >

          <FaSignOutAlt />

          {" "}Logout

        </button>

      </div>


      {/* MAIN */}

      <div
        style={{
          flex: 1,
          padding: "30px",
        }}
      >

        <h1
          style={{
            color: "white",
            fontSize: "48px",
            marginBottom: "25px",
          }}
        >

          ⭐ Ratings Management

        </h1>


        {/* SEARCH */}

        <input
          type="text"
          placeholder="Search Ratings..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }

          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "25px",
            borderRadius: "14px",
            border: "none",
            fontSize: "16px",
          }}
        />


        {/* FORM */}

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "25px",
            marginBottom: "30px",
          }}
        >

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Store Name"
              value={storeName}
              onChange={(e) =>
                setStoreName(
                  e.target.value
                )
              }
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="User Name"
              value={userName}
              onChange={(e) =>
                setUserName(
                  e.target.value
                )
              }
              required
              style={inputStyle}
            />

            <input
              type="number"
              placeholder="Rating"
              value={rating}
              onChange={(e) =>
                setRating(
                  e.target.value
                )
              }
              required
              style={inputStyle}
            />

            <button
              type="submit"
              style={submitBtn}
            >

              <FaPlus />

              {" "}

              {
                editId
                  ? "Update Rating"
                  : "Add Rating"
              }

            </button>

          </form>

        </div>


        {/* LOADING */}

        {
          loading && (

            <h2
              style={{
                color: "white",
                marginBottom: "20px",
              }}
            >

              Loading Ratings...

            </h2>

          )
        }


        {/* EMPTY STATE */}

        {
          !loading &&
          ratings.length === 0 && (

            <h2
              style={{
                color: "white",
              }}
            >

              No Ratings Found

            </h2>

          )
        }


        {/* RATING CARDS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(300px,1fr))",

            gap: "25px",
          }}
        >

          {
            ratings

            .filter((item) =>

              item.storeName
                .toLowerCase()

                .includes(
                  search.toLowerCase()
                )

            )

            .map((item) => (

              <div
                key={item._id}
                style={ratingCard}
              >

                <h2>
                  {item.storeName}
                </h2>

                <p>
                  👤 {item.userName}
                </p>

                <p>
                  ⭐ {item.rating}
                </p>

              </div>

            ))
          }

        </div>

      </div>

    </div>

  );

}


// =========================
// STYLES
// =========================

const menuStyle = {
  padding: "16px",
  borderRadius: "14px",
  marginBottom: "15px",
  cursor: "pointer",
  fontSize: "18px",
};

const activeMenu = {
  ...menuStyle,
  background:
    "linear-gradient(to right,#005bea,#00c6fb)",
};

const logoutBtn = {
  marginTop: "auto",
  padding: "15px",
  border: "none",
  borderRadius: "14px",
  background:
    "linear-gradient(to right,#ff416c,#ff4b2b)",
  color: "white",
  fontSize: "18px",
  cursor: "pointer",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  fontSize: "16px",
};

const submitBtn = {
  width: "100%",
  padding: "15px",
  border: "none",
  borderRadius: "14px",
  background:
    "linear-gradient(to right,#005bea,#00c6fb)",
  color: "white",
  fontSize: "18px",
  cursor: "pointer",
};

const ratingCard = {
  background: "white",
  padding: "25px",
  borderRadius: "20px",
};

export default Ratings;
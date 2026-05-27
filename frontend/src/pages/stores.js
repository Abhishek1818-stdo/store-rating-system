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
  FaStore,
  FaSignOutAlt,
  FaEdit,
  FaTrash,
  FaPlus,
} from "react-icons/fa";


// =========================
// SAMPLE STORES
// =========================

const sampleStores = [

  {
    name: "Reliance Mart",
    owner: "Rahul",
    rating: 4,
    status: "Active",
  },

  {
    name: "Dmart",
    owner: "Arjun",
    rating: 5,
    status: "Active",
  },

  {
    name: "More Supermarket",
    owner: "Kiran",
    rating: 3,
    status: "Inactive",
  },

  {
    name: "Fresh Choice",
    owner: "Vikram",
    rating: 4,
    status: "Active",
  },

  {
    name: "Mega Mart",
    owner: "Rakesh",
    rating: 5,
    status: "Active",
  },

];


function Stores() {

  const navigate =
    useNavigate();

  const [stores, setStores] =
    useState([]);

  const [loading,
    setLoading
  ] = useState(true);

  const [search,
    setSearch
  ] = useState("");

  const [name, setName] =
    useState("");

  const [owner, setOwner] =
    useState("");

  const [rating, setRating] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [editId, setEditId] =
    useState(null);


  // =========================
  // FETCH STORES
  // =========================

  const fetchStores =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5000/api/stores"
          );

        setStores(response.data);

        setLoading(false);

      }

      catch (error) {

        toast.error(
          "Error Fetching Stores"
        );

      }

    };


  // =========================
  // SAMPLE STORES
  // =========================

  const addSampleStores =
    async () => {

      try {

        const existingStores =
          await axios.get(

            "http://localhost:5000/api/stores"

          );

        if (
          existingStores.data.length > 0
        ) {
          return;
        }

        for (
          let store of sampleStores
        ) {

          await axios.post(

            "http://localhost:5000/api/stores",

            store

          );

        }

        fetchStores();

      }

      catch (error) {

        console.log(error);

      }

    };


  useEffect(() => {

    fetchStores();

    addSampleStores();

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

            `http://localhost:5000/api/stores/${editId}`,

            {
              name,
              owner,
              rating,
              status,
            }

          );

          toast.success(
            "Store Updated"
          );

          setEditId(null);

        }

        else {

          await axios.post(

            "http://localhost:5000/api/stores",

            {
              name,
              owner,
              rating,
              status,
            }

          );

          toast.success(
            "Store Added"
          );

        }

        setName("");
        setOwner("");
        setRating("");
        setStatus("");

        fetchStores();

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

  const deleteStore =
    async (id) => {

      await axios.delete(

        `http://localhost:5000/api/stores/${id}`

      );

      toast.success(
        "Store Deleted"
      );

      fetchStores();

    };


  // =========================
  // EDIT
  // =========================

  const editStore =
    (store) => {

      setEditId(store._id);

      setName(store.name);

      setOwner(store.owner);

      setRating(store.rating);

      setStatus(store.status);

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

        <div style={activeMenu}>
          🏪 Stores
        </div>

        <div
          style={menuStyle}
          onClick={() =>
            navigate("/ratings")
          }
        >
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

          🏪 Stores Management

        </h1>


        {/* SEARCH */}

        <input
          type="text"
          placeholder="Search Store..."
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
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Owner Name"
              value={owner}
              onChange={(e) =>
                setOwner(e.target.value)
              }
              required
              style={inputStyle}
            />

            <input
              type="number"
              placeholder="Rating"
              value={rating}
              onChange={(e) =>
                setRating(e.target.value)
              }
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Status"
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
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
                  ? "Update Store"
                  : "Add Store"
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

              Loading Stores...

            </h2>

          )
        }


        {/* EMPTY STATE */}

        {
          !loading &&
          stores.length === 0 && (

            <h2
              style={{
                color: "white",
              }}
            >

              No Stores Found

            </h2>

          )
        }


        {/* STORE CARDS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(300px,1fr))",

            gap: "25px",
          }}
        >

          {
            stores

            .filter((store) =>

              store.name
                .toLowerCase()

                .includes(
                  search.toLowerCase()
                )

            )

            .map((store) => (

              <div
                key={store._id}
                style={storeCard}
              >

                <h2>
                  {store.name}
                </h2>

                <p>
                  👤 {store.owner}
                </p>

                <p>
                  ⭐ {store.rating}
                </p>

                <p>
                  📌 {store.status}
                </p>

                <div
                  style={{
                    marginTop: "20px",
                    display: "flex",
                    gap: "10px",
                  }}
                >

                  <button
                    onClick={() =>
                      editStore(store)
                    }
                    style={editBtn}
                  >

                    <FaEdit />

                    {" "}Edit

                  </button>

                  <button
                    onClick={() =>
                      deleteStore(store._id)
                    }
                    style={deleteBtn}
                  >

                    <FaTrash />

                    {" "}Delete

                  </button>

                </div>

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

const storeCard = {
  background: "white",
  padding: "25px",
  borderRadius: "20px",
};

const editBtn = {
  flex: 1,
  padding: "12px",
  border: "none",
  borderRadius: "10px",
  background: "orange",
  color: "white",
  cursor: "pointer",
};

const deleteBtn = {
  flex: 1,
  padding: "12px",
  border: "none",
  borderRadius: "10px",
  background: "red",
  color: "white",
  cursor: "pointer",
};

export default Stores;
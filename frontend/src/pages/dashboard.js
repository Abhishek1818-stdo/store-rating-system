import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  FaStore,
  FaStar,
  FaUsers,
  FaChartBar,
  FaSignOutAlt,
  FaBars,
  FaBell,
  FaClock,
  FaCalendarAlt,
  FaTrophy,
} from "react-icons/fa";

import {
  useNavigate,
} from "react-router-dom";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


function Dashboard() {

  const navigate =
    useNavigate();

  // =========================
  // STATES
  // =========================

  const [totalStores,
    setTotalStores
  ] = useState(0);

  const [totalRatings,
    setTotalRatings
  ] = useState(0);

  const [totalUsers,
    setTotalUsers
  ] = useState(0);


  // =========================
  // FETCH ANALYTICS
  // =========================

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics =
    async () => {

      try {

        // STORES

        const storesResponse =
          await axios.get(

            "http://localhost:5000/api/stores"

          );

        setTotalStores(

          storesResponse.data.length

        );


        // RATINGS

        const ratingsResponse =
          await axios.get(

            "http://localhost:5000/api/ratings"

          );

        setTotalRatings(

          ratingsResponse.data.length

        );


        // USERS

        const usersResponse =
          await axios.get(

            "http://localhost:5000/api/users"

          );

        setTotalUsers(

          usersResponse.data.length

        );

      }

      catch (error) {

        console.log(error);

      }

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


  // =========================
  // GRAPH DATA
  // =========================

  const analyticsData = [

    {
      month: "Jan",
      ratings: 35,
    },

    {
      month: "Feb",
      ratings: 65,
    },

    {
      month: "Mar",
      ratings: 82,
    },

    {
      month: "Apr",
      ratings: 58,
    },

    {
      month: "May",
      ratings: 94,
    },

  ];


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
          width: "270px",
          background: "#000d4d",
          color: "white",
          display: "flex",
          flexDirection: "column",
          padding: "25px",
        }}
      >

        {/* LOGO */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "50px",
          }}
        >

          <div
            style={{
              width: "55px",
              height: "55px",
              borderRadius: "15px",
              background:
                "linear-gradient(to right,#4facfe,#00f2fe)",

              display: "flex",
              justifyContent: "center",
              alignItems: "center",

              fontSize: "28px",

              marginRight: "15px",
            }}
          >

            ⭐

          </div>

          <div>

            <h2
              style={{
                fontSize: "34px",
              }}
            >
              Store Rating
            </h2>

            <p
              style={{
                color: "#ccc",
              }}
            >
              Admin Panel
            </p>

          </div>

        </div>


        {/* MENU */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >

          <div style={activeMenuStyle}>
            🏠 Dashboard
          </div>

          <div
            style={menuStyle}
            onClick={() =>
              navigate("/stores")
            }
          >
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

        </div>


        {/* LOGOUT */}

        <button
          onClick={handleLogout}
          style={{
            marginTop: "auto",
            padding: "16px",
            border: "none",
            borderRadius: "14px",
            background:
              "linear-gradient(to right,#ff416c,#ff4b2b)",

            color: "white",

            fontSize: "18px",

            cursor: "pointer",
          }}
        >

          <FaSignOutAlt />

          {" "}Logout

        </button>

      </div>


      {/* MAIN */}

      <div
        style={{
          flex: 1,
          padding: "25px",
        }}
      >

        {/* TOP BAR */}

        <div
          style={{
            background: "white",
            padding: "20px 30px",
            borderRadius: "20px",
            marginBottom: "30px",

            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",

            boxShadow:
              "0 5px 20px rgba(0,0,0,0.08)",
          }}
        >

          <FaBars
            size={28}
            color="#000d4d"
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "25px",
            }}
          >

            <FaBell
              size={24}
              color="#000d4d"
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >

              <div
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(to right,#005bea,#00c6fb)",

                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",

                  color: "white",

                  fontWeight: "bold",

                  fontSize: "20px",
                }}
              >

                A

              </div>

              <div>

                <h3>Admin</h3>

                <p
                  style={{
                    color: "gray",
                  }}
                >
                  Super Admin
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* WELCOME */}

        <div
          style={{
            marginBottom: "30px",
            color: "white",
          }}
        >

          <h1
            style={{
              fontSize: "52px",
              marginBottom: "10px",
            }}
          >

            Welcome Admin 👋

          </h1>

          <p
            style={{
              fontSize: "22px",
            }}
          >

            Real-time analytics dashboard

          </p>

        </div>


        {/* CARDS */}

        <div
          style={{
            display: "flex",
            gap: "25px",
            flexWrap: "wrap",
          }}
        >

          {/* STORES */}

          <div style={cardStyle}>

            <div style={blueIcon}>
              <FaStore />
            </div>

            <div>

              <h1 style={numberStyle}>
                {totalStores}
              </h1>

              <p style={labelStyle}>
                Total Stores
              </p>

            </div>

          </div>


          {/* RATINGS */}

          <div style={cardStyle}>

            <div style={greenIcon}>
              <FaStar />
            </div>

            <div>

              <h1 style={greenNumber}>
                {totalRatings}
              </h1>

              <p style={labelStyle}>
                Total Ratings
              </p>

            </div>

          </div>


          {/* USERS */}

          <div style={cardStyle}>

            <div style={orangeIcon}>
              <FaUsers />
            </div>

            <div>

              <h1 style={orangeNumber}>
                {totalUsers}
              </h1>

              <p style={labelStyle}>
                Active Users
              </p>

            </div>

          </div>

        </div>


        {/* GRAPH */}

        <div
          style={{
            background: "white",
            marginTop: "35px",
            padding: "30px",
            borderRadius: "25px",

            boxShadow:
              "0 5px 20px rgba(0,0,0,0.08)",
          }}
        >

          <h2
            style={{
              fontSize: "38px",
              color: "#000d4d",
              marginBottom: "25px",
            }}
          >

            Monthly Ratings Analytics 📈

          </h2>

          <ResponsiveContainer
            width="100%"
            height={400}
          >

            <BarChart
              data={analyticsData}
            >

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="ratings"
                fill="#0066ff"
                radius={[10,10,0,0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>

  );

}


// =========================
// STYLES
// =========================

const menuStyle = {

  padding: "18px 20px",

  borderRadius: "14px",

  cursor: "pointer",

  fontSize: "20px",

};

const activeMenuStyle = {

  ...menuStyle,

  background:
    "linear-gradient(to right,#005bea,#00c6fb)",

};

const cardStyle = {

  flex: "1",

  minWidth: "300px",

  background: "white",

  borderRadius: "25px",

  padding: "30px",

  display: "flex",

  alignItems: "center",

  gap: "20px",

  boxShadow:
    "0 5px 20px rgba(0,0,0,0.08)",

};

const blueIcon = {

  width: "85px",

  height: "85px",

  borderRadius: "50%",

  background:
    "linear-gradient(to right,#005bea,#00c6fb)",

  display: "flex",

  justifyContent: "center",

  alignItems: "center",

  color: "white",

  fontSize: "35px",

};

const greenIcon = {

  ...blueIcon,

  background:
    "linear-gradient(to right,#00c853,#64dd17)",

};

const orangeIcon = {

  ...blueIcon,

  background:
    "linear-gradient(to right,#ff9800,#ffc107)",

};

const numberStyle = {

  fontSize: "50px",

  color: "#005bea",

};

const greenNumber = {

  ...numberStyle,

  color: "#00c853",

};

const orangeNumber = {

  ...numberStyle,

  color: "#ff9800",

};

const labelStyle = {

  fontSize: "22px",

  color: "gray",

};

export default Dashboard;
const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const app = express();


// ===================================
// MIDDLEWARE
// ===================================

app.use(cors());

app.use(express.json());


// ===================================
// IMPORT ROUTES
// ===================================

const storeRoutes =
  require("./routes/stores");

const ratingRoutes =
  require("./routes/ratings");

const userRoutes =
  require("./routes/users");


// ===================================
// MONGODB CONNECTION
// ===================================

mongoose.connect(

  "mongodb://venkataabhisheknekkanti145_db_user:Asdfghjkl12%24@ac-lsohqqb-shard-00-00.bjgtsqy.mongodb.net:27017,ac-lsohqqb-shard-00-01.bjgtsqy.mongodb.net:27017,ac-lsohqqb-shard-00-02.bjgtsqy.mongodb.net:27017/store-rating-app?ssl=true&replicaSet=atlas-k4l0gy-shard-0&authSource=admin&retryWrites=true&w=majority"

)

.then(() => {

  console.log(
    "MongoDB Connected"
  );

})

.catch((error) => {

  console.log(
    "MongoDB Error:",
    error
  );

});


// ===================================
// API ROUTES
// ===================================

app.use(
  "/api/stores",
  storeRoutes
);

app.use(
  "/api/ratings",
  ratingRoutes
);

app.use(
  "/api/users",
  userRoutes
);


// ===================================
// TEST ROUTE
// ===================================

app.get("/", (req, res) => {

  res.send(
    "Backend Running Successfully"
  );

});


// ===================================
// SERVER
// ===================================

const PORT =  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});
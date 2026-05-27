const express =
  require("express");

const router =
  express.Router();

const bcrypt =
  require("bcryptjs");

const User =
  require("../models/User");


// =======================================
// REGISTER
// =======================================

router.post(

  "/register",

  async (req, res) => {

    try {

      const {
        name,
        email,
        password,
      } = req.body;

      // CHECK USER

      const existingUser =
        await User.findOne({
          email,
        });

      if (existingUser) {

        return res.status(400).json({

          message:
            "User already exists",

        });

      }

      // HASH PASSWORD

      const salt =
        await bcrypt.genSalt(10);

      const hashedPassword =
        await bcrypt.hash(

          password,

          salt

        );

      // CREATE USER

      const newUser =
        new User({

          name,

          email,

          password:
            hashedPassword,

        });

      await newUser.save();

      res.status(201).json({

        message:
          "Registration successful",

      });

    }

    catch (error) {

      res.status(500).json({

        message:
          error.message,

      });

    }

  }

);


// =======================================
// LOGIN
// =======================================

router.post(

  "/login",

  async (req, res) => {

    try {

      const {
        email,
        password,
      } = req.body;

      // FIND USER

      const user =
        await User.findOne({
          email,
        });

      if (!user) {

        return res.status(400).json({

          message:
            "User not found",

        });

      }

      // CHECK PASSWORD

      const isMatch =
        await bcrypt.compare(

          password,

          user.password

        );

      if (!isMatch) {

        return res.status(400).json({

          message:
            "Invalid password",

        });

      }

      res.status(200).json({

        message:
          "Login successful",

        user,

      });

    }

    catch (error) {

      res.status(500).json({

        message:
          error.message,

      });

    }

  }

);


// =======================================
// RESET PASSWORD
// =======================================

router.put(

  "/reset-password",

  async (req, res) => {

    try {

      const {
        email,
        newPassword,
      } = req.body;

      // FIND USER

      const user =
        await User.findOne({
          email,
        });

      if (!user) {

        return res.status(404).json({

          message:
            "User not found",

        });

      }

      // HASH NEW PASSWORD

      const salt =
        await bcrypt.genSalt(10);

      const hashedPassword =
        await bcrypt.hash(

          newPassword,

          salt

        );

      // UPDATE PASSWORD

      user.password =
        hashedPassword;

      await user.save();

      res.status(200).json({

        message:
          "Password reset successful",

      });

    }

    catch (error) {

      res.status(500).json({

        message:
          error.message,

      });

    }

  }

);


module.exports = router;
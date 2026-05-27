const express = require("express");

const router = express.Router();

const Rating =
require("../models/Ratings");


// ===================================
// GET ALL RATINGS
// ===================================

router.get("/", async (req, res) => {

  try {

    const ratings =
      await Rating.find();

    res.json(ratings);

  } catch (error) {

    res.status(500).json({

      message:
        error.message,

    });

  }

});


// ===================================
// ADD RATING
// ===================================

router.post("/", async (req, res) => {

  try {

    const newRating =
      new Rating({

        storeName:
          req.body.storeName,

        userName:
          req.body.userName,

        rating:
          req.body.rating,

      });

    const savedRating =
      await newRating.save();

    res.json(savedRating);

  } catch (error) {

    res.status(500).json({

      message:
        error.message,

    });

  }

});


// ===================================
// UPDATE RATING
// ===================================

router.put("/:id", async (req, res) => {

  try {

    const updatedRating =
      await Rating.findByIdAndUpdate(

        req.params.id,

        {

          storeName:
            req.body.storeName,

          userName:
            req.body.userName,

          rating:
            req.body.rating,

        },

        {

          new: true,

        }

      );

    res.json(updatedRating);

  } catch (error) {

    res.status(500).json({

      message:
        error.message,

    });

  }

});


// ===================================
// DELETE RATING
// ===================================

router.delete("/:id", async (req, res) => {

  try {

    await Rating.findByIdAndDelete(
      req.params.id
    );

    res.json({

      message:
        "Rating Deleted Successfully",

    });

  } catch (error) {

    res.status(500).json({

      message:
        error.message,

    });

  }

});


module.exports = router;
const express = require("express");

const router = express.Router();

const Store = require("../models/Store");


// ===================================
// GET ALL STORES
// ===================================

router.get("/", async (req, res) => {

  try {

    const stores =
      await Store.find();

    res.json(stores);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});


// ===================================
// ADD STORE
// ===================================

router.post("/", async (req, res) => {

  try {

    const newStore =
      new Store({

        name:
          req.body.name,

        owner:
          req.body.owner,

        rating:
          req.body.rating,

        status:
          req.body.status ||
          "Active",

      });

    const savedStore =
      await newStore.save();

    res.json(savedStore);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});


// ===================================
// UPDATE STORE
// ===================================

router.put("/:id", async (req, res) => {

  try {

    const updatedStore =
      await Store.findByIdAndUpdate(

        req.params.id,

        {

          name:
            req.body.name,

          owner:
            req.body.owner,

          rating:
            req.body.rating,

          status:
            req.body.status,

        },

        {
          new: true,
        }

      );

    res.json(updatedStore);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});


// ===================================
// DELETE STORE
// ===================================

router.delete("/:id", async (req, res) => {

  try {

    await Store.findByIdAndDelete(
      req.params.id
    );

    res.json({

      message:
        "Store Deleted Successfully",

    });

  } catch (error) {

    res.status(500).json({

      message:
        error.message,

    });

  }

});


module.exports = router;
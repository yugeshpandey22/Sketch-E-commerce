const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");
const upload = require("../config/multer-config"); // multer config include karo

// POST /owners/create (development mode)
if (process.env.NODE_ENV === "development") {
  router.post("/create", upload.single("image"), async function (req, res) {
    try {
      const ownerData = {
        fullname: req.body.fullname,
        email: req.body.email,
        password: req.body.password,
        gstin: req.body.gstin,
      };

      // Agar image aayi hai
      if (req.file) {
        ownerData.image = {
          data: req.file.buffer,
          contentType: req.file.mimetype,
        };
      }

      const owner = await ownerModel.create(ownerData);

      res.render("createproducts", {
        success: ["Owner created successfully!"],
        error: []
      });
    } catch (err) {
      console.error(err);
      res.render("createproducts", {
        success: [],
        error: ["Error creating owner"]
      });
    }
  });
}

// GET /owners/admin
router.get("/admin", function (req, res) {
  res.render("createproducts", {
    success: [],
    error: []
  });
});

// 🔹 GET /owners/edit/:id → edit form render karega
router.get("/edit/:id", async (req, res) => {
  try {
    const owner = await ownerModel.findById(req.params.id);
    if (!owner) {
      return res.status(404).send("Owner not found");
    }
    res.render("editowner", { owner, success: [], error: [] });
  } catch (err) {
    res.status(500).send("Error loading edit form");
  }
});

// 🔹 POST /owners/edit/:id → owner update karega
router.post("/edit/:id", upload.single("image"), async (req, res) => {
  try {
    const owner = await ownerModel.findById(req.params.id);
    if (!owner) {
      return res.status(404).send("Owner not found");
    }

    // fields update karo
    owner.fullname = req.body.fullname || owner.fullname;
    owner.email = req.body.email || owner.email;
    owner.password = req.body.password || owner.password;
    owner.gstin = req.body.gstin || owner.gstin;

    // agar naya image upload hua hai
    if (req.file) {
      owner.image = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    await owner.save();

    res.render("editowner", {
      owner,
      success: ["Owner updated successfully!"],
      error: []
    });
  } catch (err) {
    console.error(err);
    res.render("editowner", {
      owner: {},
      success: [],
      error: ["Error updating owner"]
    });
  }
});

module.exports = router;

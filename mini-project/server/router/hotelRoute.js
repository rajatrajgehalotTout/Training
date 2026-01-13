import express from "express";
import Property from "../models/properties.js";
const router = express.Router();
router.route("/:num").get(getHotels);

router.route("/details/:slug").get(getHotelDetails);

function getHotelDetails(req, res) {
  const slug = req.params.slug;
  Property.findOne({ slug })
    .then((property) => {
      res.json(property);
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
}

function getHotels(req, res) {
  const num = req.params.num;
  Property.find({ status: "active", propertyType: "hotel" })
    .limit(num)
    .then((properties) => {
      res.json(properties);
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
}

export default router;

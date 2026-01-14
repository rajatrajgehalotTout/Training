import express from "express";
import Property from "../models/properties.js";
const router = express.Router();

router.route("/search").get(searchByDestination);
router.route("/details/:slug").get(getHotelDetails);
router.route("/:num").get(getHotels);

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

function searchByDestination(req, res) {
  const destination = req.query.destination;

  Property.find({
    status: "active",
    propertyType: "hotel",
    $or: [
      { "location.city": { $regex: destination, $options: "i" } },
      { "location.state": { $regex: destination, $options: "i" } },
      { "location.country": { $regex: destination, $options: "i" } },
    ],
  })
    .then((properties) => res.json(properties))
    .catch((err) => res.status(500).json({ message: err.message }));
}

export default router;

import express from "express";
import properties from "../models/properties.js";

const router = express.Router();

function getApartments(req, res) {
  const num = req.params.num;
  properties
    .find({ status: "active", propertyType: "apartment" })
    .limit(num)
    .then((properties) => {
      res.json(properties);
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
}

router.route("/:num").get(getApartments);

export default router;

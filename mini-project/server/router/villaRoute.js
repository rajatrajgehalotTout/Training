import express from "express";
import Property from "../models/properties.js";
const router = express.Router();
router.route("/:num").get(getVillas);
function getVillas(req, res) {
  const num = req.params.num;
  Property.find({ status: "active", propertyType: "villa" })
    .limit(num)
    .then((properties) => {
      res.json(properties);
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
}
export default router;

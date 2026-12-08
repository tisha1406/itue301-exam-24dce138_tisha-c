
const express = require("express");
const router = express.Router();

const {
  bookParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus,
} = require("../controllers/parcelController");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateParcel = require("../middleware/validateParcel");

// Customer: Book a parcel
router.post(
  "/",
  authGuard,
  authorize("customer"),
  validateParcel,
  bookParcel
);

// Customer: Get their own parcels
router.get(
  "/my",
  authGuard,
  authorize("customer"),
  getMyParcels
);

// Customer: Cancel their own parcel
router.patch(
  "/:id/cancel",
  authGuard,
  authorize("customer"),
  cancelParcel
);

// Agent: Update parcel delivery status
router.patch(
  "/:id/status",
  authGuard,
  authorize("agent"),
  updateParcelStatus
);

module.exports = router;

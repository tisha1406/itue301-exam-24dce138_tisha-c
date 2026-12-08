
const Parcel = require("../models/Parcel");
const Hub = require("../models/Hub");
const Customer = require("../models/Customer");
const parcelEvents = require("../events/parcelEvents");

// Calculate parcel delivery charge
const calculateCharge = (weightKg, serviceType) => {
  let charge = 50 + 20 * weightKg;

  if (serviceType === "express") {
    charge = charge * 1.5;
  }

  return Math.round(charge);
};

// Book a new parcel
const bookParcel = async (req, res, next) => {
  try {
    const {
      originHubId,
      destinationCity,
      weightKg,
      serviceType,
    } = req.body;

    // Check whether origin hub exists and is operational
    const hub = await Hub.findById(originHubId);

    if (!hub || !hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: "Origin hub does not exist or is not operational",
      });
    }

    // Get customer email for notification
    const customer = await Customer.findById(req.user.id).select("email");

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    // Calculate charge on the server
    const charge = calculateCharge(weightKg, serviceType);

    // Generate unique tracking ID
    const trackingId =
      "SP" + Date.now() + Math.floor(100 + Math.random() * 900);

    // Save parcel in MongoDB
    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId,
      destinationCity,
      weightKg,
      serviceType,
      charge,
    });

    // Emit background notification event
    parcelEvents.emit("parcel-booked", {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      customerEmail: customer.email,
    });

    // Respond immediately without waiting for notification
    res.status(201).json({
      success: true,
      message: "Parcel booked successfully",
      parcel,
    });
  } catch (error) {
    next(error);
  }
};

// Get parcels belonging to logged-in customer
const getMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({
      customerId: req.user.id,
    })
      .populate("originHubId", "name city")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: parcels.length,
      parcels,
    });
  } catch (error) {
    next(error);
  }
};

// Cancel a parcel
const cancelParcel = async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found",
      });
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel another customer's parcel",
      });
    }

    if (parcel.status !== "booked") {
      return res.status(400).json({
        success: false,
        message: "Only booked parcels can be cancelled",
      });
    }

    parcel.status = "cancelled";
    await parcel.save();

    res.status(200).json({
      success: true,
      message: "Parcel cancelled successfully",
      parcel,
    });
  } catch (error) {
    next(error);
  }
};

// Update parcel status by agent
const updateParcelStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const parcel = await Parcel.findById(req.params.id);

    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: "Parcel not found",
      });
    }

    const statusFlow = {
      booked: "in-transit",
      "in-transit": "out-for-delivery",
      "out-for-delivery": "delivered",
    };

    if (statusFlow[parcel.status] !== status) {
      return res.status(400).json({
        success: false,
        message: "Invalid status transition",
      });
    }

    parcel.status = status;
    await parcel.save();

    res.status(200).json({
      success: true,
      message: "Parcel status updated successfully",
      parcel,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  bookParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus,
};

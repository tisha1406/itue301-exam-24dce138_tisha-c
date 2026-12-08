
const Hub = require("../models/Hub");
const cache = require("../config/cache");

// Get all hubs with caching
const getHubs = async (req, res, next) => {
  try {
    const cacheKey = "hubs:all";

    // Check cache first
    const cachedHubs = cache.get(cacheKey);

    if (cachedHubs) {
      res.set("X-Cache", "HIT");

      return res.status(200).json({
        success: true,
        count: cachedHubs.length,
        hubs: cachedHubs,
      });
    }

    // If cache is empty, fetch from MongoDB
    const hubs = await Hub.find().sort({ name: 1 });

    // Store result for 60 seconds
    cache.set(cacheKey, hubs);

    res.set("X-Cache", "MISS");

    res.status(200).json({
      success: true,
      count: hubs.length,
      hubs,
    });
  } catch (error) {
    next(error);
  }
};

// Update hub operational status
const updateHub = async (req, res, next) => {
  try {
    const { isOperational } = req.body;

    if (typeof isOperational !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isOperational must be a boolean",
      });
    }

    const hub = await Hub.findByIdAndUpdate(
      req.params.id,
      { isOperational },
      { new: true, runValidators: true }
    );

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: "Hub not found",
      });
    }

    // Invalidate cached hub data
    cache.del("hubs:all");

    res.status(200).json({
      success: true,
      message: "Hub updated successfully",
      hub,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHubs,
  updateHub,
};

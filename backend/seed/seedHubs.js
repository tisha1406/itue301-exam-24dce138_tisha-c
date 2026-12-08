
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Hub = require("../models/Hub");

dotenv.config();

const seedHubs = async () => {
  try {
    await connectDB();

    const hubs = [
      {
        name: "Vadodara Central Hub",
        city: "Vadodara",
        pincode: "390001",
        isOperational: true,
      },
      {
        name: "Ahmedabad Main Hub",
        city: "Ahmedabad",
        pincode: "380001",
        isOperational: true,
      },
      {
        name: "Surat Delivery Hub",
        city: "Surat",
        pincode: "395003",
        isOperational: false,
      },
    ];

    for (const hub of hubs) {
      await Hub.findOneAndUpdate(
        { name: hub.name },
        hub,
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log("3 sample hubs seeded successfully");

    process.exit(0);
  } catch (error) {
    console.error("Hub seeding failed:", error.message);
    process.exit(1);
  }
};

seedHubs();

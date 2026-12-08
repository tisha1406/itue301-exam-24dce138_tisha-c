
const parcelEvents = require("../events/parcelEvents");

// Listen for parcel booking events
parcelEvents.on("parcel-booked", async (data) => {
  try {
    console.log(
      `[NOTIFY] start - ${new Date().toISOString()} - Tracking ID: ${data.trackingId}`
    );

    // Simulate SMS notification taking 2 seconds
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(
      `[NOTIFY] done - ${new Date().toISOString()} - SMS sent to ${data.customerEmail} for parcel ${data.trackingId} going to ${data.destinationCity}`
    );
  } catch (error) {
    console.error("[NOTIFY] Error:", error.message);
  }
});

console.log("Parcel notification listener registered");


const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    origin: {
      type: String,
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },
    people: {
      type: Number,
      required: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    itinerary: {
      type: Object,
      default:null
    },
    packingList: {
      type: [String],
      default: []
    },
    travelTips: {
      type: [String],
      default: []
    },
    weatherForecast: {
      type:[Object],
      default: []
    },
    budgetBreakdown: {
      type: Object,
      default: {}
    },
    transportComparison: {
    type: [Object],
    default: []
    },
    replannedVersions: {
    type: [Object],
    default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trip", tripSchema);
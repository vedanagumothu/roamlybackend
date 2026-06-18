const mongoose = require("mongoose");

const connectDB = async () => {
    console.log("URI:", process.env.MONGO_URI);
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");
  } catch (error) {
    console.log("FULL ERROR:");
    console.log(error);
  }
};

module.exports = connectDB;
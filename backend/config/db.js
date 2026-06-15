const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected:", conn.connection.host);
    console.log("📦 DB NAME:", conn.connection.name); // IMPORTANT
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;
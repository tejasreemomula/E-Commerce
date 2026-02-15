const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://ecommerce:Tejasree_123@cluster0.53lgqwi.mongodb.net/"
    );
    console.log("MongoDB Atlas Connected");
  } catch (error) {
    console.error(error);
  }
};

module.exports = connectDB;

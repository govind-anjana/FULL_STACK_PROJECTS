import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    email: { type: String },
    password: { type: String },
  },
  {
    collection: "products",
  }
);

// Model name should match purpose

const product = mongoose.model("products", UserSchema);

export default product;

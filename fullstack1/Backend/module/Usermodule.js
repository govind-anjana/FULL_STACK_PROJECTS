import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
  },
  {
    collection: "products",
  }
);
const Products = mongoose.model("Products", UserSchema);

export default Products;

import mongoose from "mongoose";

const UserRegister = new mongoose.Schema(
  {
    name: { type: String, require: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, require: true },
  },
  { collection: "register" }
);

const register = mongoose.model("Register", UserRegister);

export default register;

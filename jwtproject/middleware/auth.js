import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const auth = (req, res, next) => {
  try {
    const bearerHeader = req.headers["authorization"];

    if (bearerHeader && bearerHeader.startsWith("Bearer ")) {
      const token = bearerHeader.split(" ")[1];

      const decodedUser = jwt.verify(token, process.env.JWT_SECRET);
      console.log(decodedUser);

      req.user = decodedUser;
      next();
    } else {
      return res
        .status(401)
        .json({ message: "No token provided or malformed header" });
    }
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

export default auth;

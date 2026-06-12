import { Schema, model } from "mongoose";
import { ROLES } from "../constant/model.constant.js";

const userSchema = new Schema(
  {
    name: {
      type: String,
      require: true,
      trim: true,
    },
    email: {
      type: String,
      require: true,
      trim: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
    },
    role: {
      type: String,
      enum: Object.values(ROLES),
      default: ROLES.SCORE,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    picture: {
      type: String,
      default: "https://px.pixxo.io/test/user.png",
    },
  },
  {
    timestamps: true,
  },
);

const UserModel = model("User", userSchema);

export default UserModel;

import mongoose from "mongoose";

const AuthSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// ⬇️ MODEL OLUŞTURULUYOR
const Auth = mongoose.model("Auth", AuthSchema);

// ⬇️ DEFAULT EXPORT ŞART
export default Auth;

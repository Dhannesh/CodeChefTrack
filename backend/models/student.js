import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    _id: { type: Number, required: true },
    roll: { type: Number, unique: true, required: true },
    name: String,
    branch: String,
    section: String,
    codechef: String,
    scores: {
      type: Map,
      of: Number,
    },
  },
  {
    timestamps: true,
  }
);
export default mongoose.model("Student", studentSchema);

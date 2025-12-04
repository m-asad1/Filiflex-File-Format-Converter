import mongoose from "mongoose";

const ConversionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // make sure this matches your User model
    required: true,
  },
  fromFormat: { type: String, required: true },
  toFormat: { type: String, required: true },
  fileName: { type: String, required: true },
  outputFile: { type: String },
  status: { type: String, default: "success" }, // success / failed
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Conversion || mongoose.model("Conversion", ConversionSchema);

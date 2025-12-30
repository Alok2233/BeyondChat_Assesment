import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  title: String,
  slug: { type: String, unique: true },
  originalUrl: String,
  originalContentHtml: String,
  originalContentText: String,
  isUpdated: { type: Boolean, default: false },
  updateVersion: { type: Number, default: 0 }
},{timestamps:true});

export default mongoose.model("Article", articleSchema);
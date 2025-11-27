import mongoose from "mongoose";

const ameriSchema = new mongoose.Schema({
  img: { type: String, default: "" },
  producto: { type: String, required: true },   
  marca: { type: String, default: "Ameri" },    
  precio: { type: Number, required: true },
  stock: { type: Number, required: true }
});

export default mongoose.model("Ameri", ameriSchema);

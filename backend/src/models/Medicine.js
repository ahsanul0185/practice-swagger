import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
  {
    // ─── REQUIRED FIELDS (3) ───────────────────────────────────────────────
    name: {
      type: String,
      required: [true, "Medicine name is required"],
      trim: true,
    },
    genericName: {
      type: String,
      required: [true, "Generic name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },

    // ─── OPTIONAL FIELDS (8) ──────────────────────────────────────────────
    category: {
      type: String,
      enum: [
        "Antibiotic",
        "Analgesic",
        "Antiviral",
        "Antifungal",
        "Antihistamine",
        "Antacid",
        "Vitamin",
        "Supplement",
        "Other",
      ],
      default: "Other",
    },
    manufacturer: {
      type: String,
      trim: true,
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, "Stock cannot be negative"],
    },
    expiryDate: {
      type: Date,
    },
    dosageForm: {
      type: String,
      enum: ["Tablet", "Capsule", "Syrup", "Injection", "Cream", "Drop", "Other"],
      default: "Tablet",
    },
    strength: {
      type: String, // e.g. "500mg", "10mg/5ml"
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    requiresPrescription: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

export default mongoose.model("Medicine", medicineSchema);
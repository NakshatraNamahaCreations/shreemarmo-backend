const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        categoryName: { type: String, required: true },
        subCategoryName: { type: String, required: true },

        productName: { type: String, required: true },
        price: { type: Number, required: true },
        description: { type: String, default: "" },

        marbleType: { type: String, default: "" },
        color: { type: String, default: "" },
        finish: { type: String, default: "" },
        thicknessMM: { type: Number, default: 0 },
        size: { type: String, default: "" },
        origin: { type: String, default: "" },
        application: { type: String, default: "" },

        productImages: { type: [String], required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);

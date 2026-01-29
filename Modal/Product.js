const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {

        MarbleName: { type: String, required: true },
        lenthincm: { type: Number, required: true },
        widthincm: { type: Number, required: true },
        noofslabs: { type: Number, required: true },
        description: { type: String, default: "" },


        productImages: { type: [String], required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);

const Product = require("../Modal/Product");

// ✅ CREATE
const createProduct = async (req, res) => {
    try {
        const { MarbleName, lenthincm, widthincm, noofslabs, description } = req.body;

        if (!MarbleName) return res.status(400).json({ message: "MarbleName is required" });
        if (lenthincm === undefined || lenthincm === "") return res.status(400).json({ message: "lenthincm is required" });
        if (widthincm === undefined || widthincm === "") return res.status(400).json({ message: "widthincm is required" });
        if (noofslabs === undefined || noofslabs === "") return res.status(400).json({ message: "noofslabs is required" });

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: "productImages are required" });
        }

        const imagePaths = req.files.map((f) => `/uploads/products/${f.filename}`);

        const data = await Product.create({
            MarbleName: MarbleName.trim(),
            lenthincm: Number(lenthincm),
            widthincm: Number(widthincm),
            noofslabs: Number(noofslabs),
            description: description || "",
            productImages: imagePaths,
        });

        return res.status(201).json({ message: "Product Created", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ✅ GET ALL
const getAllProducts = async (req, res) => {
    try {
        const data = await Product.find().sort({ createdAt: -1 });
        return res.status(200).json({ message: "Success", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ✅ GET BY ID
const getProductById = async (req, res) => {
    try {
        const data = await Product.findById(req.params.id);
        if (!data) return res.status(404).json({ message: "Product not found" });
        return res.status(200).json({ message: "Success", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ✅ UPDATE (images optional, keep old if not uploaded)
const updateProduct = async (req, res) => {
    try {
        const existing = await Product.findById(req.params.id);
        if (!existing) return res.status(404).json({ message: "Product not found" });

        let images = existing.productImages;
        if (req.files && req.files.length > 0) {
            images = req.files.map((f) => `/uploads/products/${f.filename}`);
        }

        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            {
                MarbleName: req.body.MarbleName ? req.body.MarbleName.trim() : existing.MarbleName,

                lenthincm:
                    req.body.lenthincm !== undefined && req.body.lenthincm !== ""
                        ? Number(req.body.lenthincm)
                        : existing.lenthincm,

                widthincm:
                    req.body.widthincm !== undefined && req.body.widthincm !== ""
                        ? Number(req.body.widthincm)
                        : existing.widthincm,

                noofslabs:
                    req.body.noofslabs !== undefined && req.body.noofslabs !== ""
                        ? Number(req.body.noofslabs)
                        : existing.noofslabs,

                description: req.body.description ?? existing.description,

                productImages: images,
            },
            { new: true }
        );

        return res.status(200).json({ message: "Product Updated", data: updated });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ✅ DELETE
const deleteProduct = async (req, res) => {
    try {
        const data = await Product.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "Product not found" });
        return res.status(200).json({ message: "Product Deleted", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
};

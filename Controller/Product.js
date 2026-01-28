const Product = require("../Modal/Product");

const createProduct = async (req, res) => {
    try {
        const {
            categoryName,
            subCategoryName,
            productName,
            price,
            description,
            marbleType,
            color,
            finish,
            thicknessMM,
            size,
            origin,
            application,
        } = req.body;

        if (!categoryName) return res.status(400).json({ message: "categoryName is required" });
        if (!subCategoryName) return res.status(400).json({ message: "subCategoryName is required" });
        if (!productName) return res.status(400).json({ message: "productName is required" });
        if (!price) return res.status(400).json({ message: "price is required" });

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: "productImages are required" });
        }

        const imagePaths = req.files.map((f) => `/uploads/products/${f.filename}`);

        const data = await Product.create({
            categoryName,
            subCategoryName,
            productName,
            price,
            description: description || "",
            marbleType: marbleType || "",
            color: color || "",
            finish: finish || "",
            thicknessMM: Number(thicknessMM || 0),
            size: size || "",
            origin: origin || "",
            application: application || "",
            productImages: imagePaths,
        });

        return res.status(201).json({ message: "Product Created", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const data = await Product.find().sort({ createdAt: -1 });
        return res.status(200).json({ message: "Success", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getProductById = async (req, res) => {
    try {
        const data = await Product.findById(req.params.id);
        if (!data) return res.status(404).json({ message: "Product not found" });
        return res.status(200).json({ message: "Success", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const existing = await Product.findById(req.params.id);
        if (!existing) return res.status(404).json({ message: "Product not found" });

        // ✅ If new images uploaded -> replace, else keep old
        let images = existing.productImages;
        if (req.files && req.files.length > 0) {
            images = req.files.map((f) => `/uploads/products/${f.filename}`);
        }

        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            {
                categoryName: req.body.categoryName || existing.categoryName,
                subCategoryName: req.body.subCategoryName || existing.subCategoryName,
                productName: req.body.productName || existing.productName,
                price: req.body.price || existing.price,
                description: req.body.description ?? existing.description,

                marbleType: req.body.marbleType ?? existing.marbleType,
                color: req.body.color ?? existing.color,
                finish: req.body.finish ?? existing.finish,
                thicknessMM:
                    req.body.thicknessMM !== undefined
                        ? Number(req.body.thicknessMM || 0)
                        : existing.thicknessMM,
                size: req.body.size ?? existing.size,
                origin: req.body.origin ?? existing.origin,
                application: req.body.application ?? existing.application,

                productImages: images,
            },
            { new: true }
        );

        return res.status(200).json({ message: "Product Updated", data: updated });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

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

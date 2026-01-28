const CategoryModal = require("../Modal/Category");
const fs = require("fs");
const path = require("path");

// ✅ CREATE
const createCategory = async (req, res) => {
    try {
        const { categoryName } = req.body;

        if (!categoryName) return res.status(400).json({ message: "categoryName is required" });
        if (!req.file) return res.status(400).json({ message: "categoryImage is required" });

        const imagePath = `/uploads/categories/${req.file.filename}`;

        const data = await CategoryModal.create({
            categoryName,
            categoryImage: imagePath,
        });

        return res.status(201).json({ message: "Created", data });
    } catch (error) {
        console.log("error", error)
        return res.status(500).json({ message: error.message });
    }
};


// ✅ UPDATE
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { categoryName } = req.body;

        const category = await CategoryModal.findById(id);
        if (!category) return res.status(404).json({ message: "Not found" });

        if (categoryName) category.categoryName = categoryName.trim();

        if (req.file) {
            // ✅ safer absolute file path
            if (category.categoryImage) {
                const oldPath = path.join(process.cwd(), category.categoryImage.replace(/^\//, ""));
                try {
                    if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
                } catch (e) { }
            }

            category.categoryImage = `/uploads/categories/${req.file.filename}`;
        }

        await category.save();
        return res.status(200).json({ message: "Updated", data: category });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


const getAllCategories = async (req, res) => {
    try {
        const data = await CategoryModal.find().sort({ createdAt: -1 });
        return res.status(200).json({ message: "Success", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ✅ DELETE
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await CategoryModal.findById(id);
        if (!category) return res.status(404).json({ message: "Not found" });

        if (category.categoryImage) {
            const imgPath = path.join(process.cwd(), category.categoryImage.replace(/^\//, ""));
            try {
                if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
            } catch (e) { }
        }

        await CategoryModal.findByIdAndDelete(id);
        return res.status(200).json({ message: "Deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { createCategory, updateCategory, deleteCategory, getAllCategories };

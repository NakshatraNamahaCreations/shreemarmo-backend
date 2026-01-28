const SubCategory = require("../Modal/Subcategory");

const createSubCategory = async (req, res) => {
    try {
        const { categoryId, categoryName, subCategoryName } = req.body;

        if (!categoryId) return res.status(400).json({ message: "categoryId is required" });
        if (!categoryName) return res.status(400).json({ message: "categoryName is required" });
        if (!subCategoryName) return res.status(400).json({ message: "subCategoryName is required" });
        if (!req.file) return res.status(400).json({ message: "subCategoryImage is required" });

        const imagePath = `/uploads/subcategories/${req.file.filename}`;

        const data = await SubCategory.create({
            categoryId,
            categoryName,
            subCategoryName,
            subCategoryImage: imagePath,
        });

        return res.status(201).json({ message: "Created", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getAllSubCategories = async (req, res) => {
    try {
        const data = await SubCategory.find().sort({ createdAt: -1 });
        return res.status(200).json({ message: "Success", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getSubCategoryById = async (req, res) => {
    try {
        const data = await SubCategory.findById(req.params.id);
        if (!data) return res.status(404).json({ message: "SubCategory not found" });

        return res.status(200).json({ message: "Success", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const updateSubCategory = async (req, res) => {
    try {
        const { categoryId, categoryName, subCategoryName } = req.body;

        const existing = await SubCategory.findById(req.params.id);
        if (!existing) return res.status(404).json({ message: "SubCategory not found" });

        let imagePath = existing.subCategoryImage;
        if (req.file) {
            imagePath = `/uploads/subcategories/${req.file.filename}`;
        }

        const updated = await SubCategory.findByIdAndUpdate(
            req.params.id,
            {
                categoryId: categoryId || existing.categoryId,
                categoryName: categoryName || existing.categoryName,
                subCategoryName: subCategoryName || existing.subCategoryName,
                subCategoryImage: imagePath,
            },
            { new: true }
        );

        return res.status(200).json({ message: "Updated", data: updated });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const deleteSubCategory = async (req, res) => {
    try {
        const data = await SubCategory.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "SubCategory not found" });

        return res.status(200).json({ message: "Deleted", data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createSubCategory,
    getAllSubCategories,
    getSubCategoryById,
    updateSubCategory,
    deleteSubCategory,
};

const express = require("express");
const multer = require("multer");
const path = require("path");

const {
    createSubCategory,
    getAllSubCategories,
    getSubCategoryById,
    updateSubCategory,
    deleteSubCategory,
} = require("../Controller/Subcategory");

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/subcategories"),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `subcat-${Date.now()}${ext}`);
    },
});

const upload = multer({ storage });

router.post("/create", upload.single("subCategoryImage"), createSubCategory);
router.get("/all", getAllSubCategories);
router.get("/getbyid/:id", getSubCategoryById);
router.put("/edit/:id", upload.single("subCategoryImage"), updateSubCategory);
router.delete("/delete/:id", deleteSubCategory);

module.exports = router;

// const express = require("express");
// const multer = require("multer");
// const path = require("path");

// const {
//     createProduct,
//     getAllProducts,
//     getProductById,
//     updateProduct,
//     deleteProduct,
// } = require("../Controller/Product");

// const router = express.Router();

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => cb(null, "uploads/products"),
//     filename: (req, file, cb) => {
//         const ext = path.extname(file.originalname);
//         cb(null, `prod-${Date.now()}${ext}`);
//     },
// });

// const upload = multer({ storage });

// router.post("/create", upload.array("productImages", 10), createProduct);
// router.get("/all", getAllProducts);
// router.get("/:id", getProductById);
// router.put("/edit/:id", upload.array("productImages", 10), updateProduct);
// router.delete("/delete/:id", deleteProduct);

// module.exports = router;


const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../Controller/Product");

const router = express.Router();

/** ✅ Ensure uploads folder exists */
const UPLOAD_DIR = path.join(__dirname, "..", "uploads", "products");
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

/** ✅ Multer storage */
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const safeName = file.originalname
            .replace(ext, "")
            .replace(/[^a-zA-Z0-9-_]/g, "")
            .slice(0, 40);

        cb(null, `prod-${Date.now()}-${safeName}${ext}`);
    },
});

/** ✅ Allow only images */
const fileFilter = (req, file, cb) => {
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (allowed.includes(file.mimetype)) return cb(null, true);
    cb(new Error("Only JPG, PNG, WEBP images are allowed"), false);
};

/** ✅ Increase size for high quality images (20MB each) */
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 20 * 1024 * 1024, // 20MB per file
        files: 10, // max 10 files
    },
});

/** ✅ Routes */
router.post("/create", upload.array("productImages", 10), createProduct);
router.get("/all", getAllProducts);
router.get("/:id", getProductById);
router.put("/edit/:id", upload.array("productImages", 10), updateProduct);
router.delete("/delete/:id", deleteProduct);

/** ✅ Multer error handler (important) */
router.use((err, req, res, next) => {
    // Multer built-in errors
    if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({
                success: false,
                message: "Image too large. Max allowed is 20MB per image.",
            });
        }
        if (err.code === "LIMIT_FILE_COUNT") {
            return res.status(400).json({
                success: false,
                message: "Too many images. Max allowed is 10 images.",
            });
        }
        return res.status(400).json({
            success: false,
            message: err.message,
        });
    }

    // Custom fileFilter error
    if (err) {
        return res.status(400).json({
            success: false,
            message: err.message || "Upload failed",
        });
    }

    next();
});

module.exports = router;

const User = require("../Modal/Admin");

// ✅ SIGNUP
exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name?.trim() || !email?.trim() || !password?.trim()) {
            return res.status(400).json({
                success: false,
                message: "name, email, password are required",
            });
        }

        const existing = await User.findOne({ email: email.toLowerCase().trim() });
        if (existing) {
            return res.status(409).json({
                success: false,
                message: "Email already exists",
            });
        }

        const user = await User.create({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: password.trim(), // ⚠️ plain text
        });

        return res.status(201).json({
            success: true,
            message: "Signup successful",
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (err) {
        console.error("signup error:", err);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};

// ✅ LOGIN
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email?.trim() || !password?.trim()) {
            return res.status(400).json({
                success: false,
                message: "email and password are required",
            });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // ✅ Simple password match (plain text)
        if (user.password !== password.trim()) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (err) {
        console.error("login error:", err);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");
require("dotenv").config();

const seedRootAdmin = async () => {
    try {
        await mongoose.connect(process.env.LOCAL_URL);

        const existingRoot = await Admin.findOne({ root: true });

        if (existingRoot) {
            console.log("Root Admin Already Exists!");
            console.log("Email:", existingRoot.email);
        }

        const hashedPassword = await bcrypt.hash(
            process.env.ROOT_ADMIN_PASSWORD,
            10,
        );

        const rootAdmin = new Admin({
            username: process.env.ROOT_ADMIN_USERNAME,
            email: process.env.ROOT_ADMIN_EMAIL,
            password: hashedPassword,
            root: true,
            status: "active",
        });

        await rootAdmin.save();

        console.log("Root Admin Created Successfully!");
        console.log("Email:", process.env.ROOT_ADMIN_EMAIL);
        console.log("Password:", process.env.ROOT_ADMIN_PASSWORD);
        console.log("Please Change Password After First Login!");
    } catch (error) {
        if (error.code === 11000) {

        } else {
            console.error("Error Seeding Root Admin:", error.message);
        }
    }
};

module.exports = { seedAdmin: seedRootAdmin };

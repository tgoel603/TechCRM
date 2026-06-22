 require("dotenv").config();
const { sequelize } = require("./config/db");
const Admin = require("./models/Admin");

const seedAdmin = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected");

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      where: { email: "admin@techcrm.com" },
    });

    if (existingAdmin) {
      console.log("❌ Admin already exists!");
      process.exit(0);
    }

    // Create admin
    const admin = await Admin.create({
      name: "Super Admin",
      email: "admin@techcrm.com",
      password: "admin123",
      role: "superadmin",
    });

    console.log("✅ Admin created successfully!");
    console.log("📧 Email: admin@techcrm.com");
    console.log("🔐 Password: admin123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
};

seedAdmin();
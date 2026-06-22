<<<<<<< HEAD
 const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDB, sequelize } = require("./config/db");

// Models import karo — saare ek saath
const Admin = require("./models/Admin");
const User = require("./models/User");
const Lawyer = require("./models/Lawyer");
const Lead = require("./models/Lead");
const Case = require("./models/Case");
const Appointment = require("./models/Appointment");
const Document = require("./models/Document");
const Invoice = require("./models/Invoice");

// Routes import karo
const adminAuthRoutes = require("./routes/admin/authRoutes");
const adminDashboardRoutes = require("./routes/admin/dashboardRoutes");
const adminUserRoutes = require("./routes/admin/userRoutes");
const adminLeadRoutes = require("./routes/admin/leadRoutes");
const adminCaseRoutes = require("./routes/admin/caseRoutes");
const adminLawyerRoutes = require("./routes/admin/lawyerRoutes");
const adminAppointmentRoutes = require("./routes/admin/appointmentRoutes");
const adminDocumentRoutes = require("./routes/admin/documentRoutes");
const adminBillingRoutes = require("./routes/admin/billingRoutes");
const adminReportRoutes = require("./routes/admin/reportRoutes");
const adminSettingsRoutes = require("./routes/admin/settingsRoutes");

const userAuthRoutes = require("./routes/user/authRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(cors());

require('dotenv').config();

const cors = require('cors');
const express = require('express');
const adminAuthRoutes = require('./admin/routes/authRoutes');
const userAuthRoutes = require('./user/routes/authRoutes');
const userClientRoutes = require('./user/routes/clientRoutes');

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

// DB Connect
connectDB();

// Table Associations
User.hasMany(Case, { foreignKey: "clientId" });
Case.belongsTo(User, { foreignKey: "clientId" });

Lawyer.hasMany(Case, { foreignKey: "lawyerId" });
Case.belongsTo(Lawyer, { foreignKey: "lawyerId" });

Lawyer.hasMany(Lead, { foreignKey: "assignedTo" });
Lead.belongsTo(Lawyer, { foreignKey: "assignedTo" });

User.hasMany(Appointment, { foreignKey: "clientId" });
Appointment.belongsTo(User, { foreignKey: "clientId" });

Lawyer.hasMany(Appointment, { foreignKey: "lawyerId" });
Appointment.belongsTo(Lawyer, { foreignKey: "lawyerId" });

Case.hasMany(Appointment, { foreignKey: "caseId" });
Appointment.belongsTo(Case, { foreignKey: "caseId" });

Case.hasMany(Document, { foreignKey: "caseId" });
Document.belongsTo(Case, { foreignKey: "caseId" });

User.hasMany(Invoice, { foreignKey: "clientId" });
Invoice.belongsTo(User, { foreignKey: "clientId" });

Case.hasMany(Invoice, { foreignKey: "caseId" });
Invoice.belongsTo(Case, { foreignKey: "caseId" });

// DB Sync — tables auto ban jayenge
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("✅ All Tables Synced!");
  })
  .catch((err) => {
    console.error("❌ Table Sync Failed:", err.message);
  });


// Routes
app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/users", adminUserRoutes);
app.use("/api/admin/leads", adminLeadRoutes);
app.use("/api/admin/cases", adminCaseRoutes);
app.use("/api/admin/lawyers", adminLawyerRoutes);
app.use("/api/admin/appointments", adminAppointmentRoutes);
app.use("/api/admin/documents", adminDocumentRoutes);
app.use("/api/admin/billing", adminBillingRoutes);
app.use("/api/admin/reports", adminReportRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);
app.use("/api/user/auth", userAuthRoutes);

// Test Route
app.get("/", (req, res) => {
  res.json({ message: "✅ TechCRM API Running!" });
});

// Server Start

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'techcrm-backend' });
});

app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/user/auth', userAuthRoutes);
app.use('/api/user/clients', userClientRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
const Admin = require("../../models/Admin");
const User = require("../../models/User");
const Lawyer = require("../../models/Lawyer");
const Lead = require("../../models/Lead");
const Case = require("../../models/Case");
const Appointment = require("../../models/Appointment");
const Invoice = require("../../models/Invoice");

// @desc    Dashboard Stats
// @route   GET /api/admin/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalCases,
      totalLeads,
      totalLawyers,
      totalAppointments,
      pendingInvoices,
    ] = await Promise.all([
      User.count(),
      Case.count(),
      Lead.count(),
      Lawyer.count(),
      Appointment.count(),
      Invoice.count({ where: { status: "pending" } }),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalCases,
        totalLeads,
        totalLawyers,
        totalAppointments,
        pendingInvoices,
      },
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = { getDashboardStats };
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Appointment = sequelize.define(
  "Appointment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    appointmentDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      defaultValue: 60,
    },
    status: {
      type: DataTypes.ENUM("scheduled", "completed", "cancelled", "rescheduled"),
      defaultValue: "scheduled",
    },
    type: {
      type: DataTypes.ENUM("consultation", "hearing", "meeting", "other"),
      defaultValue: "consultation",
    },
    clientId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Users",
        key: "id",
      },
    },
    lawyerId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Lawyers",
        key: "id",
      },
    },
    caseId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Cases",
        key: "id",
      },
    },
  },
  { timestamps: true }
);

module.exports = Appointment;
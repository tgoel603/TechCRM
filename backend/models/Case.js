const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Case = sequelize.define(
  "Case",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    caseNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    caseType: {
      type: DataTypes.ENUM(
        "civil",
        "criminal",
        "family",
        "corporate",
        "property",
        "labour",
        "other"
      ),
      defaultValue: "civil",
    },
    status: {
      type: DataTypes.ENUM(
        "open",
        "in_progress",
        "hearing",
        "closed",
        "won",
        "lost"
      ),
      defaultValue: "open",
    },
    priority: {
      type: DataTypes.ENUM("low", "medium", "high"),
      defaultValue: "medium",
    },
    filingDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    hearingDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    courtName: {
      type: DataTypes.STRING,
      allowNull: true,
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
  },
  { timestamps: true }
);

module.exports = Case;
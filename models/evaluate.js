'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Evaluate extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Evaluate.belongsTo(models.Upload, {
        as:"cv",
        foreignKey: "cvId"
      }),
      Evaluate.belongsTo(models.Upload, {
        as:"project",
        foreignKey: "projectId"
      })
    }
  }
  Evaluate.init({
    jobTitle: DataTypes.STRING,
    cvId: DataTypes.INTEGER,
    projectId: DataTypes.INTEGER,
    status: DataTypes.ENUM("queued", "processing", "complete"),
    cvMatchRate: DataTypes.FLOAT,
    cvFeedback: DataTypes.TEXT,
    projectScore: DataTypes.FLOAT,
    projectFeedback: DataTypes.TEXT,
    overallSummary: DataTypes.TEXT,
  }, {
    sequelize,
    modelName: 'Evaluate',
  });
  return Evaluate;
};
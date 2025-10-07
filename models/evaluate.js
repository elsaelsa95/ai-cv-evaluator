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
    status: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Evaluate',
  });
  return Evaluate;
};
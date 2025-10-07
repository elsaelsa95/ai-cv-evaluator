'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Upload extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Upload.hasOne(models.Evaluate, {
        as: "cv",
        foreignKeys: "cvId"
      })
      Upload.hasOne(models.Evaluate, {
        as: "project",
        foreignKeys: "projectId"
      })
    }
  }
  Upload.init({
    originalName: DataTypes.TEXT,
    mimeType: DataTypes.TEXT,
    size: DataTypes.INTEGER,
    path: DataTypes.TEXT,
    fieldName: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Upload',
  });
  return Upload;
};
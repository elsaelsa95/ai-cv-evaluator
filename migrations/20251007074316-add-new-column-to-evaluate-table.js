'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.addColumn("Evaluates", "cv_match_rate", {
      type: Sequelize.FLOAT,
    });
    await queryInterface.addColumn("Evaluates", "cv_feedback", {
      type: Sequelize.TEXT,
    });
    await queryInterface.addColumn("Evaluates", "project_score", {
      type: Sequelize.FLOAT,
    });
    await queryInterface.addColumn("Evaluates", "project_feedback", {
      type: Sequelize.TEXT,
    });
    await queryInterface.addColumn("Evaluates", "overall_summary", {
      type: Sequelize.TEXT,
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.removeColumn("Evaluates", "cv_match_rate");
    await queryInterface.removeColumn("Evaluates", "cv_feedback");
    await queryInterface.removeColumn("Evaluates", "project_score");
    await queryInterface.removeColumn("Evaluates", "project_feedback");
    await queryInterface.removeColumn("Evaluates", "overall_summary");
  }
};

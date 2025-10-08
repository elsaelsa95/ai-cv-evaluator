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
    await queryInterface.addColumn("Evaluates", "cvMatchRate", {
      type: Sequelize.FLOAT,
    });
    await queryInterface.addColumn("Evaluates", "cvFeedback", {
      type: Sequelize.TEXT,
    });
    await queryInterface.addColumn("Evaluates", "projectScore", {
      type: Sequelize.FLOAT,
    });
    await queryInterface.addColumn("Evaluates", "projectFeedback", {
      type: Sequelize.TEXT,
    });
    await queryInterface.addColumn("Evaluates", "overallSummary", {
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
    await queryInterface.removeColumn("Evaluates", "cvMatchRate");
    await queryInterface.removeColumn("Evaluates", "cvFeedback");
    await queryInterface.removeColumn("Evaluates", "projectScore");
    await queryInterface.removeColumn("Evaluates", "projectFeedback");
    await queryInterface.removeColumn("Evaluates", "overallSummary");
  }
};

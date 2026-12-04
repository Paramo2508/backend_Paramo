// IDEZAR leaves the crown diameter empty in 80 % of the trees (all of Parque Grande), and without it
// a tree cast no shadow and was not drawn in 3D. The missing crown is estimated as half the height,
// the median crown/height of the 33,618 trees that have both (2026-12-04), and marked as estimated
// (ADR-044). Trees without height stay without crown. Down puts the estimated crowns back to NULL.
const CROWN_PER_HEIGHT = 0.5;

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      ALTER TABLE trees ADD COLUMN crown_estimated boolean NOT NULL DEFAULT false;
      UPDATE trees
      SET crown_diameter_m = round((height_m * ${CROWN_PER_HEIGHT})::numeric, 1),
          crown_estimated = true
      WHERE crown_diameter_m IS NULL AND height_m > 0;
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`
      UPDATE trees SET crown_diameter_m = NULL WHERE crown_estimated;
      ALTER TABLE trees DROP COLUMN crown_estimated;
    `);
  }
};

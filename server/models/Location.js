const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  code: { type: String, required: true, unique: true },
  description: { type: String },
  floor: { type: String },
  capacity: { type: Number },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

/**
 * Seed the 5 default locations into MongoDB.
 * Uses ordered:false so duplicate-key errors on subsequent runs are ignored
 * without aborting the entire batch.
 */
locationSchema.statics.seedDefaults = async function () {
  try {
    await this.insertMany(
      [
        {
          name: 'Classroom 101',
          code: 'classroom_101',
          description: 'Main teaching room',
          floor: 'Ground',
          capacity: 40,
        },
        {
          name: 'Lab 202',
          code: 'lab_202',
          description: 'Chemistry laboratory',
          floor: 'First',
          capacity: 25,
        },
        {
          name: 'Library',
          code: 'library',
          description: 'Reading and study area',
          floor: 'Ground',
          capacity: 80,
        },
        {
          name: 'Office',
          code: 'office',
          description: 'Administrative office',
          floor: 'Second',
          capacity: 20,
        },
        {
          name: 'Workshop',
          code: 'workshop',
          description: 'Technical workshop',
          floor: 'Ground',
          capacity: 30,
        },
      ],
      { ordered: false }
    );
    console.log('Location seed complete.');
  } catch (err) {
    // E11000 duplicate key → locations already seeded; all other errors are real
    if (err.code !== 11000) {
      console.error(`Location.seedDefaults error: ${err.message}`);
    }
  }
};

module.exports = mongoose.model('Location', locationSchema);

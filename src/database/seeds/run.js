/**
 * Database Seeds Runner
 * 
 * This script runs seed data for development/testing
 * Usage: npm run seed
 */

const fs = require('fs');
const path = require('path');
const db = require('./index');
const logger = require('../config/logger');

const seedsDir = path.join(__dirname, 'seeds');

const runSeeds = async () => {
  try {
    logger.info('Starting database seeding...');

    // Get all seed files
    const files = fs.readdirSync(seedsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();

    for (const file of files) {
      const filePath = path.join(seedsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');

      logger.info(`Running seed: ${file}`);
      await db.query(sql);
      logger.info(`✓ Completed: ${file}`);
    }

    logger.info('All seeds completed successfully');
  } catch (error) {
    logger.error('Seeding failed:', error);
    process.exit(1);
  } finally {
    await db.pool.end();
  }
};

// Run seeds
runSeeds();

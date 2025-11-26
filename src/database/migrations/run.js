/**
 * Database Migrations Runner
 * 
 * This script runs all SQL migration files in order
 * Usage: npm run migrate
 */

const fs = require('fs');
const path = require('path');
const db = require('./index');
const logger = require('../config/logger');

const migrationsDir = path.join(__dirname, 'migrations');

const runMigrations = async () => {
  try {
    logger.info('Starting database migrations...');

    // Get all migration files
    const files = fs.readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();

    for (const file of files) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');

      logger.info(`Running migration: ${file}`);
      await db.query(sql);
      logger.info(`✓ Completed: ${file}`);
    }

    logger.info('All migrations completed successfully');
  } catch (error) {
    logger.error('Migration failed:', error);
    process.exit(1);
  } finally {
    await db.pool.end();
  }
};

// Run migrations
runMigrations();

import 'dotenv/config';
import { DataSource } from 'typeorm';
import dataSource from './src/typeorm.config';

async function runMigrations() {
  try {
    console.log('Initializing database connection...');
    await dataSource.initialize();
    console.log('Database connection initialized');

    console.log('Running migrations...');
    await dataSource.runMigrations();
    console.log('Migrations executed successfully!');

    await dataSource.destroy();
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

runMigrations();

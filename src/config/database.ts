import pgPromise from 'pg-promise';
import dotenv from 'dotenv';

dotenv.config();

const pgp = pgPromise();

const connectionString = process.env.DATABASE_URL || `postgres://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`;

export const db = pgp(connectionString);

export async function setupDatabase() {
  console.log('Connecting to database...');
  await db.none('SELECT 1');
  console.log('Database connection established.');

  // Create tables if not exists
  await db.none(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      fid INTEGER UNIQUE NOT NULL,
      username VARCHAR(255) NOT NULL,
      base_address VARCHAR(255) UNIQUE NOT NULL,
      is_verified BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.none(`
    CREATE TABLE IF NOT EXISTS badges (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      icon_url VARCHAR(500),
      required_score INTEGER NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.none(`
    CREATE TABLE IF NOT EXISTS badge_claims (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      badge_id INTEGER NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
      claimed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, badge_id)
    );
  `);

  await db.none(`
    CREATE TABLE IF NOT EXISTS transactions (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      amount NUMERIC(20, 18) NOT NULL,
      currency VARCHAR(10) DEFAULT 'ETH',
      status VARCHAR(50) DEFAULT 'pending',
      tx_hash VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed default badges
  const badgeCount = await db.one('SELECT COUNT(*) as count FROM badges');
  if (badgeCount.count === 0) {
    await db.none(
      'INSERT INTO badges (name, description, icon_url, required_score) VALUES ($1, $2, $3, $4)',
      ['Base Verified', 'Official Base Creator badge', 'https://example.com/badge.png', 100]
    );
  }

  console.log('Database schema initialized.');
}
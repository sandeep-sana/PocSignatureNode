/**
 * Seed admin and approver users. Run: node scripts/seedUsers.js
 * Requires MONGO_URI in .env (or set before running).
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../schema/user');

const USERS = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'approver', password: 'approver123', role: 'approver' },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  for (const u of USERS) {
    const existing = await User.findOne({ username: u.username });
    if (existing) {
      console.log(`User "${u.username}" already exists, skipping.`);
      continue;
    }
    const hash = await bcrypt.hash(u.password, 10);
    await User.create({ username: u.username, password: hash, role: u.role });
    console.log(`Created user: ${u.username} (${u.role})`);
  }
  await mongoose.disconnect();
  console.log('Done.');
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

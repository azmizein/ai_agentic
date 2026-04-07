const app = require('./app');
const sequelize = require('./database/db');
const seedDatabase = require('./utils/seedData');
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Database initialization
    await sequelize.authenticate();
    console.log('--- Database Connection Established Successfully ---');

    const args = process.argv.slice(2);
    // Sync models
    await sequelize.sync();

    // Auto-seed if database is empty or --seed flag is passed
    const companyCount = await require('./models/Company').count();
    if (companyCount === 0 || args.includes('--seed')) {
      console.log('--- Database is empty. Running Discovery Agent and Seeding... ---');
      await seedDatabase(true); 
    } else {
      console.log('--- Database contains data. Skipping auto-seed. ---');
    }

    app.listen(PORT, () => {
      console.log(`--- Server Running on http://localhost:${PORT} ---`);
    });
  } catch (error) {
    console.error('--- Unable to Connect to Database or Start Server:', error);
  }
}

startServer();

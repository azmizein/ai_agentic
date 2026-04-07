const Company = require('../models/Company');
const { analyzeCompany } = require('../services/aiService');
const { discoverCompanies } = require('../services/discoveryService'); // Import the dynamic discovery service
const sequelize = require('../database/db');

// Fallback companies if GitHub API fails
const fallbackCompanies = [
  { name: 'Stripe', website: 'https://stripe.com', description: 'Stripe is an online payments processor that provides APIs for companies to accept and manage online payments. It allows businesses to accept more than 135 currencies and dozen of localized payment methods.' },
  { name: 'Retool', website: 'https://retool.com', description: 'Retool is a low-code platform that allows developers to build internal software components. People use Retool to build admin panels, dashboards, and other tools that connect to any database or API.' },
  { name: 'Airtable', website: 'https://airtable.com', description: 'Airtable is a cloud-based software service that allows users to create relational databases and structure their data in a visually appealing way. It combines the features of a database with the ease of a spreadsheet.' },
  { name: 'Mistral AI', website: 'https://mistral.ai', description: 'Mistral AI is a French artificial intelligence company that develops large language models. It is focused on building open-weight models and specialized platforms for enterprises.' },
  { name: 'Figma', website: 'https://figma.com', description: 'Figma is a collaborative interface design tool that allows teams to design, prototype, and build in the browser. It helps design teams work together in real-time.' },
  { name: 'Supabase', website: 'https://supabase.com', description: 'Supabase is an open-source Firebase alternative. It provides companies with a platform that handles database, authentication, file storage, and edge functions, all built on top of Postgres.' },
  { name: 'Perplexity AI', website: 'https://perplexity.ai', description: 'Perplexity AI is an AI-powered conversational search engine that provides real-time information and citations. It is designed to be a search engine alternate using advanced LLMs.' },
  { name: 'Checkly', website: 'https://checklyhq.com', description: 'Checkly is a monitoring and testing platform for modern web apps. It combines synthetic monitoring with end-to-end testing, allowing developers to monitor APIs and frontend apps.' },
  { name: 'Postman', website: 'https://postman.com', description: 'Postman is an API platform for developers to design, build, test, and iterate their APIs. It simplifies each step of the API lifecycle and streamlines collaboration.' },
  { name: 'Vercel', website: 'https://vercel.com', description: 'Vercel is a platform for frontend developers, providing the speed and reliability of a CDN with the ease of deployment for frameworks like Next.js and React.' }
];

/**
 * Seeds the database with companies from the Discovery Agent (or fallback) 
 * and performs AI analysis for each.
 */
async function seedDatabase(shouldAnalyze = false) {
  try {
    await sequelize.sync({ force: true });
    console.log('--- Database Synced Successfully ---');

    // Discovery phase
    let listToSeed = await discoverCompanies();
    if (listToSeed.length === 0) {
      console.warn('--- Discovery Agent: Rate limit or API error. Falling back to local data. ---');
      listToSeed = fallbackCompanies;
    }

    for (const data of listToSeed) {
      let company = await Company.create({
        name: data.name,
        website: data.website,
        description: data.description
      });

      if (shouldAnalyze) {
        console.log(`Analyzing ${data.name}...`);
        const analysis = await analyzeCompany(data.name, data.description);
        
        await company.update({
          industry: analysis.industry,
          businessModel: analysis.business_model,
          summary: analysis.summary,
          useCase: analysis.potential_use_case,
          aiAnalyzed: true
        });
      }
    }

    console.log('--- Database Seeding Complete ---');
  } catch (error) {
    console.error('Seeding Error:', error);
  }
}

module.exports = seedDatabase;

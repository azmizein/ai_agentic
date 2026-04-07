const Company = require('../models/Company');
const { analyzeCompany } = require('../services/aiService');
const discoveryService = require('../services/discoveryService');

/**
 * Lists all companies with their AI insights.
 */
async function getAllCompanies(req, res) {
  try {
    const { refresh } = req.query;
    // Discover companies dynamically (using GitHub Public API)
    const discovered = await discoveryService.discoverCompanies(refresh === 'true');
    const list = await Company.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json({
      status: 'success',
      data: list
    });
  } catch (error) {
    console.error('List Error:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
}

/**
 * Gets full details for a single company by ID.
 */
async function getCompanyById(req, res) {
  try {
    const company = await Company.findByPk(req.params.id);
    if (!company) {
      return res.status(404).json({ error: 'Company not found.' });
    }
    
    // Proactive step: Trigger AI analysis if it hasn't been analyzed yet
    if (!company.aiAnalyzed) {
      try {
        const analysis = await analyzeCompany(company.name, company.description);
        await company.update({
          industry: analysis.industry,
          businessModel: analysis.business_model,
          summary: analysis.summary,
          useCase: analysis.potential_use_case,
          aiAnalyzed: true
        });
      } catch (err) {
        console.warn('AI update failed during GET. Skipping for now.');
      }
    }
    
    res.json({
      status: 'success',
      data: company
    });
  } catch (error) {
    console.error('Detail Error:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
}

module.exports = {
  getAllCompanies,
  getCompanyById
};

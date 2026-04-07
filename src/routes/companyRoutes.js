const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');

// GET /companies - List all companies
router.get('/', companyController.getAllCompanies);

// GET /companies/:id - Full details for a single company
router.get('/:id', companyController.getCompanyById);

module.exports = router;

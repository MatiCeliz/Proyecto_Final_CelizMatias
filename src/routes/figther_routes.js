const express = require('express');
const {
  getAllFigtherControllers,
  getFigtherIdControllers,
  addFigtherControllers,
  updateFigtherControllers,
  deleteFigtherControllers,
  getExternalFighters,
  importExternalFighters,
} = require('../controllers/figther_controller');
const { checkFigtherTypes } = require('../utils/checkFigtherTypes');

const FigtherRouter = express.Router();

FigtherRouter.get('/', getAllFigtherControllers);
FigtherRouter.get('/:id', getFigtherIdControllers);
FigtherRouter.post('/', checkFigtherTypes, addFigtherControllers);
FigtherRouter.put('/:id', checkFigtherTypes, updateFigtherControllers);
FigtherRouter.delete('/:id', deleteFigtherControllers);

FigtherRouter.get('/external', getExternalFighters);
FigtherRouter.post('/external/import', importExternalFighters);

module.exports = { FigtherRouter };
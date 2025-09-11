const express = require ('express');
const {getAllFigtherControllers,getFigtherIdControllers, addFigtherControllers, updateFigtherControllers, deleteFigtherControllers, } = require ('../controllers/figther_controller')
const {checkFigtherTypes} = require ('../utils/checkFigtherTypes')

const FigtherRouter = express.Router ();

FigtherRouter.get('/', getAllFigtherControllers)
FigtherRouter.get('/:id', getFigtherIdControllers)
FigtherRouter.post('/', addFigtherControllers)
FigtherRouter.put('/', updateFigtherControllers)
FigtherRouter.delete('/:id', deleteFigtherControllers)

module.exports = FigtherRouter; 
const { getAllFigtherService, addFigtherService, updateFigtherService, deleteFigtherService, getFigtherByIdService } = require("../services/figther_service");
const figtherService = require('../services/figther_service');
const Fighter = require('../models/figther_models');

const getAllFigtherControllers = async (request, response) => {
  const AllFigther = await getAllFigtherService(request);
  response.json(AllFigther);
};

const getFigtherIdControllers = async (request, response) => {
  const figtherById = await getFigtherByIdService(request);
  response.json(figtherById);
};

const addFigtherControllers = async (request, response) => {
  const newFigther = await addFigtherService(request);
  response.json(newFigther);
};

const updateFigtherControllers = async (request, response) => {
  const FigtherToEdit = await updateFigtherService(request);
  response.json(FigtherToEdit);
};

const deleteFigtherControllers = async (request, response) => {
  const FigtherToDelete = await deleteFigtherService(request);
  response.json(FigtherToDelete);
};

async function getExternalFighters(req, res) {
  try {
    const externalData = await figtherService.fetchExternalFighters();
    res.json({ success: true, data: externalData });
  } catch (error) {
    console.error('getExternalFighters:', error.message);
    res.status(500).json({ success: false, error: 'No se pudo obtener la lista externa' });
  }
}

async function importExternalFighters(req, res) {
  try {
    const externalData = await figtherService.fetchExternalFighters();

    const list = Array.isArray(externalData)
      ? externalData
      : externalData.fighters || [];

    const saved = [];
    for (const ext of list) {
      const mapped = figtherService.mapExternalToModel(ext);
      const filter = { name: mapped.name };

      const doc = await Fighter.findOneAndUpdate(filter, mapped, {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
      });

      saved.push(doc);
    }

    res.json({ success: true, count: saved.length, data: saved });
  } catch (error) {
    console.error('importExternalFighters:', error.message);
    res.status(500).json({ success: false, error: 'No se pudo importar a la base de datos' });
  }
}

module.exports = {
  getAllFigtherControllers,
  getFigtherIdControllers,
  addFigtherControllers,
  updateFigtherControllers,
  deleteFigtherControllers,
  getExternalFighters,
  importExternalFighters,
};
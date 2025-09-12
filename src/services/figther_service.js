const FigtherModel = require('../models/figther_models');
const axios = require('axios');

const getAllFigtherService = async () => {
  return await FigtherModel.find();
};

const getFigtherByIdService = async (request) => {
  const id = request.params.id;
  const Figther = await FigtherModel.findById(id);

  if (!Figther) {
    return { message: 'Not found', statusCode: 404 };
  }

  return Figther;
};

const addFigtherService = async (request) => {
  try {
    const Figther = request.body;
    const newFigther = new FigtherModel(Figther);
    await newFigther.save();
    return { message: "ADDED SUCCESSFULLY", statusCode: 201 };
  } catch (error) {
    return { message: error.message, statusCode: 500 };
  }
};

const updateFigtherService = async (request) => {
  try {
    const id = request.params.id;
    const updateData = request.body;

    const updatedFigther = await FigtherModel.findByIdAndUpdate(id, updateData, { new: true });

    if (!updatedFigther) {
      return { message: "Not found", statusCode: 404 };
    }

    return { message: "updated successfully", fighter: updatedFigther, statusCode: 200 };
  } catch (error) {
    return { message: error.message, statusCode: 500 };
  }
};

const deleteFigtherService = async (request) => {
  try {
    const id = request.params.id;
    const FigtherToDelete = await FigtherModel.findByIdAndDelete(id);

    if (!FigtherToDelete) {
      return { message: "not found", statusCode: 404 };
    }

    return { message: "deleted successfully", statusCode: 200 };
  } catch (error) {
    return { message: error.message, statusCode: 500 };
  }
};

const axiosInstance = axios.create({
  baseURL: process.env.UFC_API_BASE,
  headers: {
    'Accept': 'application/json',
    'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
    'X-RapidAPI-Host': process.env.RAPIDAPI_HOST
  },
  timeout: 10000
});

async function fetchExternalFighters() {
  const res = await axiosInstance.get('/');
  return res.data;
}

async function fetchExternalFighterById(id) {
  const res = await axiosInstance.get(`/${id}`);
  return res.data;
}

function mapExternalToModel(ext) {
  return {
    name: ext.name || ext.fullName || 'Sin nombre',
    nickname: ext.nickname || '',
    weightClass: ext.weight_class || ext.weight || 'Unknown',
    record: {
      wins: ext.wins ?? 0,
      losses: ext.losses ?? 0,
      draws: ext.draws ?? 0
    },
    country: ext.country || 'Desconocido',
    isActive: ext.active !== undefined ? ext.active : true
  };
}

module.exports = {
  getAllFigtherService,
  getFigtherByIdService,
  addFigtherService,
  updateFigtherService,
  deleteFigtherService,
  fetchExternalFighters,
  fetchExternalFighterById,
  mapExternalToModel,
};
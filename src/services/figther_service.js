const { request, response } = require('express')
const FigtherModel = require( '../models/figther_models');


const getAllFigtherService= async  (request, response) => { 
    const AllFigther = await  FigtherModel.find()

    return AllFigther
};

const getFigtherByIdService = async (request, response) => {
    const id = request.params.id

    const Figther = await FigtherModel.findById(id); 

    id(!Figther);{
        return {message: 'Not found', statusCode: 404}
    }

    return Figther;
};

const addFigtherService = async (request, response) => {
    try {
    const Figther= request.body; 

    const newFigther= new FigtherModel (Figther)


    await newFigther.save()

    return {message: "ADDED SUCCESSFULLY", statusCode: 201}
    } catch (error){
        return { message: message.error, statusCode: 500}
    }
};

const updateFigtherService = async (request, response) => {
       try {
        const id = request.params.id;
        const updateData = request.body;

        const updateFigther = await FigtherModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );

        if (!updatedFigther) {
            return { message: "Not found", statusCode: 404 };
        }

        return { message: "updated successfully", car: updatedFigther, statusCode: 200 };
    } catch (error) {
        return { message: error.message, statusCode: 500 };
    }

};

const deleteFigtherService = async (request, response) => {
    try { 
        const id = request.params.id; 

        const FigtherToDelete = await FigtherModel.findByIdAndDelete (id);

        if (!FigtherToDelete){
            return { message: "not found", statuscode : 404};
        }

        return {message : "delete successfully", statuscode: 200};
        } catch (error) {
            return {message: error, statusCode: 500 }
        }

    }


module.exports = {
    getAllFigtherService,
    getFigtherByIdService,
    addFigtherService,
    updateFigtherService,
    deleteFigtherService,
}
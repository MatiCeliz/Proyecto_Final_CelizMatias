const { request, response } = require ("express")
const {getAllFigtherService, addFigtherService, updateFigtherService, deleteFigtherService, } = require ("../services/figther_service")
const figtherRouter = require ("../routes/figther_routes")


const getAllFigtherControllers = async ( request, response ) => {

    const AllFigther = await getAllFigtherService (request)

    response.json (AllFigther)

}

const getFigtherIdControllers = async (request, response ) => {
    const figtherById = await getFigtherIdControllers (request)

    response.json (figtherById)
}

const addFigtherControllers = async ( request , response ) => {
    const newFigther = await addFigtherService (request)
    
    response.json (newFigther)
}

const updateFigtherControllers = async (request, response)=> {
    const FigtherToEdit = await updateFigtherService (request)

    response.json (FigtherToEdit)
}

const deleteFigtherControllers = async ( request, response) => {
    const FigtherToDelete = await deleteFigtherService (request)


    response.json(FigtherToDelete)
}

module.exports = {
    getAllFigtherControllers,
    getFigtherIdControllers,
    addFigtherControllers,
    updateFigtherControllers,
    deleteFigtherControllers,
}
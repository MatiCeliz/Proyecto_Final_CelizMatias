const express = require ('express'); 
const figtherRouter = require ('../routes/figther_routes')


const app = express ();
app.use (express.json());


app.use('/figther', figtherRouter)

app.get ('/', async function (request, response) {
    response.send ("Hola desde mi lugar de Peleadores favoritos")
    
})

module.exports = app; 
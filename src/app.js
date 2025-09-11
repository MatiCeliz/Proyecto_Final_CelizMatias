require ('./db/config');
require('dotenv').config();
const app = require ('./server/server')



const PORT = process.env.PORT || 8000; 

app.listen (PORT, () => console.log (`Servidor funcionando en puerto ${PORT}`))



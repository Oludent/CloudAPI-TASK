const express = require('express');

const PORT = 3000;

const app = express();

const logger = require('./middleware/logger')
const itemRouter = require('./routes/items')

app.use(express.json())

app.use(logger)
app.use(itemRouter)






app.listen(PORT, ()=>{
    console.log(`Server is running on PORT: ${PORT}`)
});
const express = require('express');

const PORT = 3000;

const app = express();

require('./db')

const logger = require('./middleware/logger')
const itemRouter = require('./routes/items')

app.use(express.json())

app.use(logger)
app.use(itemRouter)




app.use((err, req, res, next) => {
  console.log(err.stack);
 if(err){
    return res.status(500).json({ massage: 'Internal Server Error' || err.mesaage });
 }
});



app.listen(PORT, ()=>{
    console.log(`Server is running on PORT: ${PORT}`)
});
const express = require('express');

const PORT = 3000;

const app = express();



app.get('/', (req, res) => {
    res.json({
        message: "CloudVault API is running"
    })
});


const items = [{
    id: 1,
    title: "DennisAPI",
    type: "note",
    content: "Hello World"

},
{
    id: 2,
    title: "GoodiesAPI",
    type: "link",
    content: "https://goodiesapi.com"

},
{
    id: 3,
    title: "VictorAPI",
    type: "note",
    content: "Hello World"

},
{
    id: 4,
    title: "CloudAPI",
    type: "link",
    content: "https://cloudapi.com"

},
{
    id: 5,
    title: "API",
    type: "note",
    content: "Hello World"

},
];

app.get('/api/items', (req, res) => {
  const {type} = req.query;

  if (type) {
    const filteredItem = items.filter((el) => el.type === type)
    return res.json(filteredItem)
  };

res.status(200).json({
        message: `Total Items retrieved is:${items.length}`,
        data: items
    });

});




app.get('/api/items/:id', (req, res)=>{
    const id = Number(req.params.id);
    
    const one = items.find((el)=> el.id === id);

    if(!one ){
        return res.status(404).json({error: `Item not found`})
    }

    res.json(one)
});






app.get('/api/stats', (req, res)=>{
    const countedNote = items.filter((el)=> el.type === 'note').length

    const countedLink = items.filter((el)=> el.type === 'link').length

    res.json({
        message: `Total Items retrieved are of ${items.length}`,
        note: countedNote,
        link: countedLink
    })
});




app.listen(PORT, ()=>{
    console.log(`Server is running on PORT: ${PORT}`)
});
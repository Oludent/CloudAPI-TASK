const express = require('express');

const PORT = 3000;

const app = express();

const getMessage = (req, res) => {
    res.json({
        message: "CloudVault API is running"
    })

};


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


const getItems = (req, res)=>{
    res.json(items)
};



const getItem = (req, res)=>{
    const id = Number(req.params.id)
    const one = items.find((el)=> el.id === id)

    if(!one ){
        res.status(404).json({error: `Item not found`})
    }

    res.json(one)
};



const getItemByTypes = (req, res)=>{
    const {type} = req.query;

    const filteredType = items.filter((el) => el.type === type)


        res.json({
            message: `Total found is:${filteredType.length}`,
            data: filteredType
        })
    
};



const total = (req, res)=>{
    const note = items.filter((el)=> el.type === 'note').length
    const link = items.filter((el)=> el.type === 'link').length

    res.json({
        note: note,
        link: link
    })
};




app.get('/', getMessage);

app.get('/get/items', getItems);

app.get('/get/item/:id', getItem);

app.get('/api/items', getItemByTypes);

app.get('/api/stats', total);



app.listen(PORT, ()=>{
    console.log(`Server is running on PORT: ${PORT}`)
});
const router = require('express').Router()


router.get('/', (req, res) => {
    res.json({
        message: "CloudVault API is running"
    })
});


const items = [{
    id: 1,
    title: "DennisAPI",
    type: "note",
    content: "Hello World",
    tag: ["study"]

},
{
    id: 2,
    title: "GoodiesAPI",
    type: "link",
    content: "https://goodiesapi.com",
    tag: ["study"]

},
{
    id: 3,
    title: "VictorAPI",
    type: "note",
    content: "Hello World",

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
    content: "Hello World",
    tag: ["study"]


},
];

router.get('/api/items', (req, res) => {
  const {type, tag} = req.query;

  if (type) {
    const filteredItem = items.filter((el) => el.type === type)
    return res.json(filteredItem)
  };
  
  if (tag) {
    const filterItem = items.filter((el) => el.tag && el.tag.includes(tag))
    return res.json(filterItem)
  };

res.status(200).json({
        message: `Total Items retrieved is:${items.length}`,
        data: items
    });

});




router.get('/api/items/:id', (req, res)=>{
    const id = Number(req.params.id);

    const one = items.find((el)=> el.id === id);

    if(!one ){
        return res.status(404).json({error: `Item not found`})
    }

    res.json(one)
});




router.get('/api/stats', (req, res)=>{
    const countedNote = items.filter((el)=> el.type === 'note').length

    const countedLink = items.filter((el)=> el.type === 'link').length

    res.json({
        message: `Total Items retrieved are of ${items.length}`,
        note: countedNote,
        link: countedLink
    })
});


const validateItem = (body) => {

    const { title, type, content } = body;

    if (!title || typeof title !== 'string' || !title.trim()) {
        return "Title is required";
    }

    if (title.trim().length >= 100) {
        return "Title must be less than 100 characters";
    }

    if (!type || !['note', 'link'].includes(type)) {
        return "Type must be either note or link";
    }

    if (type === 'link') {
        if (!content || typeof content !== 'string' || !content.startsWith('http')) {
            return "Content for a link must start with http";
        }
    }

    return null;
};


router.post('/api/items', (req, res)=>{
    const validation = validateItem(req.body)

    const nextId = items.length > 0 ? Math.max(...items.map((el) => el.id)) + 1 : 1;



    if(validation){
        return res.status(400).json({
            message: validation
        })
    };

    const newItem = {
        id: nextId,
        title: req.body.title,
        type: req.body.type,
        content: req.body.content

    };

    items.push(newItem);

    res.status(201).json({
        message: 'New Item created successfully',
        data: newItem
    });
});


router.put('/api/items/:id', (req, res)=>{

    const id = Number(req.params.id);

    const validation = validateItem(req.body)

    const item = items.find((el)=>el.id === id)

    if(!item){
        return res.status(404).json({
            message: 'Item not found'
        })
    }

    if(validation){
        return res.status(400).json({
            message: validation
        })
    }

    item.title = req.body.title;
    item.type = req.body.type;
    item.content = req.body.content;

    res.status(201).json({
        message: 'Item updated successfully',
        data: item
    })
});


router.delete('/api/items/:id', (req, res) =>{
    const id = Number(req.params.id)
    const item = items.findIndex((el)=> el.id === id);

    if(item === -1){
        return res.status(404).json({
            message: 'Item not found'
        })
    };

    items.splice(item, 1);

    res.status(200).json({
        message: 'Item deleted successfully'
    });
})

module.exports = router
const router = require('express').Router()
const {statements} = require('../db')



router.get('/api/items', (req, res) => {
  

  const search = req.query.search
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;


   
    if (!Number.isInteger(page) || page < 1 ||
        !Number.isInteger(limit) || limit < 1) {
        return res.status(400).json({
            message: 'Page and limit must be positive numbers and not a letter or a decimal'
        });
    }


    if (limit > 50) {
        return res.status(400).json({
            message: 'Limit cannot exceed 50'
        });
    }

  const offset =(page - 1) * limit


    const searchTerm = `%${search}%`;

    const total = statements.searchTotal.get(searchTerm).total

    const items = statements.search.all(searchTerm, limit, offset)
    

    res.json({
        message: 'Successful',
        page: page,
        limit: limit,
        total: total,
        items: items
        
    })

});


router.get('/api/items/:id', (req, res)=>{
    const id = Number(req.params.id)

    const item = statements.getById.get(id);

    if(!item ){
        return res.status(404).json({error: `Item not found`})
    }

    res.status(200).json({
        message: 'Item retrieved successfully',
        data: item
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

    if (type === 'note') {
        if (!content || typeof content !== 'string') {
            return "Content for a note is required";
        }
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

    if(validation){
        return res.status(400).json({
            message: validation
        })
    };


    
        const info = statements.insert.run(req.body.title, req.body.type, req.body.content)

    const newItem = {
        id: info.lastInsertRowid,
        title: req.body,
        type: req.body,
        content: req.body
    };


    res.status(201).json({
        message: 'New Item created successfully',
        data: newItem
    });   
    
});


router.put('/api/items/:id', (req, res)=>{
    const id = Number(req.params.id)
    const validation = validateItem(req.body)
    
    const item = statements.getById.get(id)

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


        statements.update.run(req.body.title, req.body.type, req.body.content, req.params.id)

        const updatedItem ={
            title: req.body,
            type: req.body,
            content: req.body
        }

         res.status(200).json({
        message: 'Item updated successfully',
        data: updatedItem
    })
   
});


router.delete('/api/items/:id', (req, res) =>{
    const id = Number(req.params.id)

    const item = statements.getById.get(id)

    if(!item){
        return res.status(404).json({
            message: 'Item not found'
        })
    };



        statements.delete.run(req.params.id)

        res.status(200).json({
        message: 'Item deleted successfully'
    });
    
})


module.exports = router
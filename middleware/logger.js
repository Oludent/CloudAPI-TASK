const logger = (req, res, next) => {
    
    const date = new Date();

    const convertedDate = date.toLocaleString();

    const data = `\nAPI with method:"${req.method}" and URL:"${req.url}" was called at:${convertedDate}`
    
    console.log(data)

    next();
};

module.exports = logger;
const { createPath } = require("../helpers");
const fs = require('fs').promises;

const readDB = async (req, res, next) => {
    const tododata = JSON.parse(
        await fs.readFile(createPath('db', 'db.json'), 'utf-8')
    );
    res.locals.tododata = tododata;
    next();
}

module.exports.readDB = readDB;
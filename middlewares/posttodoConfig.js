const { createPath } = require('../helpers');
const fs = require('fs').promises;

const posttodoConfig = async (req, res, next) => {
    const tododata = res.locals.tododata;

    const newtodo = {
        id: Date.now(),
        title: req.body.title
    };

    tododata.push(newtodo);

    await fs.writeFile(
        createPath('db', 'db.json'),
        JSON.stringify(tododata, null, 2)
    );

    res.locals.tododata = tododata;
    next();
}

module.exports.posttodoConfig = posttodoConfig
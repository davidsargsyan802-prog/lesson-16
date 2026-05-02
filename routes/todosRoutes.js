const { createPath } = require('../helpers');
const { readDB, posttodoConfig } = require('../middlewares');
const fs = require('fs').promises;

const todosRoutes = require('express').Router();


todosRoutes.get('/', readDB, (req, res) => {
    try{
        const tododata = res.locals.tododata;
        res.status(200).set({
            'content-type' : 'text/html',
            'Cache-Control' : 'max-age=140'
        }).render(createPath('view', 'index.ejs'), { tododata })
    }catch{
        res.status(400).set({
            'content-type' : 'application/json',
            'Cache-Control' : 'no-store'
        }).json({ error : "todo base not found." })
    }
})

todosRoutes.get('/todoInfo', readDB, (req, res) => {
    try{
        res.status(200).set({
            'content-type' : 'application/json',
            'Cache-Control' : 'max-age=70'
        }).json(res.locals.tododata);
    }catch{
        res.status(400).set({
            'content-type' : 'application/json',
            'Cache-Control' : 'no-store'
        }).json({ error : "something went wrong." })
    }
})

todosRoutes.post('/todoInfo', readDB, posttodoConfig, (req, res) => {
    try{
        res.status(200).set({
            'content-type' : 'text/html',
            'Cache-Control' : 'max-age=120'
        });

        return res.redirect('/');
    }catch{
        res.status(400).set({
            'content-type' : 'application/json',
            'Cache-Control' : 'no-store'
        }).json({ error : "failed to post survey." })
    }
});

todosRoutes.post('/todoInfo/delete', readDB, async (req, res) => {
    try {
        const id = +req.body.id;

        const updated = res.locals.tododata.filter(td => td.id !== id);

        await fs.writeFile(
            createPath('db', 'db.json'),
            JSON.stringify(updated, null, 2)
        );

        return res.redirect('/');

    } catch {
        return res.status(400).json({ error: "delete failed" });
    }
});

todosRoutes.post('/todoInfo/edit', readDB, async (req, res) => {
    try {
        const { id, title } = req.body;

        const updated = res.locals.tododata.map(todo => {
            if (todo.id === +id) {
                return {
                    ...todo,
                    title: title
                };
            }
            return todo;
        });

        await fs.writeFile(
            createPath('db', 'db.json'),
            JSON.stringify(updated, null, 2)
        );

        return res.redirect('/');

    } catch {
        return res.status(400).json({ error: "edit failed" });
    }
});


module.exports.todosRoutes = todosRoutes;
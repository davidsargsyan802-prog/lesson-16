const path = require('path');

const createPath = (...arg) => {
    return path.join(__dirname, '..', ...arg);
}

module.exports.createPath = createPath;
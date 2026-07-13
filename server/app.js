const express = require('express');
const routes = require('./routes');

const app = express();
app.use(express.json());
app.use(routes);

if (require.main === module) {
  app.listen(3000, () => {
    console.log('Dummy placeholder Express fixture listening locally on port 3000.');
  });
}

module.exports = app;

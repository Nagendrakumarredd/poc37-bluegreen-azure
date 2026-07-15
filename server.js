const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <html>
      <body>
        <h1>Version 1 - Blue Environment</h1>
        <h2>Azure Blue-Green Deployment Demo</h2>
      </body>
    </html>
  `);
});

const port = process.env.PORT || 8080;

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});

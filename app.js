const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.status(200).send('Hello from Jenkins CI/CD Pipeline!');
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`App running on port ${PORT}`));
}

module.exports = app;

const {Router} = require('express');

const indexRoute = Router();

const today = new Date();
const options ={
    weekday:'long',
    month:'short',
    day:'numeric',
    year:'numeric',
}
const date = today.toLocaleDateString('en-US', options)

const messages = [
    {
      text: "Hi there!",
      user: "Amando",
      added: date
    },
    {
      text: "Hello World!",
      user: "Charles",
      added: date
    },
    {
        text:"Joseph Scripture",
        user:"Unknown",
        added:date,

    }
  ];
  

indexRoute.get('/', (req, res) => {
    res.render('index', {messages:messages});
});

module.exports = indexRoute;
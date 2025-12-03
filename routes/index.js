var express = require('express');
var router = express.Router();
var axios = require('axios');
var newsController = require('../controllers/newsController');

/* GET home page. */
router.get('/', async function(req, res, next) { 
  var response = await newsController.returnNews();
 
   
  res.render('index', { title: 'Express' });
});

module.exports = router;

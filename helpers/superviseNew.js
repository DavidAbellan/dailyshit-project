var axios = require('axios');
var newsController = require('../controllers/newsController');
var newModel = require('../models/Article');
var categoryHelper = require('../helpers/categoryhelper');

async function supervise(noticia) {

    let categories = categoryHelper.adminCategories(noticia.category,noticia.language);

    
    console.log('supervise -- noticia', noticia);
    console.log('cat is array?', Array.isArray(noticia.category));
    console.log('creator is array?', Array.isArray(noticia.creator));
   
    //var oldDataNews = await newsController.retrieveNewsFromDb();
    noticia = formatNew(noticia);
    //console.log('Old Data News:', oldDataNews);
    console.log('New Noticia:', noticia);
    if (oldDataNews.length === 0 || oldDataNews == undefined) {
        try {
          console.log('New Noticia:', noticia); 
        } catch (error) {  
            console.error('Error saving new news to DB:', error);
        }
    } else {

        // Lógica para comparar y actualizar noticias
    }   
    // Lógica de supervisión aquí

}
function formatNew(noticia) {
    return new newModel({
        title: noticia.title,
        description: noticia.description,
        pubDate: noticia.pubDate,
        id: noticia.article_id,
        content: noticia.content,
        category: noticia.category

    })

}
module.exports = { supervise };
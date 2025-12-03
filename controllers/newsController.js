const newsProvider = require('../services/newsProvider');
var newModel = require('../models/Article');
var supervise = require('../helpers/superviseNew');

async function returnNews() {
    const newsData = await callService();
    let allNews = newsData.results.forEach(n => supervise.supervise(n));
   
    //newsData.forEach(n =>supervise.supervise(n)); 
    var nextPage = newsData.nextPage;
    console.log('Next Page Token:', nextPage);


    return newsData;


}
async function callService() {
    try {
        const newsData = await newsProvider.getNewsFromApi({});
        return newsData;
    } catch (error) {
        console.error('Error en el servicio:', error);
        throw error;
    }  
    
}
async function retrieveNewsFromDb() {
  return await newModel.find();  // Lógica para recuperar noticias de la base de datos

}
async function setNew(noticia) {
    var nuevaNoticia = new newModel(noticia);
    await nuevaNoticia.save();
}
module.exports = { returnNews , retrieveNewsFromDb, setNew };
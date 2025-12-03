const axios = require('axios');
async function getNewsFromApi(params) {
try {
     const response = await axios.get('https://newsdata.io/api/1/latest', {
        params: {
                apikey: 'pub_464ab7db5dbe445a982508fc4e6e0ff8',
                ...params
            }
        });
       return response.data;
    } catch (error) {
        console.error('Error obteniendo nuevas noticias:', error);
        throw error;
    }   } 
module.exports = { getNewsFromApi };   
var categoryController = require('../controllers/categoryController') ;
var idHelper = require('../helpers/idhelper');
var translate = require('translate');

async function adminCategories(categories, languaje) {
    let isArray = Array.isArray(categories);
    let categoriesTranslated = [];
    let finalCategories = [];
    if (!isArray) {
        categories = [categories];
    }
    if(languaje !== 'english') {
        for(let i=0; i<categories.length;i++){
            categoriesTranslated.push( await translateCategory( categories[i].name ) );4477
        }
    } else {
        categoriesTranslated = categories;
    }
    for(let i=0; i<categoriesTranslated.length;i++) {       
    let exists = await checkCategoryExists(categoriesTranslated[i]);
         if(!exists) {  
           let category = await createCategory(categoriesTranslated[i]);
           finalCategories.push(category);
         } else {
           finalCategories.push( await categoryController.getByName(categoriesTranslated[i]) );
         }

    return finalCategories;
}}


async function checkCategoryExists(category) {
    let categoriesFromDB = await categoryController.getAll();
    for (cat of categoriesFromDB) {
        if (category.name === cat.name) { 
            return true;
    }
    return false;
}}

async function createCategory(categoryName) {
    let id = idHelper.generateId();
    let categoryData = { id: id, name: categoryName };
    return await categoryController.createCategory(categoryData);
}
async function translateCategory(categoryName) {
    translate.engine = "deepl";
    translate.key = process.env.DEEPL_KEY;
    console.log('Translating Category:', categoryName);
    const translatedCategory = await translate(categoryName, { to: 'en' });
    console.log('Translated Category:', translatedCategory);
    return translatedCategory;
}

module.exports = { adminCategories };
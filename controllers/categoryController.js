var categoryModel = require('../models/Category');

async function getAll() {
   
  return await categoryModel.find();  
}
async function createCategory(categoryData) {
    var category = new categoryModel(categoryData);
    await category.save();
} 
async function getByName(name) {
    return await categoryModel.findOne({ name: name });
}
module.exports = { getAll, createCategory, getByName };
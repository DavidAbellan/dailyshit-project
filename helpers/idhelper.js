function generateId() {
     return  String.fromCharCode(99 + Math.random() * 10) + Date.now();
}
module.exports = { generateId };
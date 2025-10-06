const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true},
    price:{
        type:Number,
        required:true},
    stock:{
        type:Number},
    description:{
        type:String},
    rating:{
        type:Number,
        min:0,
        max:5},
    discount:{
        type:Number, 
        min:0,
        max:100
    }
    
    
});
module.exports = mongoose.model('Product', productSchema);

const router = require('express').Router();
const Product = require('../Schema/products');
router.post("/create",async(req,res) =>{
    
    try{
        const {name,price,stock,description,rating,discount} = req.body;
        const newProduct=new Product({name,price,stock,description,rating,discount});
        const savedProduct=await newProduct.save();
        res.status(201).json(savedProduct);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
});
router.get('/all',async(req,res) =>{
    try{
        const products=await Product.find();
        res.status(200).json(products);
    }catch(error)
    {
        res.status(500).json({message:error.message});
    }
    }
);
router.put('/:id',async(req,res)=>{
    try{
        const {id}=req.params;
        const { name,price,stock,description,rating,discount}=req.body;
        const updatedProduct=await Product.findById(id);
        if(!updatedProduct){
            return res.status(404).json({message:"Product not found"});
        }
        updatedProduct.name= name || updatedProduct.name;
        updatedProduct.price= price || updatedProduct.price;
        updatedProduct.stock= stock || updatedProduct.stock;
        updatedProduct.description= description || updatedProduct.description;
        updatedProduct.rating= rating || updatedProduct.rating;
        updatedProduct.discount= discount || updatedProduct.discount;
        const savedProduct=await updatedProduct.save();
        res.status(200).json(savedProduct);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
});
router.delete('/:id',async(req,res)=>{
    try{
        const{id}=req.params;
        const deletedproduct=await Product.findByIdAndDelete(id);
        if(!deletedproduct){
            return res.status(404).json({message:"Product not found"});
            
        }
        res.status(200).json({message:"Product deleted successfully"});
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
})
module.exports = router;
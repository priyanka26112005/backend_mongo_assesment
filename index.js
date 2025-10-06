const express = require('express');
const productRoutes = require('./routes/products');

const app = express();
const port = 5000;
const mongoose = require('mongoose');
app.use(express.json());
app.use('/products', productRoutes);
mongoose.connect("mongodb://localhost:27017/productsdb")
.then(()=>{
    console.log("Connected to mongodb");
}).catch(err =>{
    console.error("Failed to connect to mongodb", err);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);

});

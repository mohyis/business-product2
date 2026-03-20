const productModel = require('../models/product')
const fs = require('fs')

exports.addProduct = async(req,res)=>{
    try {
        const {productName, description, price, image} = req.body;

        const images = req.files.map((img)=>img.path)

        const productData = {
            productName,
            price,
            description,
            images
        }

        const product = await productModel.create(productData)

        res.status(201).json({
            message: 'product created successfully',
            product
        })

        
    } catch (error) {
        fs.unlinkSync(req.files)
        res.status(500).json({
            message: error.message
        })
    }
};

exports.updateProduct = async(req,res)=>{
    try {
        const {id} = req.params
        const { productName, description, price} = req.body;

        const product = await productModel.findByPk(id)
        if(!product){
            return res.status(404).json({
                message: 'product not found'
            })
        }

        const productData = {
            productName,
            description,
            price
        }
        // check if a new file is being uploaded


        if (req.files){
            product.images.forEach(element => {
              const oldImagePath = fs.existsSync(element);
              
              if(oldImagePath){
                fs.unlinkSync(element)
              }
            });
            productData.images = req.files.map((img)=> img.path)
        }

        const updatedProduct = await productModel.update(productData, {where: {id}});

        res.status(200).json({
            message: 'product updated successfully',
            updatedProduct
        })


    } catch (error) {
        fs.unlinkSync(req.files)
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getProduct = async(req,res)=>{
    try {

        const {id}= req.params
         const product = await productModel.findByPk(id)
        if(!product){
            return res.status(404).json({
                message: 'product not found'
            })
        }
        res.status(200).json({
            message: 'product found',
            product
        })

    } catch (error) {
         res.status(500).json({
            message: error.message
        })
    }
};

exports.getAllProduct = async(req,res)=>{
    try {

        const {id}= req.params
         const allProduct = await productModel.findAll()
        res.status(200).json({
            message: 'all products found',
            allProduct
        })

    } catch (error) {
         res.status(500).json({
            message: error.message
        })
    }
}; 

exports.deleteProduct = async(req,res)=>{
try {
    const{id} = req.params
    const delProduct = await productModel.findByPk(id)
    if(!delProduct){
            return res.status(404).json({
                message: 'product not found'
            })
        }

         if (req.files){
            product.images.forEach(element => {
              const oldImagePath = fs.existsSync(element);
              
              if(oldImagePath){
                fs.unlinkSync(element)
              }
            });
        }
        
    const destroyProduct = await productModel.destroy({where: {id}});

    res.status(200).json({
        message: 'product deleted successfully'
    })

} catch (error) {
     res.status(500).json({
            message: error.message
        })
}
}
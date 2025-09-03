const express = require('express');
const path = require('path')
const {readFile} = require('fs/promises');
const filePath = path.join(__dirname,'..', 'DB', 'products.json')
const getProducts = async () => {
    let products = await readFile(filePath,'utf-8')
    products = JSON.parse(products)
    return products
}

const getByCategory = async (category)=>{
    const products = await getProducts()
    const filtered = products.filter(prod => prod.category == category)
    return filtered 
}

const getById = async (id) =>{
    const products = await getProducts() 
    const product = products.find(obj => obj.id.toLowerCase() === id.toLowerCase())
    
    return product || null
}


module.exports = {getProducts,getByCategory,getById}
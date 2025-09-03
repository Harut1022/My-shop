const express = require('express');
const path = require('path')
const {readFile} = require('fs/promises');
const filePath = path.join(__dirname,'..', 'DB', 'categories.json')
const getCategories = async () => {
    let products = await readFile(filePath,'utf-8')
    products = JSON.parse(products)
    return products
}



module.exports = {getCategories}
const express = require('express');
const path = require('path')
const {readFile,writeFile} = require('fs/promises');
const { getProducts, updateQuantityProd } = require('./products');
const filePath = path.join(__dirname,'..', 'DB', 'carts.json')


//Գտնել բոլոր Քարտերը բոլոր օգտագործողների 
const getCarts = async () => {
    let carts = await readFile(filePath,'utf-8')
    if(!carts){
       return []
    }else {
        return JSON.parse(carts)
    }
    
}
const updateQuantityCart = async (userId,data,qty) =>{
    const carts = await getCarts()
    const cart = getUserCart(carts,userId)
    const targetId = data.productId 
    const source = cart.items.find(elm => elm.productId === targetId)
    source.quantity  += qty
    updateCart(cart)
    await writeFile(filePath, JSON.stringify(carts,null, 2))
    return source
}
//Գտնել օգտագործողի քարտը
const getUserCart = (data,userId) =>{
    return data.find(user =>user.userId == userId)
}
// const getCartFullProds = ()

//եթե օգտագործող չկա ամբողջ տվյալները ա վելացնենք զամբյուղներում 
// եթե կա միայն ապրանքները ավելացնենք և թարմացնենք գումարը 
const addCart = async (userId,data) =>{

    let carts = await getCarts()
    let cart =  carts.find(user =>user.userId == userId)
    if(!data || !data.items) {
        data = {
        userId: userId,    
        items: [],
        totalAmount: 0,
        createdAt: new Date().toISOString()
        }
    }
    if(!cart ){
        // եթե user-ը նոր ա
        cart = {...data}
        carts.push(cart)
    }else{
        data.items.forEach(elm => addItem(cart.items, elm));
       
    }
    
     updateCart(cart)
    await writeFile(filePath, JSON.stringify(carts,null, 2))
}
//թարմացնենք քարտի գումարը 
const updateCart = (userCart) =>{
    userCart.totalAmount = userCart.items.reduce((a,b)=> a + b.quantity * b.price,0)
}

//ավելացնենք ապրանք զամբյուղում եթե կա քանակը ավելացնենք 
const addItem = (source, target)=>{
    let item = source.find(elm => elm.productId === target.productId)
    if(!item){
        source.push(target)
    }else{
        item.quantity = item.quantity + target.quantity
    }
}


const deleteItem = async (userId,productId)=>{
    let carts = await getCarts()
    let cart =  carts.find(user =>user.userId == userId)
    if(!cart){
        throw new Error("Users card undefined")

    }else{
        cart.items = cart.items.filter(elm => elm.productId !== productId)
        
    }
    updateCart(cart)
    await writeFile(filePath, JSON.stringify(carts,null, 2))
}

const clearCart = async(userId)=>{
    let carts = await getCarts()
    let cart =  carts.find(user =>user.userId == userId)
    if(!cart){
        throw new Error("Users card undefined")
    }else{
        cart.items = []

    }
    updateCart(cart)
    await writeFile(filePath, JSON.stringify(carts,null, 2))
}


const mergeCartbyProd = async(data)=>{
    const products = await getProducts()
    updateCart(data)
      data.items = data.items.map(item =>{
      const product = products.find(elm => elm.id === item.productId)

          return {
          ...item,
          name: product?.name,
          description:product?.description,
          category:product?.category,
          imageUrl:product?.imageUrl
        }
      })

}



module.exports = {clearCart,deleteItem,getCarts,getUserCart,addCart,updateCart,mergeCartbyProd,updateQuantityCart}
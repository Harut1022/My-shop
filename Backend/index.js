const express = require('express');
const cors = require('cors')
const app = express();
const { v4: uuidv4 } = require("uuid");

app.use(cors());
app.use(express.json())
app.use(express.urlencoded())

const PORT = 3001;
const {getProducts,getByCategory,getById}  = require("./src/products.js")
const {deleteItem,clearCart,getUserCart,getCarts,addCart, updateCart, mergeCartbyProd, updateQuantityCart}  = require("./src/cart.js"); 

const { getCategories } = require('./src/category.js');
// app.use(cors())


const genUserId = () => {
  let id  = uuidv4()
  return id
}
//User ի ստեղծում
app.post('/api/addUser',async(req,res)=>{
  let user = genUserId()
  await addCart(user)
  res.status(201).json({userId:user})
})

//ապրանքների ցուցադրում
app.get('/api/products', async (req, res) => {
  let products = await getProducts()
  res.send(products)
});

//Ստանանք զամբյուղի տվյալները 
app.get('/api/cart/:userId',async(req,res)=>{
    let {userId} = req.params
    
    let carts = await getCarts()
    let cart =  await getUserCart(carts, userId)
    const products = await getProducts()
      
    if(cart){
      await mergeCartbyProd(cart)
      res.json(cart)
    }else{
      res.status(404).json({error:"Product not found"})
    }

})





app.get('/api/products/:id',async(req,res)=>{
  let {id} = req.params

  let product = await getById(id)
  if(product){
    res.json(product)
  }else{
    res.status(404).json({error:"Product not found"})

  }
})
app.get('/api/products/category/:category',async (req,res)=>{
    let {category} = req.params
    
    let product = await getByCategory(category)

    if(product){
      res.json(product)
    }else{ 
      res.status(404).json({error:"Product not found"})
    }
  
})

// Ավելացնենք ապրանք զամբյուղում 

app.post('/api/cart/:userId/add',async (req,res)=>{
    // պայման պետք է ավելացվի որ userId ին և օվբյեկտի userId ին պետք է լինեն նույնը 
    let {userId} = req.params
    let {body} = req
    
    await addCart(userId,body)
    res.status(201).json({ userId: "Data received",});


})





app.put('/api/cart/:userId/update',async(req,res)=>{
  try{
     let {userId} = req.params 
    let {body} = req
    let quantity = body.quantity
      console.log(userId,body,quantity)
    const items = await updateQuantityCart(userId,body,quantity)

     res.status(200).json(items)
  }catch{
     res.status(404).json({error:"Error"})
  }

})

app.delete('/api/cart/:userId/remove/:productId',async(req,res)=>{
    let {userId} = req.params
    let {productId} = req.params 
    await deleteItem(userId,productId)
    .then(()=>{
       res.status(200).json({Done: "Item is Deleted"})
    })
    .catch(()=>{
      res.status(404).json({error:"Not a Found "})
    })

})
app.delete('/api/cart/:userId/clear',async(req,res)=>{
    let {userId} = req.params
    await clearCart(userId)
    .then(()=>{
       res.status(200).json({Done: "Cart is Empty"})
    })
    .catch(()=>{
      res.status(404).json({error:"Not a Found"})
    })

})


app.get('/api/category',async(req,res)=>{
  let categories = await getCategories()
  console.log("ok")
  res.send(categories)
})




app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

const express = require("express")
require("dotenv").config()
const cors = require("cors")
const { read_file, write_file } = require("./fs/file-manager")
const {v4} = require("uuid")

const app = express()
app.use(cors())
app.use(express.json())
const PORT = process.env.PORT || 3000

//get drinks

app.get("/get_all_drinks", (req,res) => {
    try{
     const data = read_file("drinks.json")
     res.status(200).json(data)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

//get one

app.get("/get_one_drinks/:id", (req,res) =>{
    try{
        const {id} = req.params;
        const data = read_file("drinks.json")
        const foundedDrink = data.find((item) => item.id === id)

        if(!foundedDrink){
            return res.status(404).json({
                message: "Drink not found"
            })
        }
        res.status(200).json(foundedDrink)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

//update drinks

app.put("/update_drinks/:id",(req,res) => {
    try{
        const {name,price,capacity} = req.body;
        const {id} = req.params;
         const data = read_file("drinks.json")
        const foundedDrink = data.find((item) => item.id === id)
         if(!foundedDrink){
            return res.status(404).json({
                message: "Drink not found"
            })
        }

        data.forEach((item) => {
            if(item.id === id){
                item.name = name ? name : item.name
                item.price = price ? price : item.price
                item.capacity = capacity ? capacity : item.capacity
            }
        })
        write_file("drinks.json",data)
        res.status(200).json({
            message: "Successfully updated drink"
        })

    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})


//delete drinks

app.delete("/delete_drinks/:id",(req,res) => {
    try{
        const {id} = req.params;
         const data = read_file("drinks.json")
        const foundedDrink = data.find((item) => item.id === id)
         if(!foundedDrink){
            return res.status(404).json({
                message: "Drink not found"
            })
        }

        data.forEach((item,index) => {
            if(item.id === id){
             data.splice(index,1)
            }
        })
        write_file("drinks.json",data)
        res.status(200).json({
            message: "Successfully deleted drink"
        })

    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})


//post drinks
 
app.post("/add_drinks", (req,res) => {
    try{
     const {name,price,capacity} = req.body;

     const fileData = read_file("drinks.json")

     fileData.push({
        id: v4(),
        name,
        price,
        capacity
     })

     write_file("drinks.json",fileData)

     res.status(201).json({
       message: "Successfully added new a drink"
     })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

//////////////////////////////////////////////////


//get fruits

app.get("/get_all_fruits", (req,res) => {
    try{
     const data = read_file("fruits.json")
     res.status(200).json(data)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

//get one fruit

app.get("/get_one_fruits/:id", (req,res) =>{
    try{
        const {id} = req.params;
        const data = read_file("fruits.json")
        const foundedFruit = data.find((item) => item.id === id)

        if(!foundedFruit){
            return res.status(404).json({
                message: "Fruit not found"
            })
        }
        res.status(200).json(foundedFruit)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

//update fruit

app.put("/update_fruits/:id",(req,res) => {
    try{
        const {Family,name} = req.body;
        const {id} = req.params;
         const data = read_file("fruits.json")
        const foundedFruit = data.find((item) => item.id === id)
         if(!foundedFruit){
            return res.status(404).json({
                message: "Fruit not found"
            })
        }

        data.forEach((item) => {
            if(item.id === id){
                item.Family = Family ? Family : item.Family
                item.name = name ? name : item.name
              
            }
        })
        write_file("fruits.json",data)
        res.status(200).json({
            message: "Successfully updated fruit"
        })

    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})


//delete fruits

app.delete("/delete_fruits/:id",(req,res) => {
    try{
        const {id} = req.params;
         const data = read_file("fruits.json")
        const foundedFruit = data.find((item) => item.id === id)
         if(!foundedFruit){
            return res.status(404).json({
                message: "Fruit not found"
            })
        }

        data.forEach((item,index) => {
            if(item.id === id){
             data.splice(index,1)
            }
        })
        write_file("fruits.json",data)
        res.status(200).json({
            message: "Successfully deleted fruit"
        })

    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})


//post fruits
 
app.post("/add_fruits", (req,res) => {
    try{
     const {Family,name} = req.body;

     const fileData = read_file("fruits.json")

     fileData.push({
        id: v4(),
        Family,
        name
     })

     write_file("fruits.json",fileData)

     res.status(201).json({
       message: "Successfully added new a fruit"
     })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})


///////////////////////////////////////////////////

//get animals

app.get("/get_all_animals", (req,res) => {
    try{
     const data = read_file("animals.json")
     res.status(200).json(data)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

//get one animal

app.get("/get_one_animals/:id", (req,res) =>{
    try{
        const {id} = req.params;
        const data = read_file("animals.json")
        const foundedAnimal = data.find((item) => item.id === id)

        if(!foundedAnimal){
            return res.status(404).json({
                message: "Animal not found"
            })
        }
        res.status(200).json(foundedAnimal)
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

//update animal

app.put("/update_animals/:id",(req,res) => {
    try{
        const {Family,name} = req.body;
        const {id} = req.params;
         const data = read_file("animals.json")
        const foundedAnimal = data.find((item) => item.id === id)
         if(!foundedAnimal){
            return res.status(404).json({
                message: "Animal not found"
            })
        }

        data.forEach((item) => {
            if(item.id === id){
                item.Family = Family ? Family : item.Family
                item.name = name ? name : item.name
              
            }
        })
        write_file("animals.json",data)
        res.status(200).json({
            message: "Successfully updated animal"
        })

    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})


//delete animal

app.delete("/delete_animals/:id",(req,res) => {
    try{
        const {id} = req.params;
         const data = read_file("animals.json")
        const foundedAnimal = data.find((item) => item.id === id)
         if(!foundedAnimal){
            return res.status(404).json({
                message: "Animal not found"
            })
        }

        data.forEach((item,index) => {
            if(item.id === id){
             data.splice(index,1)
            }
        })
        write_file("animals.json",data)
        res.status(200).json({
            message: "Successfully deleted animal"
        })

    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})


//post animals
 
app.post("/add_animals", (req,res) => {
    try{
     const {Family,name} = req.body;

     const fileData = read_file("animals.json")

     fileData.push({
        id: v4(),
        Family,
        name
     })

     write_file("animals.json",fileData)

     res.status(201).json({
       message: "Successfully added new a animal"
     })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})


app.listen(PORT, () => {
    console.log("server is running at:", PORT);
    
})

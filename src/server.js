const express = require("express");
//creat object for express
const app = express();
const path = require('path');
const cors = require("cors");
const bcrypt = require("bcrypt");
const collection = require('./config');
app.use(cors()); // allows all origins
app.use(express.urlencoded({ extended: true }));
app.use(express.json())
//get api  route
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index");
});
app.get("/about", (req, res) => {
  res.sendFile(__dirname + "/about");
});



/*app.get("/lo", (req, res) => {
  // mongo or sql call
 
  res.send(productData)
});*/


app.post('/login', async (req, res) => {
  // just printing the recievec paylaod  
  console.log(req.body);

  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);

    const data = {
      name: req.body.userEmail,
      password: hashedPassword
    };

    //mongo insert  
    await collection.insertMany([data]);

    res.send('user created successfully')
  } catch (error) {
    console.error("Error inserting data:", error);
    res.status(500).send('Error creating user')
  }
})


app.listen("3232", () => {
  console.log("server is started on port 3232");
});

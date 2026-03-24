// require express
const express = require("express")

// create instance of express
const app = express()

// Declare a PORT
const PORT = 5001 || 5002

// create server
app.listen(PORT, (error) => {
    error ? console.log(error)
    : console.log(`Server is running on http://127.0.0.1:${PORT}`)
})

// set static files
app.use(express.static("public"));



// require checkDate middleware
const checkDate = require('./middlewares/checkDate')
app.use(checkDate)



// create test route
app.get("/test", (req, res) => {
  res.send("Test route is working fine!");
});

// set pug
app.set("view engine", "pug")
app.set("views", "./views")

// render pug routes
// home page
app.get("/", (req, res) => {
    res.render("home")
})

// services page
app.get("/services", (req, res) => {
    res.render("services")
})

// home page
app.get("/contact", (req, res) => {
    res.render("contact");
})
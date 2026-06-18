const express = require("express");
const axios = require("axios");


const app = express();
const PORT = 5000;

app.use(express.static("public"));
app.use(express.urlencoded({extended: true}));


app.set("view engine",  "ejs");

app.get("/", (req, res) => {
    res.render("index");
});


//Cocktail search
app.post("/cocktail", async (req, res) =>{
    try{
        const response = await axios.get(
            "https://www.thecocktaildb.com/api/json/v1/1/random.php"
        );
        const drink = response.data.drinks[0];

        res.render("cocktail",{
            drink: drink
        });
    }

    catch(error){
        res.render("index", {
            error: "Unable to fetch cocktail. Please try again."
        });
    }
});
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

// Register ejs-mate as the rendering engine for ejs templates
app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, "public")));  // to serve static images/css if any

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
mongoose.connect(MONGO_URL)
    .then(() => console.log("Connected to DB"))
    .catch((err) => console.log(err));




// New Listing Form
app.get("/listings/new", (req, res) => {
    res.render("listings/form1");
});

// List All Listings
app.get("/listings", async (req, res) => {
    const alllistings = await Listing.find({});
    res.render("listings/index", { alllistings });
});

// Create Listing
app.post("/listings", async (req, res) => {
    const { title, description, price, image, location, country } = req.body;
    const newListing = new Listing({ title, description, price, location, country, image });
    await newListing.save();
    res.redirect("/listings");
});

// Show a Single Listing
app.get("/listings/:id", async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show", { listing });
});

// Edit Listing Form
app.get("/listings/:id/edit", async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit", { listing });
});

// Update Listing
app.put("/listings/:id", async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndUpdate(id, req.body);
    res.redirect(`/listings/${id}`);
});

// Delete Listing
app.delete("/listings/:id", async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
});

// Start Server
app.listen(8080, () => {
    console.log("App is running on port 8080");
});

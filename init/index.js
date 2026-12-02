const mongoose = require('mongoose');
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGODB_URI = "mongodb://127.0.0.1:27017/StayVista";

main()
    .then(() => {
        console.log("MongoDB connect success");
    })
    .catch(err => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGODB_URI);
}

const initDB = async() => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: "6b0b0aeee0ffbb250d3ae1bf" }));
    await Listing.insertMany(initData.data);
    console.log("Database initialized with data.");
};

initDB();
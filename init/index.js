const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing= require("../models/listing.js");

const MONGO_URL="mongodb://localhost:27017/BYS";

main().then(()=>{
    console.log("connected to DB AIRBNB");
}).catch(err =>{
    console.log(err);   
})

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data =initData.data.map((obj)=>({...obj, owner:"6a59fb4e7f59da173d811ac1"}));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};


initDB();
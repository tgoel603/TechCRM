const express=require("express");
const cors=require("cors");
require("dotenv").config();

const db=require("./config/db");

const contactRoutes=require("./routes/contactRoutes");
const demoBookingRoutes = require("./routes/demoBookingRoutes");
const app=express();

app.use(cors());
app.use(express.json());

app.use("/api/contact",contactRoutes);
app.use("/api/demo-booking", demoBookingRoutes);
app.get("/",(req,res)=>{
    res.send("Backend Running");
});

const PORT=process.env.PORT||5000;

app.listen(PORT,()=>{
    console.log(`Server Running on ${PORT}`);
});
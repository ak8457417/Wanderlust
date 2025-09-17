import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import connectDB from "./config/mongodb.js";
import mongoose from "mongoose";

const app = express();
const port = process.env.PORT || 3000;
// connectDB()

main()
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb+srv://ak8457417:22311167abhishek@cluster0.n7p36.mongodb.net/hiq');
}

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send("API working on http://localhost:3000");
})

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
})
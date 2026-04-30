import app from "./src/App.js";
import connectDB from "./src/config/database.js";
import dotenv from "dotenv";
import router from "./src/routes/Products.routes.js";

dotenv.config();

const PORT = process.env.PORT || 4000 ;

app.use('/api/products', router);

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on PORT: ${PORT}`);
        })
    } catch (error) {
        console.log(error);
    }
}

startServer();
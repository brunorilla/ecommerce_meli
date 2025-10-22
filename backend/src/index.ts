import * as dotenv from "dotenv";
import { createApp } from "./app";

dotenv.config();

const app = createApp();

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
import express from "express";
import cors from "cors";
import { readdir } from "fs/promises";
import fs from "fs"
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import useragent from "express-useragent";
import 'dotenv/config';
import { notFoundPage } from "./pages/404.js";



const app = express();

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));

app.use(cors());
app.use(express.json());
app.use(useragent.express());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function importRoutes(directory) {
    try {
        const files = await readdir(directory);

        for (const file of files) {
            const filePath = path.join(directory, file);
            if (file.endsWith('.js')) {
                const route = await import(pathToFileURL(filePath).href);
                if (route.default) {
                    app.use(route.default);
                }
            }
        }
    } catch (error) {
        console.error("Erro ao importar rotas:", error);
    }
}

await importRoutes(path.join(__dirname, 'routes'));

app.use(async (req, res, next) => {
    return res.status(404).send(await notFoundPage())
});



process.on('uncaughtException', (error, origin) => {
    console.clear()
    console.log(`❌ |`, error, origin)
});
process.on('uncaughtExceptionMonitor', (error, origin) => {
    console.log(`❌ |`, error, origin)
});

app.listen(process.env.PORT, () => {
 //   console.clear()

    console.log(`Servidor rodando em: http://localhost:${process.env.PORT}`);
});

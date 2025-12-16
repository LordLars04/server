import cors from 'cors';
import express from 'express';
import {v4 as uuidv4} from 'uuid';
import fs from  'fs';
import {dirname} from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: false}));
if (!fs.existsSync(dataDir)) {
    
    fs.mkdirSync(dataDir);
};

if(!fs.existsSync(filePath)) {
    
    fs.writeFileSync(filePath, '[]', 'utf-8');  
};


export default app;
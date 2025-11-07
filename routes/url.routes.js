import express from 'express';
import  {authMiddleware} from '../middlewares/authmiddleware.js';
import {nanoid} from 'nanoid';
import db, { urlsTable } from '../db/models/index.js';
import { eq } from 'drizzle-orm';


const routes = express.Router();

routes.post('/shorten',authMiddleware,async (req, res) => {
    const userId = req.user.userId;
    if(!userId){
        return res.status(401).send('Unauthorized: User ID missing in token');
    }
    const code = req.body.shortCode ?? nanoid.nanoid(8);
    const targetUrl = req.body.originalUrl;
    console.log({code,targetUrl,userId});
    const [newUrl] = await db.insert(urlsTable).values({
        
        shortCode: code, targetUrl, userId 
    }).returning();

    res.send({newUrl});


});
routes.get('/:shortCode', async (req, res) => {
    const shortCode = req.params.shortCode;
    const urlEntry = await db.select({targetUrl : urlsTable.targetUrl}).from(urlsTable).where(eq(urlsTable.shortCode,shortCode)).limit(1);
    console.log(urlEntry[0].targetUrl);
    if(urlEntry.length === 0){
        return  res.status(404).send('Short URL not found');
    }
    else{
        return res.redirect(urlEntry[0].targetUrl);
    }
});
export default routes;
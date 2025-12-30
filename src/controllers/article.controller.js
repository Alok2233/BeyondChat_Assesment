import Article from "../models/Article.model.js";
import { scrapeOldestArticles } from "../services/beyondChatsScraper.service.js";

export async function scrapeAndSave(req,res){
  const data = await scrapeOldestArticles();
  let saved = 0;
  for(const item of data){
    if(!await Article.findOne({originalUrl:item.originalUrl})){
      await Article.create(item);
      saved++;
    }
  }
  res.json({saved});
}

export const getArticles = async (_,res)=>res.json(await Article.find());
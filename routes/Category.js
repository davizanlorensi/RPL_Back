import express from "express";
import Categories from '../models/Categories.mjs';
import { Op } from "sequelize";

const categoryRouter = express.Router();

categoryRouter.get("/", async (req, res) => {
    const list = await Categories.findAll();
    res.json(list);
})

categoryRouter.post("/", async (req, res) => {
    const cat = req.body;

    const count = await Categories.count({
        where: {
            Name: cat.Name,
            Id: {
                [Op.ne]: cat.Id,
            },
        }
    });

    if (count > 0) {
        res.status(550).json(cat);
        return;
    }
    
    cat.Id = cat.Id > 0 ? cat.Id : null;

    await Categories.upsert(cat);
    res.json(cat);
})

export default categoryRouter;
import express from "express";
import Athletes from '../models/Athletes.mjs';
import fs from 'fs';
import db from '../models/index.cjs';
import { QueryTypes } from "sequelize";
import { Op } from "sequelize";

const athleteRouter = express.Router();

athleteRouter.get("/", async (req, res) => {
    const list = await Athletes.findAll();
    res.json(list);
})

athleteRouter.get("/getByCategory/:categoryId", async (req, res) => {
    console.log(req.params.categoryId);
    try {
        const list = await Athletes.findAll({
            where: {
                CategoryId: req.params.categoryId
            }
        });

        list.forEach(x => {
            x.Photo = getPhoto(x.Id);
        });

        res.json(list);
    } catch (e) {
        console.log(e);
    }
})

athleteRouter.get("/getByGame/:categoryId/:gameId", async (req, res) => {
    const list = await db.sequelize.query(
        `SELECT A.* FROM "Athletes" A LEFT JOIN "game_athletes" G ON G."AthleteId" = A."Id" AND G."GameId" = :gameId WHERE G."AthleteId" IS NULL AND A."CategoryId" = :categoryId`,
        {
            replacements: {
                gameId: req.params.gameId,
                categoryId: req.params.categoryId
            },
            type: QueryTypes.SELECT
        }
    );
    res.json(list);
})

athleteRouter.get("/getPhoto/:id", async (req, res) => {
    const photo = { uri: '' };
    var bitmap = fs.readFileSync(`photos/${req.params.id}.webp`);
    let b64string = new Buffer.from(bitmap).toString('base64');
    photo.uri = b64string;
    res.json(bitmap);
})

athleteRouter.get("/:id", async (req, res) => {
    const athlete = await Athletes.findByPk(req.params.id);
    res.json(athlete);
})

athleteRouter.post("/", async (req, res) => {
    const athlete = req.body;

    const count = await Athletes.count({
        where: {
            Name: athlete.Name,
            Id: {
                [Op.ne]: athlete.Id,
            },
        }
    });

    if (count > 0) {
        res.status(550).json(athlete);
        return;
    }

    athlete.Id = athlete.Id > 0 ? athlete.Id : null;

    await Athletes.upsert(athlete);
    res.json(athlete);
})

export var getPhoto = (id) => {
    try {
        var bitmap = fs.readFileSync(`photos/${id}.webp`);
        let b64string = new Buffer.from(bitmap).toString('base64');
        return b64string;
    } catch (error) {
        console.log(error);
        return '';
    }
}

athleteRouter.delete("/:id", async (req, res) => {
    await db.sequelize.query(
        `UPDATE "Athletes" SET "Active" = false WHERE "Id" = :id`,
        {
            replacements: {
                id: req.params.id
            },
            type: QueryTypes.UPDATE
        }
    );

    res.send({});
})

export default athleteRouter;
import express from "express";
import Games from '../models/Games.mjs';
import { QueryTypes, Op } from "sequelize";
import db from '../models/index.cjs';
import { getStartOfWeek1, getEndOfWeek1, getStartOfWeek2, getEndOfWeek2, getStartOfWeek3, getEndOfWeek3, getStartOfWeek4, getEndOfWeek4, getStartOfCurrentWeek, getEndOfCurrentWeek, getMonday, getTuesday, getWednesday, getThursday, getFriday, getStartOfMonth, getEndOfMonth, getSunday, getSaturday } from "../dates.js";

const gameRouter = express.Router();

gameRouter.get("/", async (req, res) => {
    const list = await Games.findAll();
    res.json(list);
})

gameRouter.get("/:id", async (req, res) => {
    const game = await Games.findByPk(req.params.id);
    res.json(game);
})

gameRouter.get("/getByCategory/:categoryId", async (req, res) => {
    const list = await Games.findAll({
        where: { CategoryId: req.params.categoryId },
        order: [['Day', 'DESC']]
    });
    res.json(list);
})

gameRouter.get("/average/:categoryId/:week", async (req, res) => {
    const list = await db.sequelize.query(
        `SELECT (SELECT AVG(G."Time" + G."Pause") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:startCW) AND DATE(:endCW) AND C."Id" = :categoryId) AS "CurrentTotal",
                (SELECT AVG(G."Time") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:startCW) AND DATE(:endCW) AND C."Id" = :categoryId) AS "CurrentEffective",
                (SELECT AVG(G."Time" + G."Pause") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:start1W) AND DATE(:end1W) AND C."Id" = :categoryId) AS "FirstWTotal",
                (SELECT AVG(G."Time") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:start1W) AND DATE(:end1W) AND C."Id" = :categoryId) AS "FirstWEffective",
                (SELECT AVG(G."Time" + G."Pause") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:start2W) AND DATE(:end2W) AND C."Id" = :categoryId) AS "SecondWTotal",
                (SELECT AVG(G."Time") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:start2W) AND DATE(:end2W) AND C."Id" = :categoryId) AS "SecondWEffective",
                (SELECT AVG(G."Time" + G."Pause") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:start3W) AND DATE(:end3W) AND C."Id" = :categoryId) AS "ThirdWTotal",
                (SELECT AVG(G."Time") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:start3W) AND DATE(:end3W) AND C."Id" = :categoryId) AS "ThirdWEffective",
                (SELECT AVG(G."Time" + G."Pause") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:start4W) AND DATE(:end4W) AND C."Id" = :categoryId) AS "FourthWTotal",
                (SELECT AVG(G."Time") FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") BETWEEN DATE(:start4W) AND DATE(:end4W) AND C."Id" = :categoryId) AS "FourthWEffective"`,
        {
            replacements: {
                categoryId: req.params.categoryId,
                startCW: getStartOfCurrentWeek(new Date(req.params.week + 'T00:00:00')),
                endCW: getEndOfCurrentWeek(new Date(req.params.week + 'T00:00:00')),
                start1W: getStartOfWeek1(new Date(req.params.week + 'T00:00:00')),
                end1W: getEndOfWeek1(new Date(req.params.week + 'T00:00:00')),
                start2W: getStartOfWeek2(new Date(req.params.week + 'T00:00:00')),
                end2W: getEndOfWeek2(new Date(req.params.week + 'T00:00:00')),
                start3W: getStartOfWeek3(new Date(req.params.week + 'T00:00:00')),
                end3W: getEndOfWeek3(new Date(req.params.week + 'T00:00:00')),
                start4W: getStartOfWeek4(new Date(req.params.week + 'T00:00:00')),
                end4W: getEndOfWeek4(new Date(req.params.week + 'T00:00:00'))
            },
            type: QueryTypes.SELECT
        }
    );

    res.json(list);
})

gameRouter.get("/weekAverage/:categoryId/:week", async (req, res) => {
    const list = await db.sequelize.query(
        `SELECT (SELECT G."Time" + G."Pause" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:monday) AND C."Id" = :categoryId) AS "MonTotal",
                (SELECT G."Time" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:monday) AND C."Id" = :categoryId) AS "MonEffective",
                (SELECT G."Time" + G."Pause" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:tuesday) AND C."Id" = :categoryId) AS "TueTotal",
                (SELECT G."Time" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:tuesday) AND C."Id" = :categoryId) AS "TueEffective",
                (SELECT G."Time" + G."Pause" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:wednesday) AND C."Id" = :categoryId) AS "WedTotal",
                (SELECT G."Time" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:wednesday) AND C."Id" = :categoryId) AS "WedEffective",
                (SELECT G."Time" + G."Pause" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:thursday) AND C."Id" = :categoryId) AS "ThuTotal",
                (SELECT G."Time" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:thursday) AND C."Id" = :categoryId) AS "ThuEffective",
                (SELECT G."Time" + G."Pause" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:friday) AND C."Id" = :categoryId) AS "FriTotal",
                (SELECT G."Time" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:friday) AND C."Id" = :categoryId) AS "FriEffective",
                (SELECT G."Time" + G."Pause" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:sat) AND C."Id" = :categoryId) AS "SatTotal",
                (SELECT G."Time" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:sat) AND C."Id" = :categoryId) AS "SatEffective",
                (SELECT G."Time" + G."Pause" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:sunday) AND C."Id" = :categoryId) AS "SunTotal",
                (SELECT G."Time" FROM "Games" G JOIN "Categories" C ON C."Id" = G."CategoryId"
                    WHERE DATE(G."Day") = DATE(:sunday) AND C."Id" = :categoryId) AS "SunEffective"`,
        {
            replacements: {
                categoryId: req.params.categoryId,
                monday: getMonday(new Date(req.params.week + 'T00:00:00')),
                tuesday: getTuesday(new Date(req.params.week + 'T00:00:00')),
                wednesday: getWednesday(new Date(req.params.week + 'T00:00:00')),
                thursday: getThursday(new Date(req.params.week + 'T00:00:00')),
                friday: getFriday(new Date(req.params.week + 'T00:00:00')),
                sat: getSaturday(new Date(req.params.week + 'T00:00:00')),
                sunday: getSunday(new Date(req.params.week + 'T00:00:00'))
            },
            type: QueryTypes.SELECT
        }
    );

    res.json(list);
})

gameRouter.post("/", async (req, res) => {
    const game = req.body;

    const count = await Games.count({
        where: {
            Day: game.Day.split('T')[0],
            CategoryId: game.CategoryId,
            Id: {
                [Op.ne]: game.Id,
            },
        }
    });

    if (count > 0) {
        res.status(550).json(game);
        return;
    }

    game.Id = game.Id > 0 ? game.Id : null;

    try {

        await Games.upsert(game);
        res.json(game);
    } catch (e) {
        console.log(e);
    }
})

gameRouter.delete("/:id", async (req, res) => {
    await Games.destroy({
        where: {
            Id: req.params.id,
        },
    });
    res.json({});
})

export default gameRouter;
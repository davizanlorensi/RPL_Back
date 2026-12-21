import express from "express";
import GameAthletes from '../models/GameAthletes.mjs';
import db from '../models/index.cjs';
import { QueryTypes } from "sequelize";
import { Op } from "sequelize";

const gameAthleteRouter = express.Router();

gameAthleteRouter.get("/", async (req, res) => {
    const list = await GameAthletes.findAll();
    res.json(list);
})

gameAthleteRouter.get("/getByGame/:gameId", async (req, res) => {
    const list = await db.sequelize.query(
        `SELECT A."Name", A."CategoryId", G.* FROM "game_athletes" G JOIN "Athletes" A ON A."Id" = G."AthleteId" WHERE G."GameId" = :gameId ORDER BY "Number" ASC`,
        {
            replacements: {
                gameId: req.params.gameId
            },
            type: QueryTypes.SELECT
        }
    );

    res.json(list);
})

gameAthleteRouter.get("/:gameId/:athleteId", async (req, res) => {
    const list = await db.sequelize.query(
        `SELECT A."Name", G.* FROM "game_athletes" G JOIN "Athletes" A ON A."Id" = G."AthleteId" WHERE G."GameId" = :gameId AND A."Id" = :athleteId`,
        {
            replacements: {
                gameId: req.params.gameId,
                athleteId: req.params.athleteId
            },
            type: QueryTypes.SELECT
        }
    );

    res.json(list[0]);
})

gameAthleteRouter.post("/", async (req, res) => {
    const gameAthlete = req.body;
    console.log(gameAthlete);

    const count = await GameAthletes.count({
        where: {
            [Op.and]: [{
                GameId: gameAthlete.GameId,
                AthleteId: {
                    [Op.ne]: gameAthlete.AthleteId,
                },
            }, {
                [Op.or]: [{ Number: gameAthlete.Number }, { AthleteId: gameAthlete.AthleteId }],
            }
            ]
        }
    });

    if (count > 0) {
        res.status(550).json(gameAthlete);
        return;
    }

    gameAthlete.Id = gameAthlete.Id > 0 ? gameAthlete.Id : null;

    await GameAthletes.upsert(gameAthlete);
    res.json(gameAthlete);
})

gameAthleteRouter.post("/Pay/:gameId/:athleteId/:paymentType", async (req, res) => {
    await db.sequelize.query(
        `UPDATE "game_athletes" SET "Payed" = true, "Payment" = :paymentType WHERE "GameId" = :gameId AND "AthleteId" = :athleteId`,
        {
            replacements: {
                gameId: req.params.gameId,
                athleteId: req.params.athleteId,
                paymentType: req.params.paymentType
            },
            type: QueryTypes.UPDATE
        }
    );
    res.json({});
})

gameAthleteRouter.delete("/:gameId/:athleteId", async (req, res) => {
    await GameAthletes.destroy({
        where: {
            AthleteId: req.params.athleteId,
            GameId: req.params.gameId
        },
    });
    res.json({});
})

export default gameAthleteRouter;
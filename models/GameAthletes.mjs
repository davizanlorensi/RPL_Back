import { DataTypes } from "sequelize";
import db from './index.cjs';

const GameAthletes = db.sequelize.define("game_athletes", {
    AthleteId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    GameId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
    },
    MinutesPlayed: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    Payed: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    },
    Payment: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Number: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
});

export default GameAthletes;
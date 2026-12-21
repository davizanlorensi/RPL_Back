import { DataTypes } from "sequelize";
import db from './index.cjs';

const Athletes = db.sequelize.define("Athletes", {
    Id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    Name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    CategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    Active: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    }
});

export default Athletes;
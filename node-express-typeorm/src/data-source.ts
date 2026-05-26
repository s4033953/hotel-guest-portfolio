import "reflect-metadata";
import { DataSource } from "typeorm";
import { Week7User } from "./entity/User";

export const AppDataSource = new DataSource({
  type: "mssql",
  host: "dipto-database.cn2ems8y2mfe.ap-southeast-2.rds.amazonaws.com",
  username: "s4033953",
  password: "Q1w2e3r4t5!",
  database: "s4033953",
      options: {
        encrypt: false, // Use this for Azure SQL Database
        //trustedConnection: false // Use this for Windows Authentication (if applicable)
    },
  // synchronize: true will automatically create database tables based on entity definitions
  // and update them when entity definitions change. This is useful during development
  // but should be disabled in production to prevent accidental data loss.
  synchronize: false,
  logging: true,
  entities: [Week7User],
  migrations: [],
  subscribers: [],
});

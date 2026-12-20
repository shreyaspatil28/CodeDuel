import dotenv from "dotenv";

dotenv.config();

const requiredVariables = [
    "PORT",
    "CLIENT_ORIGIN",
    "DATABASE_URL"
];

for (const variable of requiredVariables) {
    if (!process.env[variable]) {
        throw new Error(`Missing required variable : ${variable}`);
    }
}

const port = Number(process.env.PORT);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid port number");
}

export const env = {
    PORT: port,
    CLIENT_ORIGIN: process.env.CLIENT_ORIGIN,
    DATABASE_URL: process.env.DATABASE_URL
};
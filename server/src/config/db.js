import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";
import { env } from "./env.js";

const adapter = new PrismaPg({      //PostgreSQL Adapter
    connectionString: env.DATABASE_URL
});

const prisma = new PrismaClient({      //Prisma Client instance
    adapter
});

export default prisma;
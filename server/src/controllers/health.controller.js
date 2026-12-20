import prisma from "../config/db.js";

const healthcontroller = async (req, res, next) => {  //asynchronous controller
    try {
        const users = await prisma.$queryRaw`SELECT 1`;
        res.status(200).json({
            status: "ok",
            db: "up"
        });
    } 
    catch(error) {
        next(error);
    }
};

export default healthcontroller;
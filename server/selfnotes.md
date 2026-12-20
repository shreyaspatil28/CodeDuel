Functionalities of different tools:
1. Express : HTTP server and routing (Instead of writing http server, express already provides functionality)
2. CORS : Communication for frontend and backend
3. dotenv : loads environment variables
4. Prisma : Database ORM
5. Nodemon : Automatically restarts the server on changing code

`npm run dev` substitutes the `dev` with content written in scripts

Why store variables in a Database? If we store data in variables in JavaScript they will be lost when server is stopped

Prisma Commands to connect database:
Initialise prisma : `npx prisma init --datasource-provider postgresql`
Validate prisma schema : `npx prisma validate`
Database migration : `npx prisma migrate dev --name init`
Generate prisma client : `npx prisma generate`

asynchronous controller functions perform operations that take time without blocking the Node.js event loop

CORS stands for Cross Origin Resource Sharing
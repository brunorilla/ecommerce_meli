import swaggerJsdoc from "swagger-jsdoc";
import { config } from "./config/environment";

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Mercado Libre E-Commerce API",
            version: "1.0.0",
            description: "API for searching and viewing products from Mercado Libre",
            contact: {
                name: `${config.AUTHOR_NAME} ${config.AUTHOR_LASTNAME}`,
            },
        },
        servers: [
            {
                url: `http://localhost:${config.PORT}`,
                description: "Development server",
            },
        ],
        tags: [
            {
                name: "Products",
                description: "Product search and details endpoints",
            },
            {
                name: "Health",
                description: "Health check endpoints",
            },
        ],
    },
    apis: ["./src/routes/*.ts", "./src/controllers/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);

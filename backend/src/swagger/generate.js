import swaggerAutogen from "swagger-autogen";

const doc = {
  info: {
    title: "Medicine API",
    description: "API Documentation",
    version: "1.0.0",
  },
  host: "localhost:5000",
  schemes: ["http"],
  securityDefinitions: {
    AuthToken: {
      type: "apiKey",
      in: "header",
      name: "auth-token",
    },
  },
  security: [
    {
      AuthToken: [],
    },
  ],
  definitions: {
    Medicine: {
      name: "Napa Extra",
      genericName: "Paracetamol + Caffeine",
      price: 15.00,
      category: "Other",
      manufacturer: "Beximco Pharmaceuticals",
      stock: 200,
      expiryDate: "2026-12-31",
      dosageForm: "Tablet",
      strength: "500mg",
      description: "Used for mild to moderate pain relief and fever reduction.",
      requiresPrescription: false
    }
  }
};


const outputFile = "./src/swagger/swagger.json";

const routes = [
  "./src/index.js",
];

swaggerAutogen()(outputFile, routes, doc);
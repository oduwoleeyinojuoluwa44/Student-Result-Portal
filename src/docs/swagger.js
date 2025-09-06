const swaggerJSDoc = require('swagger-jsdoc');

// Swagger definition.  Adjust info fields and host as needed.
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Student Result Portal API',
    version: '1.0.0',
    description: 'API documentation for the Student Result Portal backend.',
  },
  servers: [
    {
      url: `http://localhost:${process.env.APP_PORT || 3000}`,
      description: 'Development server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
};

const options = {
  swaggerDefinition,
  // Paths to files containing OpenAPI definitions; the jsdoc comments in route
  // files can be parsed to build out the specification automatically.
  apis: [
    './src/routes/*.js',
    './src/models/*.js',
  ],
};

// Initialize swagger-jsdoc -> returns validated Swagger spec in JSON format
const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
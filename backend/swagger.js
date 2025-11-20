import swaggerJSDOC from "swagger-jsdoc"
import swaggerUi from "swagger-ui-express"

const options = {
    definition:{
        openapi : "3.0.0",
        info:{
            title: "Authentication API",
            version : "1.0.0",
            description: "API documentation for Authentication system (Register, Login, GetUser)"
        },
        servers:[
            {
                url: "http://localhost:5000/api",
                description:"Local deployment Server"
            }
        ],
        components:{
            securitySchemes :{
                AuthToken:{
                    type:"apiKey",
                    in:"header",
                    name:"auth-token",
                    description:"Enter your token directly"
                }
            }
        },
        security:[
            {
                AuthToken:[]
            }
        ]
    },
    apis:["./routes/*.js"]
}

const swaggerspec = swaggerJSDOC(options);

export function setUpSwagger(app){
    app.use("/api-docs",swaggerUi.serve, swaggerUi.setup(swaggerspec))
}
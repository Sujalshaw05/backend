const express=require("express")
const app =express()
const YAML=require("yaml")
const fs=require("fs")
const path=require("path")
const swaggerUi=require("swagger-ui-express")

const filepath=path.join(
    __dirname,
    
    "openapi.yaml"
)
const filecontent=fs.readFileSync(filepath,"utf8");
const swaggerDocument=YAML.parse(filecontent)
app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerDocument))
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
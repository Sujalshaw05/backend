const procedures=require("../procedures/cartProcedures.js")
function rpcHandler(req,res){
    try{
        const {method,params} = req.body;
        if(!method ||typeof method !=="string"){
            return  res.status(400).json({
                success: false,
                error: "Invalid method"
            });
        }
        const procedure=procedures[method];
        if (typeof procedure !== "function") {

            return res.status(404).json({
                success: false,
                error: "Procedure not found"
            });

        }
        const result=procedure(params||{});
        res.status(200).json({
            success:true,
            result
        })
        
    }catch(error){
        return res.status(400).json({
            success:false,
            error:error.message
        })
    }
}
module.exports=rpcHandler;
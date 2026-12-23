const rpcClient=require("./rpcClient.js")
async function main(){
    try{
        const cartResult=await rpcClient.call(
             "calculateCartTotal",
            {
                items: [
                    { price: 500, quantity: 2 },
                    { price: 300, quantity: 1 }
                ]
            } 
        )
        console.log("cart result", cartResult)
         const discountResult = await rpcClient.call(
            "applyDiscount",
            {
                total: cartResult.total,
                discountPercentage: 10
            }
        );
        console.log("Discount Result:", discountResult);
    }catch(error){
        console.error(error.message)
    }
}
main()
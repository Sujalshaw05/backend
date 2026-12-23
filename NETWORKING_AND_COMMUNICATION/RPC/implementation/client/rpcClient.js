const BASE_URL="https://localhost:3000";
async function call (method, params={}){
    const response=await fetch(`${BASE_URL}/rpc`,{
        method:"POST",
        headers:{
            "Content-Type": "application/json"
        },
        body:JSON.stringify({
            method,
            params
        })
        
    })
    const data = await response.json();
    if(!response.ok){
        throw new Error(data.error|| "RPC request failed")
    }
    return data.result
}
module.exports={
    call
}
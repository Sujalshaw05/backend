async function get(){
try{
    const result= await fetch("http://localhost:3000/api/products");
    const data = await result.json();
    console.log(data.data);

}catch(error){
    console.error(error.message);
}
}
get()
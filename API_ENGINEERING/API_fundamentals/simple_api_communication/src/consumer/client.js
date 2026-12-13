async function getStudents(){
    try{
        
    
    const response=await fetch("http://localhost:3000/students/2");
    if(!response.ok){
        throw new Error(`error occured${response.status}`);
        
    }
    const student=await response.json();
    console.log(student);
    }catch(error){
        console.error('request erroe',error.messeg)
    }
}
getStudents()
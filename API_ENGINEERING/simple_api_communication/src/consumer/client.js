async function getStudents(){
    const response=await fetch("http://localhost:3000/get");
    const student=await response.json();
    console.log(student);
}
getStudents()
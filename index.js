console.log("message 1: Iam first");
setTimeout(() => {
    console.log("message 2: Iappear after 2 second");

},2000);
console.log("message 3: Iam third");

//Exercise2

function processstudent(name, callback){
    console.log("student name:",name);
    callback();

}

function showMessage(){
    console.log("student registration complted!");

}
processstudent("Zahra",showMessage);

//Exercise3

const registration = new
Promise((resolve,reject) => {
    let registrationSuccessfull = true;
    if (registrationSuccessfull){
        resolve("student registred successfully!");

    }else{
        reject("student registration failed!");

    }

});

registration
.then((result) =>{
    console.log(result);
})
.catch((error) =>{
    console.log(error);

});

//Exercise4

function getstudent(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({
                name: "zahra",
                course: "javascript"
            });
        },200)
    });
}
async function displayStudent(){
    const student = await getstudent();
    console.log("student Name:",student.name);
    console.log("course",student.course);
}
displayStudent();

//Exercise5

async function getuser(){
    try{
        const response = await fetch("http://jsonplaceholder.typicode.com/users");
        if(!response.ok){
            throw new Error("failed to fetch users!");
        }
        const users = await response.json();
        console.log(users);
    
    } catch (error){
        console.log("Error:",error.message);
    }
}
getuser();
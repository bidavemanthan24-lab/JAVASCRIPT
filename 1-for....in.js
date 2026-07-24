let student = {
    name: "Manthan",
    age: 20,
    course: "Diploma"
};

for (let key in student) {
    console.log(key);
     console.log("Current Value:", student[key]);
}

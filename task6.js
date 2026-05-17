// 1. Student Attendance System

let presentStudents = ["Rahul", "Naveen", "Sandeep"];

let absentStudents = ["Vijay", "Bharath"];

let allStudents = [...presentStudents, ...absentStudents ];

allStudents.push("Rohit");

console.log(allStudents);


// Output:
// [ 'Rahul', 'Naveen', 'Sandeep', 'Vijay', 'Bharath', 'Rohit' ]   



// 2. E-Commerce Cart

let mobile = {brand: "IQOO",price: 45000};

let charger = {type: "Fast Charger",watt: 125};

let productDetails = {
    mobile,
    charger,
    deliveryDate: "17-May-2026"
};

console.log(productDetails);

//output:
// {
//   mobile: { brand: 'IQOO', price: 45000 },
//   charger: { type: 'Fast Charger', watt: 125 },
//   deliveryDate: '17-May-2026'
// }


// 3. Food Delivery App

function orderFood(items){

    console.log("Total items ordered:", items.length);

    console.log("First item:", items[0]);

    console.log("Last item:", items[items.length - 1]);

}

orderFood(["Pizza", "Burger", "Biryani", "Coke"]);


// Output:
// Total items ordered: 4
// First item: Pizza
// Last item: Coke


// 4. Employee Salary Filter

let employees = [
    { name: "Sandeep", salary: 60000 },
    { name: "Vijay", salary: 45000 },
    { name: "Bharath", salary: 70000 },
    { name: "Naveen", salary: 40000 }
];

let filteredEmployees = employees.filter(employee => employee.salary > 50000);
console.log(filteredEmployees);

// Output:
// [
//   { name: "Sandeep", salary: 60000 },
//   { name: "Bharath", salary: 70000 }
// ]



// 5. Online Game Score Board

let scores = [100, 200, 150, 250, 300];

let totalScore = scores.reduce((total, score) => {return total + score;}, 0);

console.log("Total Score: ", totalScore);

// Output:
// Total Score: 1000
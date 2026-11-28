
let courses = [
    "MERN Stack Development",
    "Web Development",
    "Database Management",
    "Cloud Computing"
];

// 1. Display number of available courses
console.log("Total Courses:", courses.length);

// 2. Add a new course
courses.push("Data Structures");

// 3. Display updated course array
console.log("Updated Courses:", courses);

// 4. Check whether MERN Stack Development is present
console.log(courses.includes("MERN Stack Development"));



let product = {
    name: "Wireless Mouse",
    price: 800,
    category: "Computer Accessories",
    stock: 25
};

// 1. Display product name and price
console.log("Product Name:", product.name);
console.log("Product Price:", product.price);

// 2. Change the price
product.price = 750;

// 3. Add a new property brand
product.brand = "Logitech";

// 4. Display updated product object
console.log("Updated Product:", product);

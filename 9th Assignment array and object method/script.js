console.log("<-- Array Method -->");
// 1. Array Method: push()
let arr = [1, 2, 3];
arr.push(4);
console.log(arr);
// Output:
// [1, 2, 3, 4]


// 2. Array Method: pop()
let arr = [10, 20, 30];
arr.pop();
console.log(arr);
// Output:
// [10, 20]

// 3. Array Method: unshift()
let arr = [2, 3];
arr.unshift(1);
console.log(arr);
// Output:
// [1, 2, 3]

// 4. Array Method: shift()
let arr = [10, 20, 30];
arr.shift();
console.log(arr);
// Output:
// [20, 30]

// 5. Array Method: indexOf()
let arr = ["HTML", "CSS", "JS"];
console.log(arr.indexOf("CSS"));
// Output:
// 1


// 6. Array Method: includes()
let arr = [10, 20, 30];
console.log(arr.includes(20));
// Output:
// true

// 7. Array Method: slice()
let arr = [1, 2, 3, 4];
let result = arr.slice(1, 3);
console.log(result);
// Output:
// [2, 3]



// 8. Array Method: splice()
let arr = [1, 2, 4];
arr.splice(2, 0, 3);
console.log(arr);
// Output:
// [1, 2, 3, 4]


// 9. Array Method: concat()
let arr1 = [1, 2];
let arr2 = [3, 4];
let result = arr1.concat(arr2);
console.log(result);
// Output:
// [1, 2, 3, 4]


// 10. Array Method: join()
let arr = ["Hello", "World"];
console.log(arr.join(" "));
// Output:
// Hello World


// 11. Array Method: reverse()
let arr = [1, 2, 3];
arr.reverse();
console.log(arr);
// Output:
// [3, 2, 1]



// 12. Array Method: sort()
let arr = [5, 2, 8, 1];
arr.sort();
console.log(arr);
// Output:
// [1, 2, 5, 8]


// 1. Object Method: Object.keys()
let student = {
    name: "Shubh",
    age: 19,
    course: "MERN"
};
console.log(Object.keys(student));
// Output:
// ["name", "age", "course"]



// 2. Object Method: Object.values()
let student = {
    name: "Shubh",
    age: 19
};
console.log(Object.values(student));
// Output:
// ["Shubh", 19]



// 3. Object Method: Object.entries()
let student = {
    name: "Shubh",
    age: 19
};
console.log(Object.entries(student));
// Output:
// [["name","Shubh"],["age",19]]



// 4. Object Method: Object.fromEntries()
let data = [
    ["name","Rahul"],
    ["age",20]
];
console.log(Object.fromEntries(data));
// Output:
// {name:"Rahul", age:20}



// 5. Object Method: Object.assign()
let obj1 = {
    name:"Shubh"
};
let obj2 = {
    age:19
};
console.log(Object.assign({},obj1,obj2));
// Output:
// {name:"Shubh", age:19}



// 6. Object Method: Object.freeze()
let user = {
    name:"Amit"
};
Object.freeze(user);
user.name="John";
console.log(user);
// Output:
// {name:"Amit"}



// 7. Object Method: Object.seal()
let user = {
    age:20
};
Object.seal(user);
user.age=21;
console.log(user);
// Output:
// {age:21}


// 8. Object Method: Object.hasOwn()
let user = {
    name:"Raj"
};
console.log(Object.hasOwn(user,"name"));
// Output:
// true



// 9. Object Method: hasOwnProperty()
let user = {
    age:20
};
console.log(user.hasOwnProperty("age"));
// Output:
// true



// 10. Object Method: Object.create()

let parent = {
    city:"Nagpur"
};
let child = Object.create(parent);
console.log(child.city);
// Output:
// Nagpur



// 11. Object Method: Object.getPrototypeOf()
let parent = {
    city: "Nagpur"
};
let child = Object.create(parent);
console.log(Object.getPrototypeOf(child));
// Output:
// { city: "Nagpur" }


// 12. Object Method: Object.setPrototypeOf()
let parent = {
    country: "India"
};
let obj = {};
Object.setPrototypeOf(obj, parent);
console.log(obj.country);
// Output:
// India

// 13. Object Method: Object.is()
let a = 10;
let b = 10;
console.log(Object.is(a, b));
// Output:
// true

// 14. Object Method: Object.defineProperty()
let obj = {};
Object.defineProperty(obj, "name", {
    value: "Shubh",
    writable: true
});
console.log(obj.name);
// Output:
// Shubh

// 15. Object Method: Object.defineProperties()
let obj = {};
Object.defineProperties(obj, {
    name: {
        value: "Shubh"
    },
    age: {
        value: 20
    }
});
console.log(obj);
// Output:
// { name:"Shubh", age:20 }

// 16. Object Method: Object.getOwnPropertyNames()
let obj = {
    name: "Shubh",
    age: 20
};
console.log(Object.getOwnPropertyNames(obj));
// Output:
// ["name", "age"]

// 17. Object Method: Object.getOwnPropertySymbols()
let id = Symbol("id");
let obj = {
    name: "Shubh",
    [id]: 101
};
console.log(Object.getOwnPropertySymbols(obj));
// Output:
// [Symbol(id)]

// 18. Object Method: Object.preventExtensions()
let obj = {
    name: "Shubh"
};
Object.preventExtensions(obj);
obj.age = 20;
console.log(obj);
// Output:
// { name:"Shubh" }

// 19. Object Method: Object.isExtensible()
let obj = {
    name: "Shubh"
};
Object.preventExtensions(obj);
console.log(Object.isExtensible(obj));
// Output:
// false

// 20. Object Method: Object.isFrozen()
let obj = {
    name: "Shubh"
};
Object.freeze(obj);
console.log(Object.isFrozen(obj));
// Output:
// true

// 21. Object Method: Object.isSealed()
let obj = {
    name: "Shubh"
};
Object.seal(obj);
console.log(Object.isSealed(obj));
// Output:
// true
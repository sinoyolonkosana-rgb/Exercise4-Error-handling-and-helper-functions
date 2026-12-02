// TODO: Create a function that validates user input 
function validateUserInput(name,age) {
    try {
        if (typeof name !== 'string') {
            throw new Error("Input must be a valid string");
        }
        if (typeof age !== "number" || age <= 0) {
            throw new Error("Age must be a positive number");
        }
        return `Valid user { name: ${name}, age: ${age} }`;
    } catch (error) {
        return `Validation error: ${error.message}`;
    } finally {
        console.log("Validation check completed.");
    }
}
console.log(validateUserInput("John", 30)); // Valid user { name: John, age: 30 }   
// TODO: Create a function that demonstrates multiple error types 
function demonstrateMultipleErrorTypes(type) {
    try {
        if (type === "reference") {
            console.log(undefinedVariable);
        } else if (type === "type") {
            let num = 10;
            num();
        } else if (type === "range") {
            let arr = new Array(-1);
        } else if (type === "syntax") {
            eval("let x = ;");
        } else {
            throw new Error("unknown error type-please use 'reference', 'type', 'range', or 'syntax'");
        }
    } catch (error) {
        console.log(`${error.name}: ${error.message}`);
    }finally{
        console.log("Error demonstration completed.")

    }
}
demonstrateMultipleErrorTypes("reference"); // ReferenceError: undefinedVariable is not defined
demonstrateMultipleErrorTypes("type"); // TypeError: num is not a function
demonstrateMultipleErrorTypes("range"); // RangeError: Invalid array length
demonstrateMultipleErrorTypes("syntax"); // SyntaxError: Unexpected token ';'
// TODO: Create a collection of helper functions for string manipulation 
function capitalize(str) {
    try {
            if (typeof str !== 'string') {
                throw new Error("Input must be a string");
        }
        return str.charAt(0).toUpperCase() + str.slice(1);
    } catch (error) {
        console.log(`Error: ${error.message}`);
        return "";
    }
}

    function reverseString(str) {
        try {
            if (typeof str !== 'string') {
                throw new Error("Input must be a string");
            }
            return str.split("").reverse().join("");
        } catch (error) {
            console.log(`Error: ${error.message}`);
            return "";
        }
    }

    function countwords(str) {
        try {
            if (typeof str !== 'string') {
                throw new Error("Input must be a string");
            }
            return str.trim() ? str.trim().split(/\s+/).length : 0;
        } catch (error) {
            console.log(`Error: ${error.message}`);
            return 0;
        }
    }
    function isPalindrome(str) {
        try {
            if (typeof str !== 'string') {
                throw new Error("Input must be a string");
            }
            let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
            return cleaned === cleaned.split("").reverse().join("");
        } catch (error) {
            console.log(`Error: ${error.message}`);
            return false;
        }
    }
console.log(capitalize("hello")); // Hello
console.log(reverseString("hello")); // olleh
console.log(countwords("Hello world!")); // 2
console.log(isPalindrome("A man, a plan, a canal: Panama")); // true
// TODO: Create helper functions for array operations 
function sumArray(arr) {
    try {
        if (!Array.isArray(arr)) { throw new Error("Input must be an array"); }
        let total = 0;
        for (let num of arr) {
            total += num;
        }
        return total;
    } catch (error) {
        return `Error: ${error.message}`;
    }
}

function findMax(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        return "Input must be a non-empty array";
    }
    return Math.max(...arr);
}

function removeDuplicates(arr) {
    if (!Array.isArray(arr)) {
        return "Input must be an array";
    }
    return [...new Set(arr)];
}

function filterEvenNumbers(arr) {
    if (!Array.isArray(arr)) {
        return "Input must be an array";
    }
    return arr.filter(num => num % 2 === 0);
}
  console.log(sumArray([1, 2, 3, 4])); // 10
  console.log(findMax([1, 2, 3, 4])); // 4
  console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]
  console.log(filterEvenNumbers([1, 2, 3, 4])); // [2, 4]      
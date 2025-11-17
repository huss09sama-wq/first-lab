const maxOfTwoNumbers = (x, y) => {
  if (x >= y) {
    return x;
  } else {
    return y;
  }
}

console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));

function isAdult(age) {
    return age >= 18 ? 'Adult' : 'Minor';
}
console.log('Exercise 2 Result:', isAdult(21));


function isCharAVowel(char) {
    if (typeof char !== 'string' || char.length !== 1) {
        return false;
    }

    const lowerChar = char.toLowerCase();

    const vowels = ['a', 'e', 'i', 'o', 'u'];

    return vowels.includes(lowerChar);
}
console.log('Exercise 3 Result:', isCharAVowel("a"));

function generateEmail(name, domain) {
    const localPart = name.toLowerCase().replace(/ /g, '.');

    const emailAddress = `${localPart}@${domain}`;

    return emailAddress;
}
console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));

function greetUser(name, timeOfDay) {
    const time = timeOfDay.toLowerCase();
    let greeting = "";

    switch (time) {
        case "morning":
            greeting = "Good morning";
            break;
        case "afternoon":
            greeting = "Good afternoon";
            break;
        case "evening":
            greeting = "Good evening";
            break;
        default:
            greeting = "Hello";
    }

    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);

    return `${greeting}, ${capitalizedName}!`;
}
console.log('Exercise 5 Result:', greetUser("Sam", "morning"));

function maxOfThree(num1, num2, num3) {
    if (num1 >= num2 && num1 >= num3) {
        return num1;
    } else if (num2 >= num1 && num2 >= num3) {
        return num2;
    } else {
        return num3;
    }
}
console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));

function calculateTip(billAmount, tipPercentage) {
    const tipDecimal = tipPercentage / 100;

    const tipAmount = billAmount * tipDecimal;
    
    return tipAmount;
}
console.log('Exercise 7 Result:', calculateTip(50, 20));

function convertTemperature(temperature, scale) {
    const standardizedScale = scale.toUpperCase();
    let convertedTemp = 0;

    switch (standardizedScale) {
        case 'C':
            convertedTemp = (temperature * 9 / 5) + 32;
            console.log(`${temperature}°C is being converted to Fahrenheit.`);
            break;

        case 'F':
            convertedTemp = (temperature - 32) * 5 / 9;
            console.log(`${temperature}°F is being converted to Celsius.`);
            break;

        default:
            return "Error: Invalid scale provided. Please use 'C' or 'F'.";
    }
    return parseFloat(convertedTemp.toFixed(2));
}
console.log('Exercise 8 Result:', convertTemperature(32, "C"));

function basicCalculator(num1, num2, operation) {
    const op = operation.toLowerCase();
    let result;

    switch (op) {
        case 'add':
            result = num1 + num2;
            break;

        case 'subtract':
            result = num1 - num2;
            break;

        case 'multiply':
            result = num1 * num2;
            break;

        case 'divide':
            if (num2 === 0) {
                return "Error: Cannot divide by zero.";
            }
            result = num1 / num2;
            break;

        default:
            return `Error: Invalid operation '${operation}'. Please use 'add', 'subtract', 'multiply', or 'divide'.`;
    }

    if (typeof result === 'number') {
        return parseFloat(result.toFixed(2));
    }
    
    return result;
}
console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));
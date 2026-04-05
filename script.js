// --- Question 8---
function toMeters(km) {
    return km * 1000;
}

function toFeet(km) {
    return km * 3280.84;
}

function toInches(km) {
    return km * 39370.1;
}

function toCentimeters(km) {
    return km * 100000;
}

function mainDistance() {
    var distanceInKm = prompt("Enter distance between two cities in KM:");
    distanceInKm = parseFloat(distanceInKm);

    console.log("Meters: " + toMeters(distanceInKm));
    console.log("Feet: " + toFeet(distanceInKm));
    console.log("Inches: " + toInches(distanceInKm));
    console.log("Centimeters: " + toCentimeters(distanceInKm));
    alert("Results printed in Console (F12)");
}


// --- Question 9---
function calculateOvertime() {
    var hoursWorked = prompt("Enter total hours worked by employee:");
    hoursWorked = parseInt(hoursWorked);
    var overtimeRate = 12.00;
    var standardHours = 40;

    if (hoursWorked > standardHours) {
        var overtimeHours = hoursWorked - standardHours;
        var totalOvertimePay = overtimeHours * overtimeRate;
        alert("Your overtime pay is: Rs. " + totalOvertimePay.toFixed(2));
    } else {
        alert("No overtime pay for hours under 40.");
    }
}


// --- Question 10 ---
function cashierSystem() {
    var amount = prompt("Enter amount to withdraw (e.g., 470):");
    amount = parseInt(amount);

    // Hundred notes
    var hundreds = Math.floor(amount / 100);
    var remainingAfterHundreds = amount % 100;

    // Fifty notes
    var fifties = Math.floor(remainingAfterHundreds / 50);
    var remainingAfterFifties = remainingAfterHundreds % 50;

    // Ten notes
    var tens = Math.floor(remainingAfterFifties / 10);

    alert("You will have " + hundreds + " hundred notes, " + fifties + " fifty notes, and " + tens + " ten notes.");
}
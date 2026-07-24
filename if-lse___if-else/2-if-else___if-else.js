let age = 8;

if (age < 18) {
    console.log("Not eligible for voting.");
} else if (age <= 22) {
    console.log("Eligible for voting and college student.");
} else if (age <= 30) {
    console.log("Eligible for voting and working professional.");
} else if (age <= 60) {
    console.log("Eligible for voting and experienced professional.");
} else if (age <= 89) {
    console.log("Senior citizen.");
} else {
    console.log("Age is 90 or above.");
}
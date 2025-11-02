 
const interns = [
  { name: "Alice", scores: [78, 85, 90, 88, 92] },
  { name: "Ben", scores: [65, 70, 68, 74, 72] },
  { name: "Cynthia", scores: [90, 95, 94, 89, 91] },
  { name: "David", scores: [55, 60, 58, 62, 59] },
  { name: "Ella", scores: [80, 82, 85, 84, 83] }
];

 
function calculateAverage(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return (total / scores.length).toFixed(2);
}

 
interns.forEach(intern => {
  const avg = calculateAverage(intern.scores);
  console.log(`${intern.name}'s average score: ${avg}`);
});

require('dotenv').config();
const mongoose = require('mongoose');

const Project = mongoose.model('Project', new mongoose.Schema({
  title: String, description: String, tech: [String],
  repoUrl: String, liveUrl: String, order: Number
}, { timestamps: true }));

// Replace these with your real projects.
const projects = [
  { title: 'Task Tracker', description: 'A to-do app with filters, due dates and local persistence.', tech: ['JavaScript', 'HTML', 'CSS'], repoUrl: 'https://github.com/your-username/task-tracker', order: 1 },
  { title: 'Weather Now', description: 'Search any city and see current conditions from a public weather API.', tech: ['React', 'REST API'], repoUrl: 'https://github.com/your-username/weather-now', order: 2 },
  { title: 'Quiz Master', description: 'Timed multiple-choice quizzes with score history stored in a database.', tech: ['Node.js', 'Express', 'MongoDB'], repoUrl: 'https://github.com/your-username/quiz-master', order: 3 }
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  await Project.deleteMany({});
  await Project.insertMany(projects);
  console.log(`Seeded ${projects.length} projects.`);
  await mongoose.disconnect();
})();

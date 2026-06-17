// developerInfo.js

// Constants and Variables
const devProfile = {
  name: 'Ammar Mansab',
  role: 'Full-Stack Developer',
  experienceStartYear: 2022,
  baseSalary: 150000, // in PKR
  performanceRating: 4, // Scale from 1 to 5
  skills: ['JavaScript', 'Node.js', 'React', 'MongoDB', 'SQL'],
  location: 'San Francisco, CA',
  isRemote: true,
};

// Function to calculate developer experience in years
const calculateExperience = (startYear) => {
  const currentYear = new Date().getFullYear();
  return currentYear - startYear;
};

// Function to display developer info
const displayDeveloperInfo = (profile) => {
  const { name, role, experienceStartYear, skills, location, isRemote } = profile;
  const experience = calculateExperience(experienceStartYear);
  const remoteStatus = isRemote ? 'Yes' : 'No';

  console.log(`--- Developer Info ---`);
  console.log(`Name: ${name}`);
  console.log(`Role: ${role}`);
  console.log(`Experience: ${experience} years`);
  console.log(`Skills: ${skills.join(', ')}`);
  console.log(`Location: ${location}`);
  console.log(`Remote: ${remoteStatus}`);
};

// Async function to fetch and display developer portfolio (mocked API request)
const fetchDeveloperPortfolio = async () => {
  try {
    console.log('Fetching developer portfolio...');
    // Simulate API delay
    const response = await new Promise((resolve) =>
      setTimeout(() => resolve({ portfolio: ['GitHub', 'LinkedIn', 'Personal Website'] }), 2000)
    );
    console.log('Portfolio: ', response.portfolio.join(', '));
  } catch (error) {
    console.error('Failed to fetch portfolio:', error);
  }
};

// Function to list developer's technologies dynamically
const listTechnologies = (technologies) => {
  if (technologies.length === 0) {
    console.log("No technologies listed.");
    return;
  }
  console.log("Technologies known by the developer:");
  technologies.forEach((tech, index) => console.log(`${index + 1}. ${tech}`));
};

// Function to handle performance rating
const handlePerformanceRating = (rating) => {
  if (rating < 1 || rating > 5) {
    console.error('Invalid performance rating. Please provide a rating between 1 and 5.');
    return;
  }

  const performance = rating <= 2 ? 'Needs Improvement' : rating === 3 ? 'Satisfactory' : 'Excellent';
  console.log(`Performance: ${performance}`);
};

// Advanced function to calculate salary after performance bonus
const calculateSalaryWithBonus = (baseSalary, performanceRating) => {
  const bonusPercentage = performanceRating >= 4 ? 0.2 : performanceRating >= 3 ? 0.1 : 0;
  const salaryWithBonus = baseSalary + baseSalary * bonusPercentage;
  console.log(`Salary after bonus: ${salaryWithBonus} PKR`);
};

// Advanced pattern for modularized functions
const salaryModule = {
  calculateBonus: (baseSalary, rating) => {
    const bonus = rating >= 4 ? 0.2 : rating >= 3 ? 0.1 : 0;
    return baseSalary * bonus;
  },
  calculateSalary: (baseSalary, bonus) => {
    return baseSalary + bonus;
  },
};

// Function to display developer performance and calculate salary
const displayPerformanceAndSalary = (profile) => {
  const bonus = salaryModule.calculateBonus(profile.baseSalary, profile.performanceRating);
  const salaryWithBonus = salaryModule.calculateSalary(profile.baseSalary, bonus);
  handlePerformanceRating(profile.performanceRating);
  console.log(`Salary with bonus: ${salaryWithBonus} PKR`);
};

// Handling User Input and Validation for Experience
const updateExperience = (profile, newStartYear) => {
  if (typeof newStartYear !== 'number' || newStartYear < 2000 || newStartYear > new Date().getFullYear()) {
    throw new Error('Invalid start year');
  }
  profile.experienceStartYear = newStartYear;
  console.log(`Experience start year updated to: ${newStartYear}`);
};

// Function to simulate adding a new skill
const addSkill = (profile, skill) => {
  if (profile.skills.includes(skill)) {
    console.log(`${skill} is already listed in your skills.`);
    return;
  }
  profile.skills.push(skill);
  console.log(`${skill} has been added to your skillset.`);
};

// Handle errors globally with a custom error handler
const errorHandler = (error) => {
  console.error('An error occurred:', error.message);
};

// Main Execution Flow
(async () => {
  try {
    // Display Developer Info
    displayDeveloperInfo(devProfile);

    // Display Developer's Technologies
    listTechnologies(devProfile.skills);

    // Fetch Developer's Portfolio
    await fetchDeveloperPortfolio();

    // Display Developer Performance and Calculate Salary
    displayPerformanceAndSalary(devProfile);

    // Update Developer's Experience Start Year
    updateExperience(devProfile, 2021); // Example of updating

    // Add a new skill to the profile
    addSkill(devProfile, 'TypeScript');

  } catch (error) {
    errorHandler(error);
  }
})();

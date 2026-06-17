import { addTechnology, calculateExperience, calculateSalaryAfterReview } from "./helper";

const developer = {
  name: "Ammar Mansab",
  role: "Full-Stack Developer",
  experienceStartYear: 2022, // Start year for calculating experience
  baseSalary: 150000, // in PKR
  performanceRating: 4, // Scale from 1 to 5
  technologies: ["JavaScript", "Node.js", "React", "MongoDB", "SQL"],
  location: "San Francisco, CA",
  isRemote: true,
};

const listTechnologies = (technologies) => {
  if (technologies.length === 0) {
    console.log("No technologies listed.");
    return;
  }
  console.log("Technologies known by " + developer.name + ":");
  technologies.forEach((tech, index) => console.log(`${index + 1}. ${tech}`));
};

// Function to display developer details in a structured format
const displayDeveloperDetails = () => {
  console.log("\n--- Developer Details ---");
  console.log(`Name: ${developer.name}`);
  console.log(`Role: ${developer.role}`);
  console.log(`Experience: ${developer.experienceInYears} years`);
  console.log(`Base Salary: $${developer.baseSalary.toLocaleString()}`);
  console.log(`Performance Rating: ${developer.performanceRating}`);
  console.log(`Location: ${developer.location}`);
  console.log(`Remote Work: ${developer.isRemote ? "Yes" : "No"}`);
  listTechnologies(developer.technologies);
};

const removeTechnology = (tech) => {
  const index = developer.technologies.indexOf(tech);
  if (index === -1) {
    console.error(`Technology "${tech}" not found.`);
    return;
  }
  developer.technologies.splice(index, 1);
  console.log(`Technology "${tech}" removed successfully.`);
};

// Function to update developer's experience dynamically
const updateExperience = () => {
  const calculatedExperience = calculateExperience(developer.experienceStartYear);
  developer.experienceInYears = calculatedExperience;
  console.log(`Calculated Experience: ${calculatedExperience} years`);
};

// Function to update salary after review based on performance rating
const updateSalary = () => {
  const newSalary = calculateSalaryAfterReview(developer.baseSalary, developer.performanceRating);
  console.log(`New Salary after Review: $${newSalary.toFixed(2)}`);
};

// Function to add a technology dynamically
const addNewTechnology = (tech) => {
  addTechnology(tech);
  console.log(`Technology "${tech}" added successfully.`);
};

// Advanced usage scenario
const handleAdvancedFunctionality = () => {
  // Update experience
  updateExperience();

  // Update salary
  updateSalary();

  addNewTechnology("TypeScript");

  removeTechnology("SQL");

  displayDeveloperDetails();
};

// handleAdvancedFunctionality();
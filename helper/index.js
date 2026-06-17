// Function to calculate years of experience
export const calculateExperience = (startYear) => {
  if (!startYear || startYear > getCurrentYear()) {
    console.error("Invalid start year");
    return 0;
  }
  return getCurrentYear() - startYear;
}

// Function to update developer's technologies
export const addTechnology = (tech) => {
  if (!tech || developer.technologies.includes(tech)) {
    console.error("Invalid or duplicate technology.");
    return;
  }
  developer.technologies.push(tech);
  console.log(`Technology "${tech}" added successfully.`);
}

// Function to calculate salary after performance review
export const calculateSalaryAfterReview = (baseSalary, rating) => {
  if (rating < 1 || rating > 5) {
    console.error("Invalid performance rating. Rating should be between 1 and 5.");
    return baseSalary;
  }
  // percentage increase based on rating
  const salaryIncreasePercentage = rating * 5; // Rating out of 5, increase by 5% per rating point
  const salaryIncrease = (baseSalary * salaryIncreasePercentage) / 100;
  return baseSalary + salaryIncrease;
}
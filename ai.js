/** 
 * AI Utilities - Professional AI Code in JavaScript
 * 
 * This file contains a collection of utility functions, algorithms, and classes
 * that help implement AI and machine learning tasks. 
 * It includes methods for data processing, classification algorithms, 
 * and handling AI model predictions.
 */

// ---- Helper Methods ----

// Method to calculate the Euclidean Distance between two points (for clustering algorithms)
function euclideanDistance(pointA, pointB) {
    let sum = 0;
    for (let i = 0; i < pointA.length; i++) {
        sum += Math.pow(pointB[i] - pointA[i], 2);
    }
    return Math.sqrt(sum);
}

// Normalize data to a range [0, 1]
function normalizeData(data) {
    const min = Math.min(...data);
    const max = Math.max(...data);
    return data.map(val => (val - min) / (max - min));
}

// Method to shuffle data
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; // Swap elements
    }
    return array;
}

// ---- Basic AI Classes ----

// A basic class for a simple AI model, implementing training and prediction methods.
class SimpleAIModel {
    constructor() {
        this.model = [];
    }

    // Train the model with provided data (supervised learning example)
    train(trainingData, labels) {
        // Here we assume a simple AI algorithm like K-Nearest Neighbors (KNN)
        for (let i = 0; i < trainingData.length; i++) {
            this.model.push({ data: trainingData[i], label: labels[i] });
        }
        console.log('Model trained with ' + this.model.length + ' data points.');
    }

    // Predict the label for a given test point
    predict(testPoint) {
        let closest = null;
        let minDistance = Infinity;

        // Find the closest data point in the model
        for (let i = 0; i < this.model.length; i++) {
            const distance = euclideanDistance(testPoint, this.model[i].data);
            if (distance < minDistance) {
                minDistance = distance;
                closest = this.model[i];
            }
        }

        return closest ? closest.label : null;
    }
}

// ---- Data Preprocessing ----

// Class for handling different data preprocessing tasks like encoding, normalization, and handling missing data
class DataPreprocessor {
    constructor() {}

    // Method to handle missing values by replacing them with the mean value
    fillMissingData(data) {
        const mean = data.reduce((sum, val) => sum + (val || 0), 0) / data.length;
        return data.map(val => (val === null || val === undefined ? mean : val));
    }

    // One-hot encode categorical values
    oneHotEncode(data) {
        const uniqueValues = [...new Set(data)];
        return data.map(val => {
            const encoded = Array(uniqueValues.length).fill(0);
            const index = uniqueValues.indexOf(val);
            encoded[index] = 1;
            return encoded;
        });
    }
}

// ---- Error Handling ----

// A function to handle common AI model errors
function handleAIError(error) {
    console.error("AI Model Error:", error.message);
    // Handle specific errors based on the type
    if (error instanceof TypeError) {
        console.log("Type Error: Check your data inputs.");
    } else if (error instanceof RangeError) {
        console.log("Range Error: Ensure the input values are within the expected range.");
    } else {
        console.log("An unknown error occurred.");
    }
}

// ---- Example of AI Model Training ----

// Sample training data and labels for a simple model
const trainingData = [
    [5.1, 3.5, 1.4, 0.2],
    [4.9, 3.0, 1.4, 0.2],
    [4.7, 3.2, 1.3, 0.2],
    // More data points...
];

const labels = ['Setosa', 'Setosa', 'Setosa']; // Corresponding labels for the training data

// Create a model and train it
const aiModel = new SimpleAIModel();
aiModel.train(trainingData, labels);

// ---- Model Prediction ----

const testData = [5.0, 3.3, 1.4, 0.2];
const predictedLabel = aiModel.predict(testData);

console.log('Predicted Label:', predictedLabel); // Should output: 'Setosa'

// ---- Data Preprocessing Example ----

const preprocessor = new DataPreprocessor();
const rawData = [5.1, null, 3.5, 1.4, null];
const cleanedData = preprocessor.fillMissingData(rawData);

console.log('Cleaned Data:', cleanedData);

// ---- Example Usage of One-Hot Encoding ----

const categories = ['cat', 'dog', 'dog', 'cat', 'dog'];
const oneHotEncodedData = preprocessor.oneHotEncode(categories);

console.log('One-Hot Encoded Data:', oneHotEncodedData);

// ---- A More Complex Model ----

// A more complex AI class for handling classification tasks
class AIClassifier {
    constructor(modelType = 'KNN') {
        this.modelType = modelType;
        this.model = [];
    }

    // Train the model with data
    train(trainingData, labels) {
        this.model = trainingData.map((data, index) => ({ data, label: labels[index] }));
    }

    // Classify the test data using the trained model
    classify(testData) {
        // Example of using KNN for classification
        const distances = this.model.map((trainData) => ({
            data: trainData,
            distance: euclideanDistance(testData, trainData.data),
        }));
        distances.sort((a, b) => a.distance - b.distance);

        // KNN classification: return the most frequent label of the nearest neighbors
        const topLabels = distances.slice(0, 3).map((d) => d.data.label);
        return topLabels.sort((a, b) => topLabels.filter((v) => v === a).length - topLabels.filter((v) => v === b).length)[0];
    }
}

// ---- More AI Model Tasks ----

// Creating and training a more complex model
const classifier = new AIClassifier();
classifier.train(trainingData, labels);

// Classify a new data point
const result = classifier.classify([5.0, 3.4, 1.3, 0.2]);
console.log('Classified Label:', result); // Output may vary

// ---- Final Remarks ----

console.log('AI Tasks Complete!');

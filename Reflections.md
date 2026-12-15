# Reflection – E-commerce Product Management System

## 1. How did you implement TypeScript features and OOP principles?

In this project, I used TypeScript to develop a modular and type-safe E-commerce Product Management System. I defined an interface called `ProductData` to represent the product information received from the DummyJSON API. I used typed properties, function parameters, explicit return types, and type inference to improve code reliability and maintainability.

I implemented object-oriented programming principles by creating a `Product` class with a constructor to initialize product properties and methods such as `displayDetails()` and `getPriceWithDiscount()`. This helped me group related data and behavior within a class. I also demonstrated inheritance by creating a custom `NetworkError` class that extends the built-in `Error` class. Separating the API service, product model, discount calculator, tax calculator, and error handler improved code organization and reusability.

## 2. What challenges did you encounter, and how did you overcome them?

One of the challenges I encountered was understanding the structure of the API response and converting raw JSON objects into instances of the `Product` class. I overcame this by examining the API response, defining a TypeScript interface, and using the `map()` method to create product instances.

I also encountered module resolution errors while executing TypeScript files directly. I resolved these errors by compiling the TypeScript files and running the generated JavaScript files from the `dist` folder. Additionally, I improved my calculation logic by verifying discount amounts, category-based tax rates, and final product prices.

## 3. How did you handle asynchronous operations and error management?

I used the Fetch API with `async/await` and typed Promises to retrieve product data asynchronously. I implemented `try/catch` blocks to handle errors, checked `response.ok` for unsuccessful HTTP responses, and validated the API response structure.

I created a custom `NetworkError` class and a reusable `handleError()` function to manage different types of errors using `instanceof`. I also prepared test scenarios for invalid endpoints, network failures, and unexpected response structures.

Overall, this project strengthened my understanding of TypeScript, asynchronous programming, OOP principles, modular development, and error handling.
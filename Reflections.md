# Reflection – E-commerce Product Management System

## 1. How did you implement TypeScript features and OOP principles?

In this project, I used TypeScript to develop a modular and type-safe E-commerce Product Management System. I defined a `ProductData` interface to represent the product information received from the DummyJSON API. I used typed properties, function parameters, explicit return types, and type inference to improve code reliability and maintainability.

I implemented OOP principles by creating a `Product` class with a constructor to initialize product properties and methods such as `displayDetails()` and `getPriceWithDiscount()`. This helped me group related data and behavior within a class. I also demonstrated inheritance by creating custom `NetworkError` and `DataError` classes that extend the built-in `Error` class. Separating the product model, API service, calculators, and error handler improved code organization and reusability.


## 2. What challenges did you encounter, and how did you overcome them?

One of the challenges I encountered was understanding the API response structure and converting raw JSON objects into instances of the `Product` class. I overcame this by examining the API response, defining a TypeScript interface, and using the `map()` method to create product instances.

I also encountered module resolution errors while executing TypeScript files directly. I resolved these errors by compiling the TypeScript files and running the generated JavaScript files from the `dist` folder. Additionally, I improved my calculation logic and implemented input validation to prevent invalid discount and tax calculations.

## 3. How did you handle asynchronous operations and error management?

I used the Fetch API with `async/await` and typed Promises to retrieve product data asynchronously. I organized the main application within an asynchronous `main()` function to improve code organization and manage the application execution flow. I implemented `try/catch/finally` blocks, checked `response.ok`, and validated the API response structure.

I created custom `NetworkError` and `DataError` classes to handle HTTP errors, network failures, invalid JSON responses, and invalid data. I also implemented validation for product prices, discount percentages, and categories. A reusable `handleError()` function uses `instanceof` to identify and handle different error types gracefully.

Overall, this project strengthened my understanding of TypeScript, OOP, asynchronous programming, data validation, and modular development.
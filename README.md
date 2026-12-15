# E-commerce Product Management System

## Overview

A console-based application developed using TypeScript for the TypeScript and Advanced JavaScript SBA. It retrieves product information from the DummyJSON Products API and calculates discounts, category-based taxes, and final product prices.

## Features

- Fetch product data using the Fetch API and async/await.
- Create Product class instances and display product details.
- Calculate discount amounts and discounted prices.
- Apply a 3% tax rate for groceries and 4.75% for all other categories.
- Calculate and display the final price after discount and tax.
- Validate product prices, discount percentages, and product categories.
- Handle HTTP errors and network failures using the custom NetworkError class.
- Handle invalid API response structures, JSON parsing errors, and invalid calculation inputs using the custom DataError class.
- Manage different types of errors using a reusable error-handling function.

## Technologies Used

- TypeScript
- JavaScript
- Node.js
- npm
- DummyJSON Products API

## Project Structure

```text
src/
├── models/
│   └── Product.ts
├── services/
│   └── apiService.ts
├── utils/
│   ├── discountCalculator.ts
│   ├── taxCalculator.ts
│   └── errorHandler.ts
└── index.ts
```

## Installation and Execution

Make sure Node.js and npm are installed. Open a terminal in the project directory.

### 1. Install dependencies

```bash
npm install
```

### 2. Compile TypeScript files

```bash
npx tsc
```

### 3. Run the application

```bash
node dist/index.js
```

## API Reference

- Documentation: https://dummyjson.com/docs/products
- Default endpoint: https://dummyjson.com/products?limit=3

## Test Scenarios

### API Testing

The following API test URLs are available in `src/services/apiService.ts`. Uncomment only one URL at a time, compile, and run the application.

| Test Scenario | Expected Result |
| --- | --- |
| Successful API request | Display three products and calculated prices |
| Invalid API endpoint | Display NetworkError with HTTP status |
| Grocery products | Apply a reduced tax rate of 3% |
| Beauty products | Apply a standard tax rate of 4.75% |
| Invalid domain | Display NetworkError for connection failure |
| Single-product response | Display DataError for invalid response structure |

### Calculator Testing

The following scenarios can be used to verify discount calculations, tax calculations, and input validation.

| Test Scenario | Expected Result |
| --- | --- |
| 10% discount on a $100 product | Discount amount of $10 |
| Product with no discount | Discount amount of $0 |
| 100% discount on a $100 product | Discount amount of $100 |
| Grocery product priced at $100 | Tax amount of $3 |
| Beauty product priced at $100 | Tax amount of $4.75 |
| Negative or invalid product price | DataError |
| Negative discount percentage | DataError |
| Discount percentage greater than 100 | DataError |
| Empty or invalid product category | DataError |

Calculator testing examples are included as commented statements in the utility files.

Restore the default API URL and comment out testing statements before running the normal application.

## Error Handling

The application implements two custom error classes:

- `NetworkError`: Handles unsuccessful HTTP responses and network connection failures.
- `DataError`: Handles invalid API response structures, JSON parsing errors, invalid prices, discount percentages, and product categories.

The reusable `handleError()` function uses `instanceof` to identify different error types and display appropriate error messages.

## Calculation Approach

The discount amount is subtracted from the original product price before calculating tax.

- Discount Amount = Price × (Discount Percentage / 100)
- Discounted Price = Price - Discount Amount
- Tax Amount = Discounted Price × (Tax Percentage / 100)
- Final Price = Discounted Price + Tax Amount

All currency values are displayed to two decimal places.

## Reflection

Please See [Reflections.md](Reflections.md) for the project reflection, including the TypeScript features, OOP principles, challenges encountered, asynchronous operations, and error management.
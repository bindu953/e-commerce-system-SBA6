# E-commerce Product Management System

## Overview

A console-based application developed using TypeScript for the TypeScript and Advanced JavaScript SBA. It retrieves product information from the DummyJSON Products API and calculates discounts, category-based taxes, and final product prices.

## Features

- Fetch product data using the Fetch API and async/await.
- Create Product class instances and display product details.
- Calculate discount amounts and discounted prices.
- Apply a 3% tax rate for groceries and 4.75% for all other categories.
- Calculate and display the final price after discount and tax.
- Handle HTTP errors, network failures, and unexpected API response structures.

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

The following API test URLs are available in `src/services/apiService.ts`. Uncomment only one URL at a time, compile, and run the application.

| Test Scenario | Expected Result |
| --- | --- |
| Successful API request | Display three products and calculated prices |
| Invalid API endpoint | Display an HTTP 404 error |
| Grocery products | Apply a reduced tax rate of 3% |
| Beauty products | Apply a standard tax rate of 4.75% |
| Invalid domain | Display a network connection error |
| Single-product response | Display an invalid product data error |

Calculator examples are also included as commented statements in the utility files.

Restore the default API URL and comment out testing statements before running the normal application.

## Calculation Approach

The discount amount is subtracted from the original product price before calculating tax.

- Discount Amount = Price × (Discount Percentage / 100)
- Discounted Price = Price - Discount Amount
- Tax Amount = Discounted Price × (Tax Percentage / 100)
- Final Price = Discounted Price + Tax Amount

All currency values are displayed to two decimal places.

## Reflection

Please See [Reflections.md](Reflections.md) for the project reflection, including the TypeScript features, OOP principles, challenges encountered, asynchronous operations, and error management.
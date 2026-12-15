// Import custom DataError class
import { DataError } from "./errorHandler.js"

// Calculate tax amount based on the product category
export function calculateTax(price: number, category: string): number {

     // Validate product price
    if (!Number.isFinite(price) || price < 0) {
        throw new DataError("Invalid product price for tax calculation.")
    }

    // Validate product category
    if (typeof category !== "string" || category.trim() === "") {
        throw new DataError("Invalid product category.")
    }

    // Apply 3% tax for groceries and 4.75% for all other categories
    const taxPercentage: number =
        category.toLowerCase() === "groceries" ? 3 : 4.75

    // Calculate the tax amount
    const taxAmount = price * (taxPercentage / 100)

    // Return the tax amount
    return taxAmount

}

// Test Scenario 1: Verify the reduced tax rate of 3% for grocery products
// console.log(calculateTax(100, "groceries"))

// Test Scenario 2: Verify the standard tax rate of 4.75% for beauty products
// console.log(calculateTax(100, "beauty"))
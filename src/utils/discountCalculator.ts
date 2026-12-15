// Calculate the discount amount for a product
export function calculateDiscount(price: number, discountPercentage: number): number {

    //Calculate discount amount from discountPercentage
    const discountAmount = price * (discountPercentage / 100)

    // Return the discount amount
    return discountAmount

}

// Test Scenario 1: Calculate a 10% discount on a $100 product
// Expected discount amount: $10
// console.log(calculateDiscount(100, 10))

// Test Scenario 2: Calculate the discount for a product with no discount
// Expected discount amount: $0
// console.log(calculateDiscount(100, 0))

// Test Scenario 3: Calculate a 100% discount on a $100 product
// Expected discount amount: $100
// console.log(calculateDiscount(100, 100))


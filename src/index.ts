// Import Product class
import { Product } from "./models/Product.js";

// Import discount and tax calculator utilities
import { calculateDiscount } from "./utils/discountCalculator.js"
import { calculateTax } from "./utils/taxCalculator.js"

// Import API service
import { getProductsList } from "./services/apiService.js"

// Import reusable error handler
import { handleError } from "./utils/errorHandler.js";

// Asynchronous main function to execute the application
async function main(): Promise<void> {

    // Display application heading
    console.log("================================================================================")
    console.log("E-commerce Product Management System");
    console.log("================================================================================")

    try {
        console.log("Fetching product information...")

        console.log("--------------------------------------------------------------------------------")

        // Fetch product data asynchronously from the API
        const productsData = await getProductsList()

        // Create Product instances from the API data using map()
        const productsList: Product[] = productsData.map(product => {

            return new Product(
                product.id,
                product.title,
                product.description,
                product.category,
                product.price,
                product.discountPercentage,
                product.rating,
                product.stock,
                product.sku
            );
        });

        // Display the total number of products fetched
        console.log("Total Products Fetched:", productsList.length)
        console.log("--------------------------------------------------------------------------------")

        // Iterate through each Product instance and display its details
        productsList.forEach(product => {

            // Display basic product information
            product.displayDetails()

            // Calculate the discount amount
            const discountAmount = calculateDiscount(product.price, product.discountPercentage)

            // Calculate the product price after applying the discount
            const priceWithDiscountAmount = product.getPriceWithDiscount(discountAmount)

            // Calculate tax based on the discounted price and product category
            const taxAmount = calculateTax(
                priceWithDiscountAmount,
                product.category
            )

            // Calculate the final product price after discount and tax
            const finalPrice = priceWithDiscountAmount + taxAmount

            // Display discount, discounted price, tax and final price
            console.log(`Discount Amount: $${discountAmount.toFixed(2)}`)

            console.log(`Price With Discount: $${priceWithDiscountAmount.toFixed(2)}`)

            console.log(`Tax Amount on the Product: $${taxAmount.toFixed(2)}`)

            console.log(`Final Price after Discount and Tax: $${finalPrice.toFixed(2)}`)

            console.log("--------------------------------------------------------------------------------")

        })

    }

    catch (error) {

        // Handle errors using the reusable error handler
        handleError(error)

    }

    finally {

        // Execute regardless of whether the operation succeeds or fails
        console.log("Product fetching operation completed.")

    }
}

// Invoke the main application function
main()














// Import custom NetworkError and DataError class
import { NetworkError, DataError } from "../utils/errorHandler.js";

// API endpoint to fetch a list of products (successful API request)
const url = "https://dummyjson.com/products?limit=3"

// Test Scenario 1: Invalid API endpoint to test HTTP 404 error handling
// const url = "https://dummyjson.com/invalid-endpoint"

// Test Scenario 2: Fetch grocery products to verify the reduced tax rate of 3%
// const url = "https://dummyjson.com/products/category/groceries?limit=3"

// Test Scenario 3: Fetch beauty products to verify the standard tax rate of 4.75%
//const url = "https://dummyjson.com/products/category/beauty?limit=3"

// Test Scenario 4: Invalid domain to test network connection failure
// const url = "https://dummyjson.invalid/products"

// Test Scenario 5: Fetch a single product to test invalid response structure
// and product array validation
//const url = "https://dummyjson.com/products/1"

// Interface for API product data
interface ProductData {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    sku: string;
}

// Asynchronous function to fetch product data from the API
export async function getProductsList(): Promise<ProductData[]> {
    try {

        // Send a GET request to the Products API
        const response = await fetch(url)

        // Check if the API request is successful
        if (!response.ok) {
            throw new NetworkError(
                `Unable to fetch product data. HTTP Status: ${response.status}`)
        }

        // Convert response into JSON
        const data: { products: ProductData[] } = await response.json()

        // Validate whether the response contains a product array
        if (!data || !Array.isArray(data.products)) {
            throw new DataError("Invalid product data received from the API.")
        }

        // Return product data
        return data.products

    }
    catch (error) {

        // Handle network connection failures
        if (error instanceof TypeError) {
            throw new NetworkError("Unable to connect to the API.")
        }

        // Handle invalid JSON responses
        else if (error instanceof SyntaxError) {
            throw new DataError("Unable to parse the API response.")
        }

        // Propagate errors to the main application
        throw error
    }

}


// fetch(url)
//     .then(response => {
//         if (!response.ok) {
//             throw new Error("Something went wrong when connecting to this API!")
//         }
//         return response.json()
//     })
//     .then(data =>
//         console.log("Fetched Data: ", data))
//     .catch(error =>
//         console.error("Fetch Error: ", error))
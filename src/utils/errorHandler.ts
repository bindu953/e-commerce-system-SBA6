// Custom error class to handle network-related errors
export class NetworkError extends Error {

    constructor(message: string) {
        super(message)
        this.name = "NetworkError"
    }

}

// Custom error class for data-related issues
export class DataError extends Error {

    constructor(message: string) {
        super(message)
        this.name = "DataError"
    }
}


// Function to handle different types of errors
export function handleError(error: unknown): void {

    // Handle custom network errors
    if (error instanceof NetworkError) {
        console.error("\nNetwork Error:", error.message)
    }

    // Handle data-related errors
    else if (error instanceof DataError) {
        console.error("\nData Error:", error.message)
    }

    // Handle standard JavaScript errors
    else if (error instanceof Error) {
        console.error("\nUnexpected Error:", error.message)
    }

    // Handle unknown errors
    else {
        console.error("\nUnknown Error:", error)
    }

}
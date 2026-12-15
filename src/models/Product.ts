//Implementation of Product class
export class Product {

    // Product properties based on the API response
    id: number
    title: string
    description: string
    category: string
    price: number
    discountPercentage: number
    rating: number
    stock: number
    sku: string

    // Constructor to initialize product properties
    constructor(id: number, title: string, description: string, category: string, price: number, discountPercentage: number, rating: number, stock: number, sku: string) {
        this.id = id
        this.title = title
        this.description = description
        this.category = category
        this.price = price
        this.discountPercentage = discountPercentage
        this.rating = rating
        this.stock = stock
        this.sku = sku
    }

    // Display product details
    displayDetails(): void {

        console.log("Product ID:", this.id);
        console.log("Product Name:", this.title);
        console.log("Description:", this.description);
        console.log("Category:", this.category);
        console.log("SKU:", this.sku);
        console.log("Rating:", this.rating);
        console.log("Stock:", this.stock);
        console.log("Original Price: $" + this.price.toFixed(2));
        console.log("Discount Percentage:", this.discountPercentage + "%");
   
    }


    // Calculate and return the product price after applying the discount
    getPriceWithDiscount(discountAmount: number): number {

        return this.price - discountAmount

    }

}
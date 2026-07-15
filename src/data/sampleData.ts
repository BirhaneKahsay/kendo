export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
  quantity: number;
}

export const products: Product[] = [
  { id: 1, name: "Chai", category: "Beverages", price: 18.0, inStock: true, quantity: 39 },
  { id: 2, name: "Chang", category: "Beverages", price: 19.0, inStock: true, quantity: 17 },
  { id: 3, name: "Aniseed Syrup", category: "Condiments", price: 10.0, inStock: true, quantity: 13 },
  { id: 4, name: "Chef Anton's Cajun Seasoning", category: "Condiments", price: 22.0, inStock: true, quantity: 53 },
  { id: 5, name: "Chef Anton's Gumbo Mix", category: "Condiments", price: 21.35, inStock: false, quantity: 0 },
  { id: 6, name: "Grandma's Boysenberry Spread", category: "Condiments", price: 25.0, inStock: true, quantity: 120 },
  { id: 7, name: "Uncle Bob's Organic Dried Pears", category: "Produce", price: 30.0, inStock: true, quantity: 15 },
  { id: 8, name: "Northwoods Cranberry Sauce", category: "Condiments", price: 40.0, inStock: true, quantity: 6 },
  { id: 9, name: "Mishi Kobe Niku", category: "Meat/Poultry", price: 97.0, inStock: true, quantity: 29 },
  { id: 10, name: "Ikura", category: "Seafood", price: 31.0, inStock: false, quantity: 0 },
  { id: 11, name: "Queso Cabrales", category: "Dairy Products", price: 21.0, inStock: true, quantity: 22 },
  { id: 12, name: "Queso Manchego La Pastora", category: "Dairy Products", price: 38.0, inStock: true, quantity: 86 },
  { id: 13, name: "Konbu", category: "Seafood", price: 6.0, inStock: true, quantity: 24 },
  { id: 14, name: "Tofu", category: "Produce", price: 23.25, inStock: true, quantity: 35 },
  { id: 15, name: "Genen Shouyu", category: "Condiments", price: 15.5, inStock: true, quantity: 39 },
  { id: 16, name: "Pavlova", category: "Confections", price: 17.45, inStock: true, quantity: 29 },
  { id: 17, name: "Alice Mutton", category: "Meat/Poultry", price: 39.0, inStock: true, quantity: 0 },
  { id: 18, name: "Carnarvon Tigers", category: "Seafood", price: 62.5, inStock: true, quantity: 42 },
  { id: 19, name: "Teatime Chocolate Biscuits", category: "Confections", price: 9.2, inStock: true, quantity: 25 },
  { id: 20, name: "Sir Rodney's Marmalade", category: "Confections", price: 81.0, inStock: true, quantity: 40 },
];

export interface ChartDataItem {
  category: string;
  value: number;
}

export const chartData: ChartDataItem[] = [
  { category: "Beverages", value: 37 },
  { category: "Condiments", value: 25 },
  { category: "Dairy Products", value: 18 },
  { category: "Seafood", value: 14 },
  { category: "Confections", value: 12 },
  { category: "Meat/Poultry", value: 8 },
  { category: "Produce", value: 6 },
];


export interface SalesDataItem {
  month: string;
  sales: number;
  revenue: number;
}

export const salesData: SalesDataItem[] = [
  { month: "Jan", sales: 120, revenue: 4200 },
  { month: "Feb", sales: 150, revenue: 5100 },
  { month: "Mar", sales: 180, revenue: 6300 },
  { month: "Apr", sales: 140, revenue: 4900 },
  { month: "May", sales: 200, revenue: 7000 },
  { month: "Jun", sales: 220, revenue: 7700 },
  { month: "Jul", sales: 190, revenue: 6650 },
  { month: "Aug", sales: 240, revenue: 8400 },
  { month: "Sep", sales: 210, revenue: 7350 },
  { month: "Oct", sales: 260, revenue: 9100 },
  { month: "Nov", sales: 300, revenue: 10500 },
  { month: "Dec", sales: 280, revenue: 9800 },
];

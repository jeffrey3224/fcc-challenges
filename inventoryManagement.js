const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 29.99,
    quantity: 15,
    active: true
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 89.99,
    quantity: 8,
    active: true
  },
  {
    id: 3,
    name: "Desk Lamp",
    category: "Home",
    price: 34.99,
    quantity: 0,
    active: true
  },
  {
    id: 4,
    name: "Notebook",
    category: "Stationery",
    price: 4.99,
    quantity: 50,
    active: true
  },
  {
    id: 5,
    name: "Monitor",
    category: "Electronics",
    price: 249.99,
    quantity: 3,
    active: false
  },
  {
    id: 6,
    name: "Office Chair",
    category: "Home",
    price: 179.99,
    quantity: 6,
    active: true
  },
  {
    id: 7,
    name: "Pen Set",
    category: "Stationery",
    price: 12.99,
    quantity: 0,
    active: false
  }
];

const getAvailableProducts = (products) => {
    const availableProducts = products.filter((item) => item.quantity > 0 && item.active === true);

    console.log(availableProducts);
    return availableProducts;
}

const getInventorySummary = (products) => {
  
  function calculateTotal(list) {
    return list.length;
  }
  
  function calculateActiveTotal(list) {
    return list.filter((items) => items.active).length;
  }
  
  function calculateOutOfStock(list) {
    return list.filter((items) => items.quantity === 0).length;
  }
  
  function calculateTotalInventory(list) {
    let total = 0;
    
    list.forEach((item) => {
      if (item.active && item.quantity > 0) {
        total += (item.price * item.quantity);
      }
    })
    
    return total;
  }
    
  return summary = {
    totalProducts: calculateTotal(products),
    activeProducts: calculateActiveTotal(products),
    outOfStock: calculateOutOfStock(products),
    totalInventoryValue: calculateTotalInventory(products),
  }
}

console.log(getInventorySummary(products));


const sales = [
  { id: 1, product: "Mouse", category: "Electronics", amount: 30 },
  { id: 2, product: "Desk", category: "Furniture", amount: 150 },
  { id: 3, product: "Keyboard", category: "Electronics", amount: 80 },
  { id: 4, product: "Chair", category: "Furniture", amount: 200 },
  { id: 5, product: "Monitor", category: "Electronics", amount: 250 },
  { id: 6, product: "Lamp", category: "Home", amount: 45 },
];

const getRevenueByCategory = (sales) => {
  const summary = sales.reduce((sum, sale) => {
    const category = sale.category.toLowerCase()
    
    // initialize category if it doesn't exist
    if (!sum[category]) {
       sum[category] = 0;
    }

    sum[category] += sale.amount
    
    return sum;
  }, {})
  
  return summary;
}

getRevenueByCategory(sales);
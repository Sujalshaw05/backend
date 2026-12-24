const users = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Amit" }
];

const products = [
    { id: 101, name: "Laptop", price: 50000 },
    { id: 102, name: "Mobile", price: 20000 }
];

const orders = [
    {
        id: 1001,
        userId: 1,
        items: [
            { productId: 101, quantity: 2 },
            { productId: 102, quantity: 1 }
        ]
    }
];

module.exports = { users, products, orders };
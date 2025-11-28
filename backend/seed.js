const db = require("./src/models");
const bcrypt = require("bcryptjs");

const seed = async () => {
    try {
        await db.sequelize.sync();

        // Create Categories
        const categories = await db.Category.bulkCreate([
            { name: "Coffee" },
            { name: "Tea" },
            { name: "Pastries" },
            { name: "Sandwiches" }
        ]);

        console.log("Categories created");

        // Create Menu Items
        await db.MenuItem.bulkCreate([
            {
                name: "Espresso",
                description: "Strong and bold coffee",
                price: 3.50,
                categoryId: categories[0].id,
                imagePath: "uploads/espresso.jpg" // Placeholder
            },
            {
                name: "Cappuccino",
                description: "Espresso with steamed milk and foam",
                price: 4.50,
                categoryId: categories[0].id,
                imagePath: "uploads/cappuccino.jpg" // Placeholder
            },
            {
                name: "Green Tea",
                description: "Refreshing and healthy",
                price: 3.00,
                categoryId: categories[1].id,
                imagePath: "uploads/greentea.jpg" // Placeholder
            },
            {
                name: "Croissant",
                description: "Buttery and flaky pastry",
                price: 2.50,
                categoryId: categories[2].id,
                imagePath: "uploads/croissant.jpg" // Placeholder
            },
            {
                name: "Club Sandwich",
                description: "Classic sandwich with chicken, bacon, and lettuce",
                price: 8.50,
                categoryId: categories[3].id,
                imagePath: "uploads/sandwich.jpg" // Placeholder
            }
        ]);

        console.log("Menu Items created");

        // Create Admin User
        const hashedPassword = await bcrypt.hash("admin123", 10);
        await db.User.create({
            name: "Admin User",
            email: "admin@cafe.com",
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin user created: email=admin@cafe.com, password=admin123");

        process.exit(0);
    } catch (error) {
        console.error("Seed failed:", error);
        process.exit(1);
    }
};

seed();

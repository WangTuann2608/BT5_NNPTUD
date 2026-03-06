let mongoose = require('mongoose');
let roleSchema = require('../schemas/roles');
let userSchema = require('../schemas/users');

mongoose.connect('mongodb+srv://DB_NNPTUD:demo@nnptud.u9adwh8.mongodb.net/NNPTUD_BT5?appName=NNPTUD');

mongoose.connection.on('connected', async function () {
    console.log("Connected to MongoDB");
    
    try {
        // Xóa dữ liệu cũ (nếu cần)
        // await roleSchema.deleteMany({});
        // await userSchema.deleteMany({});
        
        // Tạo Roles
        console.log("Creating roles...");
        const roles = await roleSchema.insertMany([
            {
                name: "Admin",
                description: "Quản trị viên hệ thống, có toàn quyền"
            },
            {
                name: "Manager",
                description: "Quản lý, có quyền quản lý sản phẩm và người dùng"
            },
            {
                name: "User",
                description: "Người dùng thông thường"
            },
            {
                name: "Guest",
                description: "Khách, chỉ có quyền xem"
            }
        ]);
        console.log("Roles created:", roles.length);
        
        // Lấy role IDs
        const adminRole = roles.find(r => r.name === "Admin");
        const managerRole = roles.find(r => r.name === "Manager");
        const userRole = roles.find(r => r.name === "User");
        const guestRole = roles.find(r => r.name === "Guest");
        
        // Tạo Users
        console.log("Creating users...");
        const users = await userSchema.insertMany([
            {
                username: "admin",
                password: "admin123",
                email: "admin@example.com",
                fullName: "Nguyễn Văn Admin",
                avatarUrl: "https://i.pravatar.cc/150?img=1",
                status: true,
                role: adminRole._id,
                loginCount: 25
            },
            {
                username: "manager1",
                password: "manager123",
                email: "manager1@example.com",
                fullName: "Trần Thị Manager",
                avatarUrl: "https://i.pravatar.cc/150?img=5",
                status: true,
                role: managerRole._id,
                loginCount: 15
            },
            {
                username: "user1",
                password: "user123",
                email: "user1@example.com",
                fullName: "Lê Văn User",
                avatarUrl: "https://i.pravatar.cc/150?img=3",
                status: true,
                role: userRole._id,
                loginCount: 10
            },
            {
                username: "user2",
                password: "user123",
                email: "user2@example.com",
                fullName: "Phạm Thị Hoa",
                avatarUrl: "https://i.pravatar.cc/150?img=9",
                status: false,
                role: userRole._id,
                loginCount: 5
            },
            {
                username: "guest1",
                password: "guest123",
                email: "guest1@example.com",
                fullName: "Hoàng Văn Guest",
                status: false,
                role: guestRole._id,
                loginCount: 2
            },
            {
                username: "john_doe",
                password: "john123",
                email: "john.doe@example.com",
                fullName: "John Doe",
                avatarUrl: "https://i.pravatar.cc/150?img=12",
                status: true,
                role: userRole._id,
                loginCount: 8
            }
        ]);
        console.log("Users created:", users.length);
        
        console.log("\n=== SEED DATA COMPLETED ===");
        console.log("Total Roles:", roles.length);
        console.log("Total Users:", users.length);
        console.log("\nSample credentials:");
        console.log("- Admin: admin@example.com / admin123");
        console.log("- Manager: manager1@example.com / manager123");
        console.log("- User: user1@example.com / user123");
        
        mongoose.connection.close();
        process.exit(0);
        
    } catch (error) {
        console.error("Error seeding data:", error);
        mongoose.connection.close();
        process.exit(1);
    }
});

mongoose.connection.on('error', function (err) {
    console.error("Connection error:", err);
    process.exit(1);
});

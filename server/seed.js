import mongoose from "mongoose";
import dotenv from "dotenv";
import Food from "./models/Food.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Food.insertMany([
    {
        id: 1,
        name: "Margherita Pizza",
        price: 250,
        category:"pizza",
        image: "/img/food/p1.jpg",
        description: "Classic pizza with tomato sauce, mozzarella, and basil"
    },
    {
        id: 2,
        name: "Paneer Tikka Pizza",
        price: 360,
        category: "pizza",
        image: "/img/food/p2.jpg",
        description: "Pizza topped with pepperoni and mozzarella cheese"
    },
    
    {
        id: 3,
        name: "Chicken BBQ Pizza",
        price: 499,
        category: "pizza",
        image: "/img/food/p5.jpg",
        description: "BBQ chicken chunks with cheese and onion"
    },
    {
        id: 4,
        name: "Veg Pan Pizza",
        price: 449,
        category: "pizza",
        image: "/img/food/p4.jpg",
        description: "Loaded with onion, capsicum, mushroom, and olives"
    },
    {
        id: 5,
        name: "Veg Supreme Pizza",
        price: 449,
        category: "pizza",
        image: "/img/food/p3.jpg",
        description: "Loaded with onion, capsicum, mushroom, and olives"
    },
    {
        id: 6,
        name: "Chicken Pepperoni Pizza",
        price: 529,
        category: "pizza",
        image: "/img/food/p6.jpg",
        description: "Pepperoni slices with rich mozzarella cheese"
    },
    {
        id: 7,
        name: "Cheeseburger",
        price: 190,
        category: "burger",
        image: "/img/food/b1.jpg",
        description: "Juicy beef burger with cheese, lettuce, and tomato"
    },
    {
        id: 8,
        name: "Chicken Burger",
        price: 220,
        category: "burger",
        image: "/img/food/b2.jpg",
        description: "Grilled chicken breast with special sauce"
    },
        {
        id: 9,
        name: "Paneer Burger",
        price: 259,
        category: "burger",
        image: "/img/food/b3.jpg",
        description: "Grilled paneer patty with spicy sauce and onions"
    },
    {
        id: 10,
        name: "Classic Chicken Burger",
        price: 279,
        category: "burger",
        image: "/img/food/b4.jpg",
        description: "Juicy chicken patty with lettuce and creamy mayo"
    },
    {
        id: 11,
        name: "Spicy Chicken Burger",
        price: 329,
        category: "burger",
        image: "/img/food/b5.jpg",
        description: "Spicy chicken patty with jalapeño and special sauce"
    },
    {
        id: 12,
        name: "Chicken Cheese Burger",
        price: 309,
        category: "burger",
        image: "/img/food/b6.jpg",
        description: "Chicken patty loaded with cheese and soft buns"
    },
    {
        id: 13,
        name: "Paneer Sandwich",
        price: 160,
        category: "sandwich",
        image: "/img/food/s1.jpg",
        description: "Triple-decker sandwich with turkey, bacon, and vegetables"
    },
    {
        id: 14,
        name: "Veg Sandwich",
        price: 140,
        category: "sandwich",
        image: "/img/food/s2.jpg",
        description: "Fresh vegetables with hummus and sprouts"
    },
    {
        id: 15,
        name: "Veg Grilled Sandwich",
        price: 149,
        category: "sandwich",
        image: "/img/food/s3.jpg",
        description: "Grilled sandwich with fresh vegetables and butter"
    },
    {
        id: 16,
        name: "Cheese Grilled Sandwich",
        price: 179,
        category: "sandwich",
        image: "/img/food/s4.jpg",
        description: "Grilled bread stuffed with melted cheese"
    },
    {
        id: 17,
        name: "Paneer Sandwich",
        price: 199,
        category: "sandwich",
        image: "/img/food/s5.jpg",
        description: "Spicy paneer filling with onions and capsicum"
    },
    {
        id: 18,
        name: "Chicken Grilled Sandwich",
        price: 269,
        category: "sandwich",
        image: "/img/food/s6.jpg",
        description: "Grilled sandwich with chicken filling and mayo"
    },
  ]);

  console.log("Sample foods inserted!");
  process.exit();
});

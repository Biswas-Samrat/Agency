export const restaurantData = {
    1: {
        name: "La firstfood",
        type: "Demo 1",
        tagline: "Experience the Art of Italian Cuisine",
        colors: {
            primary: "bg-[#f20102]",
            secondary: "bg-amber-600",
            text: "text-stone-800",
            textLight: "text-white",
            accent: "text-amber-600"
        },
        heroImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070",
        about: "Established in 1995, La Tavola brings the authentic flavors of Tuscany to your table. Our chefs use only the finest imported ingredients to create masterpieces of taste and texture. We believe in tradition, elegance, and the joy of sharing a meal.",
        menu: [
            {
                category: "Starters", items: [
                    { name: "Bruschetta al Pomodoro", price: "$12", desc: "Toasted bread with fresh tomatoes, basil, and garlic" },
                    { name: "Carpaccio di Manzo", price: "$18", desc: "Thinly sliced raw beef with arugula and parmesan" }
                ]
            },
            {
                category: "Mains", items: [
                    { name: "Osso Buco", price: "$34", desc: "Braised veal shanks with vegetables and broth" },
                    { name: "Risotto ai Funghi", price: "$28", desc: "Creamy risotto with wild mushrooms and truffle oil" }
                ]
            }
        ],
        contact: {
            address: "123 elegant Blvd, Beverly Hills, CA",
            phone: "(555) 123-4567",
            email: "reservations@latavola.com"
        }
    },
    2: {
        name: "El Palacio",
        type: "Demo 2",
        tagline: "Spanish Luxury Dining",
        colors: {
            primary: "bg-[#0d1b2a]",
            secondary: "bg-amber-600",
            text: "text-slate-200",
            textLight: "text-white",
            accent: "text-amber-500"
        },
        heroImage: "https://images.unsplash.com/photo-1586190848861-99c8a3da799c?q=80&w=2070",
        about: "We don't do fancy. We do delicious. Burger Joint is dedicated to the art of the perfect smash burger. Crispy edges, juicy centers, and our secret sauce. That's the Burger Joint promise.",
        menu: [
            {
                category: "Burgers", items: [
                    { name: "The Classic", price: "$10", desc: "Double patty, american cheese, lettuce, tomato, house sauce" },
                    { name: "Bacon Beast", price: "$14", desc: "Triple patty, bacon jam, smoked gouda, onion rings" }
                ]
            },
            {
                category: "Sides", items: [
                    { name: "Loaded Fries", price: "$6", desc: "Cheese sauce, bacon bits, scallions" },
                    { name: "Milkshakes", price: "$5", desc: "Vanilla, Chocolate, or Strawberry" }
                ]
            }
        ],
        contact: {
            address: "456 Burger Lane, Austin, TX",
            phone: "(555) 987-6543",
            email: "hey@burgerjoint.com"
        }
    },
    3: {
        name: "Rincón del Café",
        type: "Demo 3",
        tagline: "Experience the true taste of coffee",
        colors: {
            primary: "bg-transparent", // Navbar transparent as requested
            secondary: "bg-orange-600",
            text: "text-stone-800 font-cormorant",
            textLight: "text-white",
            footer: "bg-[#0B1315]",
            accent: "text-orange-600"
        },
        fonts: {
            heading: "font-cormorant"
        },
        heroImage: "", // Will be handled dynamically in Home.jsx
        about: "Rincón del Café offers a cozy atmosphere where you can enjoy the finest coffee blends and delicious pastries. Ideally located for a break in your day.",
        menu: [
            {
                category: "Coffee", items: [
                    { name: "Espresso", price: "$3", desc: "Rich and bold" },
                    { name: "Cappuccino", price: "$4", desc: "Espresso with steamed milk foam" }
                ]
            },
            {
                category: "Pastries", items: [
                    { name: "Croissant", price: "$3.50", desc: "Buttery and flaky" },
                    { name: "Muffin", price: "$3", desc: "Blueberry or Chocolate" }
                ]
            }
        ],
        contact: {
            address: "123 Coffee Lane, Brew City",
            phone: "(555) 019-2834",
            email: "contact@rincondelcafe.com"
        }
    },
    4: {
        name: "The Grind",
        type: "Demo 4",
        tagline: "Craft Coffee & Cozy Vibes",
        colors: {
            primary: "bg-stone-800",
            secondary: "bg-amber-700",
            text: "text-stone-800",
            textLight: "text-stone-100",
            accent: "text-amber-800"
        },
        heroImage: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071",
        about: "At The Grind, we take coffee seriously. We roast our own beans in small batches to ensure peak freshness and flavor in every cup. A perfect place to work, relax, or catch up with friends.",
        menu: [
            {
                category: "Espresso Bar", items: [
                    { name: "Cortado", price: "$4.50", desc: "Double shot espresso with equal part steamed milk" },
                    { name: "Nitro Cold Brew", price: "$5.50", desc: "Smooth, creamy, nitrogen-infused cold brew" }
                ]
            },
            {
                category: "Baked Goods", items: [
                    { name: "Croissant", price: "$4", desc: "Buttery, flaky, fresh baked daily" },
                    { name: "Banana Bread", price: "$3.50", desc: "Toasted with butter" }
                ]
            }
        ],
        contact: {
            address: "101 Caffeine Cir, Seattle, WA",
            phone: "(555) 111-2222",
            email: "info@thegrind.com"
        }
    },
    5: {
        name: "Panpie",
        type: "Demo 5",
        tagline: "Quality Food",
        colors: {
            primary: "bg-[#FDF8F5]", // Matching the cream background
            secondary: "bg-red-600",
            text: "text-neutral-800",
            textLight: "text-neutral-800", // Navbar text should be dark on light bg
            accent: "text-yellow-500",
            footer: "bg-[#FDF8F5]"
        },
        heroImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070", // Pizza Image
        about: "Panpie offers the best pizza in town with fresh ingredients and 24-hour delivery service.",
        menu: [
            {
                category: "Pizza", items: [
                    { name: "Pepperoni", price: "$12", desc: "Classic pepperoni pizza" },
                    { name: "Vegetarian", price: "$10", desc: "Fresh vegetables and cheese" }
                ]
            },
            {
                category: "Drinks", items: [
                    { name: "Coke", price: "$2", desc: "Chilled coca cola" },
                    { name: "Orange Juice", price: "$3", desc: "Freshly squeezed" }
                ]
            }
        ],
        contact: {
            address: "123 Pizza Street, Food City",
            phone: "+304-779-645",
            email: "order@panpie.com"
        }
    },
    6: {
        name: "Red Chili Restaurant",
        type: "Demo 6",
        tagline: "A Taste of the Sweet Life",
        colors: {
            primary: "bg-transparent", // Navbar transparent for hero overlay
            secondary: "bg-red-600",
            text: "text-stone-900",
            textLight: "text-white",
            accent: "text-red-600"
        },
        heroImage: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974", // Fallback for inner pages
        about: "Rustic, simple, and full of love. Bella Vita celebrates the family recipes passed down through generations. Homemade pasta, wood-fired pizza, and great wine.",
        menu: [
            {
                category: "Pasta", items: [
                    { name: "Cacio e Pepe", price: "$22", desc: "Pecorino Romano, black pepper, spaghetti" },
                    { name: "Pappardelle al Cinghiale", price: "$26", desc: "Wild boar ragu" }
                ]
            },
            {
                category: "Pizza", items: [
                    { name: "Margherita", price: "$16", desc: "San Marzano tomatoes, mozzarella di bufala, basil" },
                    { name: "Diavola", price: "$18", desc: "Spicy salami, chili oil" }
                ]
            }
        ],
        contact: {
            address: "333 Olive Way, New York, NY",
            phone: "(555) 555-6666",
            email: "ciao@bellavita.com"
        }
    },
    7: {
        name: "Patio Time",
        type: "Demo 7",
        tagline: "Seafood Est. 1998",
        colors: {
            primary: "bg-transparent",
            secondary: "bg-white",
            text: "text-slate-800",
            textLight: "text-white",
            accent: "text-cyan-700"
        },
        heroImage: "", // Handled in Home.jsx
        about: "Fresh from the sea to your table. Experience the finest seafood dining with a legacy of quality since 1998.",
        menu: [
            {
                category: "Raw Bar", items: [
                    { name: "Oysters", price: "$3/ea", desc: "Daily selection" },
                    { name: "Ceviche", price: "$18", desc: "Snapper, lime, cilantro, peppers" }
                ]
            },
            {
                category: "Entrees", items: [
                    { name: "Grilled Whole Fish", price: "Mkt", desc: "Lemon, herbs, roasted potatoes" },
                    { name: "Lobster Roll", price: "$28", desc: "Maine style, buttered brioche bun" }
                ]
            }
        ],
        contact: {
            address: "444 Pier Ave, Miami, FL",
            phone: "(555) 777-8888",
            email: "ahoy@patiotime.com"
        }
    },
    8: {
        name: "Spice Route",
        type: "Demo 8",
        tagline: "A Journey of Flavors",
        colors: {
            primary: "bg-purple-900",
            secondary: "bg-amber-400",
            text: "text-purple-900",
            textLight: "text-purple-50",
            accent: "text-purple-600"
        },
        heroImage: "https://images.unsplash.com/photo-1585937421612-70a008356f36?q=80&w=2070",
        about: "Exploring the diverse culinary landscape of India. From the tandoors of the north to the coconut curries of the south.",
        menu: [
            {
                category: "Curries", items: [
                    { name: "Butter Chicken", price: "$20", desc: "Rich tomato cream sauce, fenugreek" },
                    { name: "Lamb Rogan Josh", price: "$24", desc: "Kashmiri chilies, yogurt sauce" }
                ]
            },
            {
                category: "Tandoor", items: [
                    { name: "Chicken Tikka", price: "$18", desc: "Marinated in yogurt and spices" },
                    { name: "Naan Basket", price: "$8", desc: "Garlic, butter, and plain naan" }
                ]
            }
        ],
        contact: {
            address: "555 Curry Ct, London, UK",
            phone: "(555) 999-0000",
            email: "namaste@spiceroute.com"
        }
    },
    9: {
        name: "The Bakery",
        type: "Demo 9",
        tagline: "Baked with Love",
        colors: {
            primary: "bg-orange-800",
            secondary: "bg-orange-100",
            text: "text-orange-900",
            textLight: "text-orange-50",
            accent: "text-orange-600"
        },
        heroImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072",
        about: "Nothing beats the smell of fresh bread. We use traditional sourdough starters and long fermentation processes for superior flavor.",
        menu: [
            {
                category: "Breads", items: [
                    { name: "Sourdough Loaf", price: "$8", desc: "Crusty outside, soft inside" },
                    { name: "Focaccia", price: "$6", desc: "Rosemary and sea salt" }
                ]
            },
            {
                category: "Pastries", items: [
                    { name: "Pain au Chocolat", price: "$4.50", desc: "Dark chocolate filled" },
                    { name: "Fruit Tart", price: "$6", desc: "Seasonal fruits, custard cream" }
                ]
            }
        ],
        contact: {
            address: "666 Flour St, Paris, FR",
            phone: "(555) 444-5555",
            email: "bonjour@thebakery.com"
        }
    }
};

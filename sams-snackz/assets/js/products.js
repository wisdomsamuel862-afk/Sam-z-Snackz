/* Owner catalogue. Add confirmed prices, then set available:true when ordering is open. */
const PRODUCTS = [
  { id: "buns", type: "snacks", name: "Buns", price: 0,
    why: "Golden, round Nigerian-style buns with a crisp outside and a soft centre. A satisfying snack for any time of day.",
    image: "assets/images/snacks/buns.webp", available: false },
  { id: "zobo", type: "drinks", name: "Zobo Drink", price: 0,
    why: "A chilled hibiscus drink with a deep ruby colour. Serve cold for a refreshing drink.",
    image: "assets/images/drinks/zobo-classic.webp", available: false }
];
const findProduct = id => PRODUCTS.find(p => p.id === id);
const naira = n => "₦" + Number(n).toLocaleString("en-NG");

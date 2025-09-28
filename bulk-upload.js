<script>
const products = [
  {
    name: "Pink Lipstick",
    description: "Matte finish",
    price: 299,
    imageUrl: "https://yourlink.com/image1.jpg"
  },
  {
    name: "Gold Earrings",
    description: "Trendy round hoops",
    price: 499,
    imageUrl: "https://yourlink.com/image2.jpg"
  }
  // Add more products here...
];

products.forEach(product => {
  db.collection("products").add(product)
    .then(() => console.log("Product added:", product.name))
    .catch(err => console.error("Error:", err));
});
</script>

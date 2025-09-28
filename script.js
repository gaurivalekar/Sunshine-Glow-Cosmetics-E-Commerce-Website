document.addEventListener("DOMContentLoaded", function () {
    const products = document.querySelectorAll(".product");
    const sections = document.querySelectorAll("section");
    const shopBtn = document.querySelector(".shop-btn");
    const header = document.querySelector("header");

    // 1. प्रोडक्ट होव्हर: चमकणारा + हलणारा प्रभाव
    products.forEach(product => {
        product.addEventListener("mouseenter", () => {
            product.style.transform = "scale(1.15) rotate(3deg)";
            product.style.boxShadow = "0px 10px 20px rgba(255, 20, 147, 0.6)";
        });

        product.addEventListener("mouseleave", () => {
            product.style.transform = "scale(1) rotate(0)";
            product.style.boxShadow = "0px 5px 10px rgba(255, 20, 147, 0.2)";
        });
    });

    // 2. स्क्रोल अॅनिमेशन (fade-in + slide-in)
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.3 });

    sections.forEach(section => {
        observer.observe(section);
    });

    // 3. स्क्रोल केल्यावर हेडर पारदर्शक होईल
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.background = "rgba(255, 102, 178, 0.9)";
            header.style.backdropFilter = "blur(10px)";
        } else {
            header.style.background = "#ff66b2";
            header.style.backdropFilter = "none";
        }
    });

    // 4. बटणवर चमकणारा इफेक्ट
    shopBtn.addEventListener("mouseover", () => {
        shopBtn.style.transform = "scale(1.1)";
        shopBtn.style.transition = "0.3s ease-in-out";
    });

    shopBtn.addEventListener("mouseout", () => {
        shopBtn.style.transform = "scale(1)";
    });

    // 5. प्रोडक्ट्स हलके वर-खाली हालतील (luxury floating effect)
    function floatAnimation() {
        products.forEach(product => {
            product.classList.toggle("floating");
        });
    }
    
    setInterval(floatAnimation, 3000);
});




const productList = document.getElementById("product-list");

firebase.firestore().collection("products").get().then(snapshot => {
  snapshot.forEach(doc => {
    const product = doc.data();
    productList.innerHTML += `
      <div>
        <img src="${product.imageUrl}" width="100">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p>₹${product.price}</p>
        <button onclick="addToCart('${doc.id}')">Add to Cart</button>
      </div>
    `;
  });
});




// Sign up
auth.createUserWithEmailAndPassword(email, password)
  .then(user => alert("User registered"))
  .catch(err => alert(err.message));

// Login
auth.signInWithEmailAndPassword(email, password)
  .then(user => alert("Logged in"))
  .catch(err => alert(err.message));



  function addToCart(productId) {
    const user = auth.currentUser;
    if (!user) return alert("Login first!");
  
    db.collection("carts").add({
      userId: user.uid,
      productId: productId,
      quantity: 1
    }).then(() => {
      alert("Added to cart");
    });
  }

  

  function addToCart(productId) {
    const user = firebase.auth().currentUser;
    if (!user) {
      alert("Please log in to add to cart.");
      return;
    }
  
    db.collection("carts").add({
      userId: user.uid,
      productId: productId,
      quantity: 1,
      addedAt: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
      alert("Added to cart!");
    });
  }
  








  firebase.auth().onAuthStateChanged(user => {
    if (user) {
      db.collection("carts").where("userId", "==", user.uid)
        .get().then(snapshot => {
          snapshot.forEach(doc => {
            const data = doc.data();
            console.log("Cart item:", data);
            // You can fetch product info using data.productId from "products" collection
          });
        });
    } else {
      alert("Login to see cart.");
    }
  });
  
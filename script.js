function scrollToProducts() {
  // If you have a product section, it will scroll there
  const section = document.querySelector("products.html") || document.querySelector(".products");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  } else {
    alert("Products section not found yet.");
  }
}
function enquireNow() {
  let phone = "916263021169";
  let message = "Hello, I want to enquire about your products.";
  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
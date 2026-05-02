function enquireNow() {
  let phone = "916263021169";
  let message = "Hello, I want to enquire about your products.";
  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
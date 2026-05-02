function enquireNow() {
  let phone = "916263021169";
  let message = "Hello, I want to enquire about your products.";
  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function sendMessage() {
    const name = document.querySelector('input[placeholder="Your Name"]').value;
    const message = document.querySelector('textarea').value;

    if (name === "" || message === "") {
        alert("Please fill required fields!");
        return;
    }

    const url = "https://wa.me/916263021169?text="
        + encodeURIComponent("Name: " + name + "\nMessage: " + message);

    window.open(url, "_blank");
}
function openWhatsApp() {
  const phone = "2547XXXXXXXX"; // replace with actual Benuru number
  const message = encodeURIComponent("Hello Benuru Group of Schools!");
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}

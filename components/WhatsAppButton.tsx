export function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '254718612803';
  const text = encodeURIComponent(
    "Hello Jayshuaz Software Solutions. I'm interested in improving my BnB bookings.",
  );

  return (
    <a
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noopener"
      className="whatsapp-float"
      aria-label="Chat with Jayshuaz on WhatsApp"
    >
      <span className="wa-dot" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}

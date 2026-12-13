import { MessageCircle } from 'lucide-react'

/** Bouton WhatsApp flottant (numéro des paramètres du site). Suivi : data-track="whatsapp_click". */
export function FloatingWhatsApp({ number, label }: { number?: string | null; label: string }) {
  const n = (number ?? '').replace(/\D/g, '')
  if (n.length < 8) return null
  return (
    <a
      href={`https://wa.me/${n}`}
      target="_blank"
      rel="noopener"
      data-track="whatsapp_click"
      data-floating-whatsapp
      aria-label={label}
      title={label}
      className="fixed bottom-5 end-5 z-[60] grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] print:hidden"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  )
}

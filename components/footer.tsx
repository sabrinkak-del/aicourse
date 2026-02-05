"use client"

interface FooterProps {
  onOpenModal: (modalId: string) => void
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="py-10 border-t border-[var(--glass-border)] bg-[#030712]">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="flex justify-center gap-8 mb-5 font-semibold">
          <button
            onClick={() => onOpenModal("terms")}
            className="text-[var(--text-muted)] transition-colors hover:text-[var(--primary)] bg-transparent border-none cursor-pointer"
          >
            תקנון
          </button>
          <button
            onClick={() => onOpenModal("privacy")}
            className="text-[var(--text-muted)] transition-colors hover:text-[var(--primary)] bg-transparent border-none cursor-pointer"
          >
            פרטיות
          </button>
          <button
            onClick={() => onOpenModal("faq")}
            className="text-[var(--text-muted)] transition-colors hover:text-[var(--primary)] bg-transparent border-none cursor-pointer"
          >
            שאלות נפוצות
          </button>
        </div>
        <div className="text-center border-t border-[var(--glass-border)] pt-5">
          <p className="text-[var(--text-muted)]">&copy; 2026 AI Master. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  )
}

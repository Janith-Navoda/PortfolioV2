import { useState } from 'react'
import { X } from 'lucide-react'
import emailjs from '@emailjs/browser'

interface ContactFormProps {
  onClose: () => void
}

interface FormState {
  name: string
  email: string
  message: string
}

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error'

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string

export default function ContactForm({ onClose }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<SubmitStatus>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name:    form.name,
          from_email:   form.email,
          message:      form.message,
        },
        PUBLIC_KEY,
      )
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/80 backdrop-blur-sm px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-md bg-[#111111] border border-[#1f1f1f] rounded-sm p-8">
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
        >
          <X size={18} />
        </button>

        <h3 className="text-[#f0f0f0] font-semibold text-lg mb-1">Send a message</h3>
        <p className="font-mono text-xs text-[#a0a0a0] mb-6">I&apos;ll get back to you soon.</p>

        {status === 'sent' ? (
          <div className="flex flex-col items-center gap-4 py-8">
            <span className="font-mono text-xs text-[#a0a0a0] tracking-widest uppercase">
              Message sent
            </span>
            <p className="text-[#f0f0f0] text-sm text-center">
              Thanks for reaching out. I&apos;ll be in touch shortly.
            </p>
            <button
              onClick={onClose}
              className="mt-2 font-mono text-xs text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="font-mono text-xs text-[#a0a0a0] tracking-wide">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-sm px-4 py-2.5 text-sm text-[#f0f0f0] placeholder:text-[#3f3f3f] focus:outline-none focus:border-[#3f3f3f] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="font-mono text-xs text-[#a0a0a0] tracking-wide">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-sm px-4 py-2.5 text-sm text-[#f0f0f0] placeholder:text-[#3f3f3f] focus:outline-none focus:border-[#3f3f3f] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="font-mono text-xs text-[#a0a0a0] tracking-wide">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
                className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-sm px-4 py-2.5 text-sm text-[#f0f0f0] placeholder:text-[#3f3f3f] focus:outline-none focus:border-[#3f3f3f] transition-colors resize-none"
              />
            </div>

            {status === 'error' && (
              <p className="font-mono text-xs text-red-400">
                Something went wrong. Please try again or email me directly.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-2 w-full py-2.5 bg-[#f0f0f0] text-[#0a0a0a] text-sm font-medium rounded-sm hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

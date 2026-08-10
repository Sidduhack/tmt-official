import React, { useState } from 'react'
import { Check, X } from 'tabler-icons-react'
import Button from './Button'

type FormProps = {
  onSubmit: (data: Record<string, string>) => void
}

const Form: React.FC<FormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    if (!formData.subject) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    setIsSubmitting(true)
    try {
      await onSubmit(formData)
      setIsSuccess(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setIsSuccess(false), 5000)
    } catch (error) {
      console.error('Form submission failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="relative">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full bg-surface rounded-lg px-4 py-3 border ${
            errors.name ? 'border-error' : 'border-white/20'
          } focus:outline-none focus:border-primary transition-colors`}
          placeholder=" "
        />
        <label className="absolute left-4 top-4 text-text-muted peer-focus:top-[-1.5rem] peer-focus:text-sm peer-focus:text-primary transition-all">
          Name
        </label>
        {errors.name && (
          <p className="text-error text-sm mt-1 flex items-center">
            <X size={16} className="mr-1" />
            {errors.name}
          </p>
        )}
      </div>

      <div className="relative">
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full bg-surface rounded-lg px-4 py-3 border ${
            errors.email ? 'border-error' : 'border-white/20'
          } focus:outline-none focus:border-primary transition-colors`}
          placeholder=" "
        />
        <label className="absolute left-4 top-4 text-text-muted peer-focus:top-[-1.5rem] peer-focus:text-sm peer-focus:text-primary transition-all">
          Email
        </label>
        {errors.email && (
          <p className="text-error text-sm mt-1 flex items-center">
            <X size={16} className="mr-1" />
            {errors.email}
          </p>
        )}
      </div>

      <div className="relative">
        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={`w-full bg-surface rounded-lg px-4 py-3 border ${
            errors.subject ? 'border-error' : 'border-white/20'
          } focus:outline-none focus:border-primary transition-colors appearance-none`}
        >
          <option value="" disabled>
            Select a subject
          </option>
          <option value="partnership">Partnership Inquiry</option>
          <option value="support">Technical Support</option>
          <option value="general">General Question</option>
        </select>
        {errors.subject && (
          <p className="text-error text-sm mt-1 flex items-center">
            <X size={16} className="mr-1" />
            {errors.subject}
          </p>
        )}
      </div>

      <div className="relative">
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className={`w-full bg-surface rounded-lg px-4 py-3 border ${
            errors.message ? 'border-error' : 'border-white/20'
          } focus:outline-none focus:border-primary transition-colors resize-none`}
          placeholder=" "
        />
        <label className="absolute left-4 top-4 text-text-muted peer-focus:top-[-1.5rem] peer-focus:text-sm peer-focus:text-primary transition-all">
          Message
        </label>
        {errors.message && (
          <p className="text-error text-sm mt-1 flex items-center">
            <X size={16} className="mr-1" />
            {errors.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>

      {isSuccess && (
        <div className="flex items-center text-success text-sm">
          <Check size={16} className="mr-2" />
          Thank you! We'll get back to you soon.
        </div>
      )}
    </form>
  )
}

export default Form

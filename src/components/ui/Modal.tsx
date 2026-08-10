import React, { useEffect, useRef } from 'react'
import { modalOpen, modalClose } from '../../utils/animations'

type ModalProps = {
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void
  className?: string
}

const Modal: React.FC<ModalProps> = ({ children, isOpen, onClose, className = '' }) => {
  const modalRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      modalOpen(modalRef.current!, contentRef.current!)
    } else {
      modalClose(modalRef.current!, contentRef.current!)
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 bg-surface/90 backdrop-blur-lg flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === modalRef.current) {
          onClose()
        }
      }}
    >
      <div
        ref={contentRef}
        className={`bg-surface rounded-xl p-8 max-w-2xl w-full ${className}`}
      >
        {children}
      </div>
    </div>
  )
}

export default Modal

import { useEffect, useId, useRef } from 'react'
import {
  getConfirmedOrderingPlatforms,
  orderingModalContent,
  orderingPlatforms,
} from '../../data/ordering'
import { CloseIcon, ExternalLinkIcon } from './Icons'

function isElementFocusable(element) {
  if (!element || !element.isConnected) {
    return false
  }

  if (element.hasAttribute('disabled') || element.getAttribute('aria-disabled') === 'true') {
    return false
  }

  if (element.getClientRects().length === 0) {
    return false
  }

  const style = window.getComputedStyle(element)
  return style.display !== 'none' && style.visibility !== 'hidden'
}

function restoreFocusSafely(triggerRef, fallbackFocusRef) {
  const triggerElement = triggerRef?.current
  if (isElementFocusable(triggerElement)) {
    triggerElement.focus()
    return
  }

  const fallbackElement = fallbackFocusRef?.current
  if (isElementFocusable(fallbackElement)) {
    fallbackElement.focus()
    return
  }

  const mainElement = document.querySelector('main')
  if (mainElement) {
    if (!mainElement.hasAttribute('tabindex')) {
      mainElement.setAttribute('tabindex', '-1')
    }
    mainElement.focus()
  }
}

/**
 * Reusable Toast and Fantuan ordering selection modal built on the native
 * HTML <dialog> element (`showModal()`).
 *
 * Production mode displays confirmed ordering platforms only. Development
 * preview mode can optionally display clearly marked, non-clickable platform
 * placeholders while official URLs remain pending owner confirmation.
 */
export function OrderingModal({
  isOpen,
  onClose,
  triggerRef,
  fallbackFocusRef,
  showDevPreviewPlaceholders = false,
}) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const wasOpenRef = useRef(false)

  const titleId = useId()
  const descriptionId = useId()

  const confirmedPlatforms = getConfirmedOrderingPlatforms()
  const showDevPlaceholders =
    import.meta.env.DEV && showDevPreviewPlaceholders && confirmedPlatforms.length === 0

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return undefined
    }

    if (isOpen) {
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'

      if (!dialog.open) {
        dialog.showModal()
      }

      wasOpenRef.current = true
      closeButtonRef.current?.focus()

      return () => {
        document.body.style.overflow = previousOverflow
        if (dialog.open) {
          dialog.close()
        }
      }
    }

    if (dialog.open) {
      dialog.close()
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false
      restoreFocusSafely(triggerRef, fallbackFocusRef)
    }

    return undefined
  }, [isOpen, triggerRef, fallbackFocusRef])

  function handleCancel(event) {
    event.preventDefault()
    onClose()
  }

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      data-surface="light"
      className="ordering-dialog m-auto w-[calc(100%-2rem)] max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl border border-border-parchment bg-parchment p-0 text-ink-primary shadow-2xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-border-parchment pb-4">
          <div>
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-terracotta">
              Burmese Harp
            </p>
            <h2
              id={titleId}
              className="mt-1 font-serif text-3xl font-medium uppercase tracking-[0.08em] text-ink-primary"
            >
              {orderingModalContent.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={orderingModalContent.closeLabel}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-parchment text-ink-primary transition-colors duration-200 hover:bg-sand hover:text-lacquer-burgundy"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <p
          id={descriptionId}
          className="mt-4 font-sans text-sm leading-relaxed text-ink-secondary"
        >
          {orderingModalContent.description}
        </p>

        <div className="mt-6 space-y-3">
          {confirmedPlatforms.length > 0 &&
            confirmedPlatforms.map((platform) => (
              <a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 w-full items-center justify-between gap-4 rounded-lg border border-lacquer-border bg-lacquer-burgundy px-5 py-3.5 text-light-primary transition-colors duration-200 hover:bg-deep-wine"
              >
                <span className="font-serif text-xl font-medium uppercase tracking-[0.1em]">
                  {platform.name}
                </span>
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.14em] text-champagne">
                  <span>Order</span>
                  <ExternalLinkIcon className="h-4 w-4" />
                </span>
              </a>
            ))}

          {showDevPlaceholders && (
            <>
              <p className="rounded-md border border-ochre-border/40 bg-sand px-3.5 py-2.5 font-sans text-xs leading-relaxed text-ink-secondary">
                Development preview only: official ordering URLs are pending owner confirmation.
                Platform cards below are intentionally non-interactive.
              </p>
              {orderingPlatforms.map((platform) => (
                <div
                  key={platform.id}
                  className="flex min-h-14 w-full items-center justify-between gap-4 rounded-lg border border-dashed border-ochre-border/70 bg-video-frame px-5 py-3.5"
                >
                  <div>
                    <p className="font-serif text-xl font-medium uppercase tracking-[0.08em] text-ink-primary">
                      {platform.name}
                    </p>
                    <p className="font-sans text-xs text-ink-secondary">
                      Official link pending confirmation
                    </p>
                  </div>
                  <span className="rounded-full bg-sand px-3 py-1 font-sans text-xs font-medium uppercase tracking-[0.12em] text-ochre-accessible">
                    Pending
                  </span>
                </div>
              ))}
            </>
          )}

          {confirmedPlatforms.length === 0 && !showDevPlaceholders && (
            <p className="rounded-lg border border-border-parchment bg-sand p-4 font-sans text-sm leading-relaxed text-ink-secondary">
              Online ordering links are currently unavailable.
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-border-parchment pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-lacquer-burgundy px-5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-lacquer-burgundy transition-colors duration-200 hover:bg-lacquer-burgundy hover:text-light-primary"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  )
}

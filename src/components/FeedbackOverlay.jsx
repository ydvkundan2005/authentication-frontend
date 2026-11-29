export default function FeedbackOverlay({
  open,
  title,
  message,
  variant = 'success',
}) {
  if (!open) return null;

  return (
    <div className="feedback-backdrop">
      <section
        className="feedback-card"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className={`feedback-symbol feedback-symbol-${variant}`}>
          {variant === 'success' ? (
            <svg
              viewBox="0 0 24 24"
              width="32"
              height="32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12.5 9.5 17 19 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="feedback-check"
              />
            </svg>
          ) : (
            <span className="feedback-spinner" aria-hidden="true" />
          )}
        </div>

        <h2>{title}</h2>
        <p>{message}</p>

        <div className="feedback-progress" aria-hidden="true">
          <span />
        </div>
      </section>
    </div>
  );
}

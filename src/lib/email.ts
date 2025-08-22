export async function sendEmail(opts: { to: string; subject: string; html: string }) {
  // TODO: integrate actual provider (Resend, Postmark, SES). For now, log to console in dev.
  if (process.env.NODE_ENV !== 'production') {
    console.log('EMAIL', opts)
  }
}

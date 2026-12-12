import { TwoFactorForm } from './TwoFactorForm'

export const dynamic = 'force-dynamic'

export default function TwoFactorPage() {
  return (
    <main style={{ maxWidth: 460, margin: '64px auto', padding: '0 20px' }}>
      <p style={{ fontWeight: 700, color: '#333498', letterSpacing: '.02em', margin: 0 }}>Hooked OS</p>
      <h1 style={{ fontSize: 28, margin: '6px 0 18px' }}>Double authentification</h1>
      <TwoFactorForm />
    </main>
  )
}

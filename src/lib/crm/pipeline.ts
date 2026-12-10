/** Pipeline commercial validé par la direction. */
export const PIPELINE = [
  { value: 'new', label: 'Nouveau', open: true },
  { value: 'to-contact', label: 'À contacter', open: true },
  { value: 'contacted', label: 'Contacté', open: true },
  { value: 'qualified', label: 'Qualifié', open: true },
  { value: 'meeting', label: 'Rendez-vous', open: true },
  { value: 'proposal', label: 'Proposition', open: true },
  { value: 'negotiation', label: 'Négociation', open: true },
  { value: 'won', label: 'Gagné', open: false },
  { value: 'lost', label: 'Perdu', open: false },
  { value: 'spam', label: 'Spam', open: false },
] as const
export type Stage = (typeof PIPELINE)[number]['value']
export const OPEN_STAGES = PIPELINE.filter((p) => p.open).map((p) => p.value)
export const QUALIFIED_STAGES: Stage[] = ['qualified', 'meeting', 'proposal', 'negotiation', 'won']
export const stageLabel = (v?: string | null) =>
  PIPELINE.find((p) => p.value === v)?.label ?? v ?? ''

'use client'

import { useEffect } from 'react'

/**
 * Écran de connexion : bouton « afficher / masquer le mot de passe » ajouté au champ existant de Payload.
 * Purement visuel : le formulaire, sa validation, la limitation des tentatives et la double authentification restent
 * ceux du serveur. Le mot de passe est remasqué à l'envoi du formulaire.
 */
export function PasswordToggle() {
  useEffect(() => {
    const attach = () => {
      const input = document.querySelector<HTMLInputElement>('.login__form input[name="password"], form input[type="password"][name="password"]')
      if (!input || input.dataset.hkToggle) return
      input.dataset.hkToggle = '1'
      const wrap = input.parentElement
      if (!wrap) return
      wrap.style.position = 'relative'
      input.style.paddingInlineEnd = '44px'
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'hk-pw-toggle'
      const sync = () => {
        const shown = input.type === 'text'
        btn.setAttribute('aria-label', shown ? 'Masquer le mot de passe' : 'Afficher le mot de passe')
        btn.setAttribute('aria-pressed', String(shown))
        btn.textContent = shown ? 'Masquer' : 'Afficher'
      }
      btn.addEventListener('click', () => {
        input.type = input.type === 'password' ? 'text' : 'password'
        sync()
        input.focus()
      })
      input.form?.addEventListener('submit', () => {
        input.type = 'password'
        sync()
      })
      sync()
      wrap.appendChild(btn)
    }
    attach()
    const obs = new MutationObserver(attach)
    obs.observe(document.body, { childList: true, subtree: true })
    return () => obs.disconnect()
  }, [])
  return null
}

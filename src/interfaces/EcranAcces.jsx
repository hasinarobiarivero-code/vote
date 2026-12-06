import { useState } from 'react'

function AccessScreen({ onContinue, onViewResults }) {
  const [studentId, setStudentId] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!/^\d{6,12}$/.test(studentId.trim())) {
      setError('Saisissez un numéro composé de 6 à 12 chiffres.')
      return
    }

    setError('')
    onContinue()
  }

  return (
    <section className="access-layout">
      <div className="access-copy">
        <div className="eyebrow"><span className="eyebrow-pip" /> ÉLECTION DE PROMOTION · 2025—2026</div>
        <h1>Une promo.<br /><span>Un choix</span><br />qui compte.</h1>
        <p className="access-intro">
          Aujourd’hui, c’est votre voix qui dessine la suite. Choisissez la personne qui représentera votre promotion.
        </p>
        <div className="access-countdown">
          <div className="countdown-icon" aria-hidden="true">↗</div>
          <div>
            <strong>Le scrutin est ouvert</strong>
            <span>Votre vote ne prend qu’une minute.</span>
          </div>
          <span className="open-pill">EN COURS</span>
        </div>
        <div className="access-trust">
          <span className="trust-icon" aria-hidden="true">✓</span>
          <span><strong>Un vote, une voix.</strong> Votre choix reste confidentiel.</span>
        </div>
      </div>

      <div className="access-card">
        <div className="card-kicker">VOTRE PROMOTION</div>
        <h2>À toi de voter.</h2>
        <p className="card-description">Pour commencer, confirmez votre identité étudiante.</p>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="student-id">Numéro de carte étudiante</label>
          <div className={`input-wrap${error ? ' input-error' : ''}`}>
            <span className="input-icon" aria-hidden="true">▤</span>
            <input
              autoComplete="off"
              id="student-id"
              inputMode="numeric"
              onChange={(event) => {
                setStudentId(event.target.value.replace(/\D/g, '').slice(0, 12))
                if (error) setError('')
              }}
              placeholder="Ex. 20241234"
              value={studentId}
              aria-describedby={error ? 'id-error' : 'id-help'}
            />
          </div>
          {error ? (
            <p className="field-error" id="id-error">{error}</p>
          ) : (
            <p className="field-help" id="id-help">Votre numéro se trouve sur votre carte étudiante.</p>
          )}
          <button className="button button-primary access-submit" type="submit">
            Accéder au vote <span aria-hidden="true">→</span>
          </button>
        </form>
        <div className="privacy-note">
          <span aria-hidden="true">▣</span>
          <span>Votre identité sert uniquement à vérifier votre participation. Elle n’est pas liée à votre choix.</span>
        </div>
      </div>

      <div className="access-bottom">
        <div className="candidate-teaser">
          <span className="avatar-stack" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=75" alt="" />
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=75" alt="" />
            <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=80&q=75" alt="" />
          </span>
          <span><strong>3 candidats</strong><small>Découvrez leurs idées et leurs projets</small></span>
          <button className="text-button" type="button" onClick={onViewResults}>Voir les candidats <span aria-hidden="true">→</span></button>
        </div>
        <span className="access-security"><span aria-hidden="true">⌑</span> Vote sécurisé &amp; anonyme</span>
      </div>
    </section>
  )
}

export default AccessScreen

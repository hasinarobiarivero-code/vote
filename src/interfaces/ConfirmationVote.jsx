function SuccessScreen({ candidate, onViewResults }) {
  return (
    <section className="success-screen">
      <div className="success-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="presentation">
          <path d="m13 24 7 7 15-16" />
        </svg>
      </div>
      <div className="eyebrow success-eyebrow"><span className="eyebrow-pip" /> VOTE ENREGISTRÉ</div>
      <h1>Ta voix compte.<br /><span>Merci d’avoir voté !</span></h1>
      <p className="success-copy">Votre participation a bien été prise en compte. Merci de faire vivre la démocratie de votre promotion.</p>

      <div className="vote-receipt">
        <div className="receipt-head">
          <span>VOTRE PARTICIPATION</span>
          <span className="receipt-check">✓ CONFIRMÉE</span>
        </div>
        <div className="receipt-content">
          <div className="receipt-check-large" aria-hidden="true">✓</div>
          <div>
            <strong>Vote enregistré avec succès</strong>
            <span>Votre choix reste secret et ne peut pas être retrouvé à partir de cette confirmation.</span>
          </div>
        </div>
        {candidate && (
          <div className="receipt-choice">
            <span>Votre vote a été transmis.</span>
            <span className="receipt-anonymous">Choix confidentiel <i aria-hidden="true">⌑</i></span>
          </div>
        )}
      </div>

      <button className="button button-primary success-results" onClick={onViewResults} type="button">
        Découvrir les résultats <span aria-hidden="true">→</span>
      </button>
      <div className="success-footnote"><span aria-hidden="true">✦</span> Chaque voix fait la différence.</div>
    </section>
  )
}

export default SuccessScreen

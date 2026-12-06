function BallotScreen({ candidates, selectedCandidate, onSelect, onConfirm }) {
  return (
    <section className="ballot-screen">
      <div className="screen-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-pip" /> LE SCRUTIN · 2025—2026</div>
          <h1>Qui portera ta voix<span> ?</span></h1>
          <p>Choisissez une personne. Prenez le temps de découvrir chaque candidature.</p>
        </div>
        <div className="step-indicator"><span>01</span><i /> 02 <i /> 03</div>
      </div>

      <div className="ballot-notice">
        <span className="notice-icon" aria-hidden="true">i</span>
        <span><strong>Un seul choix possible.</strong> Votre vote sera définitif après confirmation.</span>
        <span className="notice-remaining">3 CANDIDATS</span>
      </div>

      <div className="candidate-list">
        {candidates.map((candidate, index) => {
          const isSelected = selectedCandidate?.id === candidate.id
          return (
            <button
              aria-pressed={isSelected}
              className={`candidate-card${isSelected ? ' candidate-selected' : ''}`}
              key={candidate.id}
              onClick={() => onSelect(candidate)}
              type="button"
            >
              <span className="candidate-number">0{index + 1}</span>
              <img className="candidate-photo" src={candidate.image} alt={`Portrait de ${candidate.name}`} />
              <span className="candidate-details">
                <span className="candidate-name">{candidate.name}</span>
                <span className="candidate-role">{candidate.role}</span>
                <span className="candidate-slogan">“{candidate.slogan}”</span>
                <span className="candidate-program">
                  {candidate.program.slice(0, 2).map((point) => (
                    <span key={point}><i aria-hidden="true">↗</i>{point}</span>
                  ))}
                </span>
              </span>
              <span className={`radio-mark${isSelected ? ' radio-checked' : ''}`} aria-hidden="true">
                {isSelected && <span />}
              </span>
              <span className="candidate-accent" />
            </button>
          )
        })}
      </div>

      <div className="ballot-footer">
        <div className="ballot-anonymity"><span aria-hidden="true">⌑</span> Votre vote est confidentiel et anonyme.</div>
        <button
          className="button button-primary ballot-submit"
          disabled={!selectedCandidate}
          onClick={onConfirm}
          type="button"
        >
          Continuer <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}

export default BallotScreen

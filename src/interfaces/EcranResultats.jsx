import { totalStudents } from '../donnees/candidats.js'

function ResultsScreen({ candidates, participation, onBack }) {
  const totalVotes = candidates.reduce((sum, candidate) => sum + candidate.votes, 0)
  const participationRate = Math.min(100, Math.round((participation / totalStudents) * 1000) / 10)
  const sortedCandidates = [...candidates].sort((a, b) => b.votes - a.votes)

  return (
    <section className="results-screen">
      <div className="screen-heading results-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-pip" /> ÉLECTION DE PROMOTION · 2025—2026</div>
          <h1>Le scrutin, en un coup d’œil<span>.</span></h1>
          <p>Merci à toutes celles et ceux qui ont déjà fait entendre leur voix.</p>
        </div>
        <span className="results-live"><i /> RÉSULTATS EN DIRECT</span>
      </div>

      <div className="results-banner">
        <div className="results-banner-copy">
          <span className="banner-label">UNE PROMO. UN CHOIX QUI COMPTE.</span>
          <strong>La démocratie, c’est vous.</strong>
          <span>Le scrutin est ouvert. Les résultats évoluent avec chaque vote.</span>
        </div>
        <span className="banner-flag" aria-hidden="true">✳</span>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <span className="stat-label">VOTES ENREGISTRÉS</span>
          <strong>{totalVotes}</strong>
          <span className="stat-foot"><i className="stat-dot magenta-dot" /> voix exprimées</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">PARTICIPATION</span>
          <strong>{participationRate}<small>%</small></strong>
          <span className="stat-foot"><i className="stat-dot blue-dot" /> {participation} sur {totalStudents} étudiants</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">CANDIDATS</span>
          <strong>{String(candidates.length).padStart(2, '0')}</strong>
          <span className="stat-foot"><i className="stat-dot gold-dot" /> pour représenter la promo</span>
        </article>
      </div>

      <div className="results-columns">
        <section className="results-panel">
          <div className="panel-heading">
            <div><span className="panel-overline">TENDANCES DU SCRUTIN</span><h2>Répartition des voix</h2></div>
            <span className="total-votes-pill">{totalVotes} voix</span>
          </div>
          <div className="result-candidate-list">
            {sortedCandidates.map((candidate, index) => {
              const percentage = totalVotes ? Math.round((candidate.votes / totalVotes) * 1000) / 10 : 0
              return (
                <article className="result-candidate" key={candidate.id}>
                  <img src={candidate.image} alt="" />
                  <div className="result-candidate-main">
                    <div className="result-name-line">
                      <strong>{candidate.name}</strong>
                      {index === 0 && <span className="leading-tag">EN TÊTE</span>}
                    </div>
                    <span className="result-role">{candidate.role}</span>
                    <div className={`progress-track ${candidate.color}`}>
                      <span style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                  <div className="result-score"><strong>{candidate.votes}</strong><span>{percentage}%</span></div>
                </article>
              )
            })}
          </div>
          <div className="results-panel-foot"><span>Dernière mise à jour</span><strong>À l’instant</strong></div>
        </section>

        <aside className="participation-panel">
          <span className="panel-overline">MOBILISATION DE LA PROMO</span>
          <h2>Votre voix fait<br />la différence.</h2>
          <div className="participation-ring" style={{ '--progress': `${participationRate * 3.6}deg` }}>
            <div><strong>{participationRate}<small>%</small></strong><span>DE PARTICIPATION</span></div>
          </div>
          <div className="participation-legend">
            <span><i className="legend-active" /> Ont voté <strong>{participation}</strong></span>
            <span><i className="legend-inactive" /> Restants <strong>{totalStudents - participation}</strong></span>
          </div>
          <div className="results-note"><span aria-hidden="true">✦</span> Chaque vote compte. Partagez le scrutin autour de vous.</div>
        </aside>
      </div>

      <div className="results-bottom">
        <span><i className="status-dot" /> Scrutin en cours · Les chiffres sont provisoires</span>
        <button className="text-button" onClick={onBack} type="button">Retour au scrutin <span aria-hidden="true">→</span></button>
      </div>
    </section>
  )
}

export default ResultsScreen

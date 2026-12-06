function ConfirmationDialog({ candidate, onCancel, onConfirm }) {
  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onCancel()
    }}>
      <section
        aria-labelledby="confirm-title"
        aria-modal="true"
        className="confirm-dialog"
        role="dialog"
      >
        <button aria-label="Fermer" className="dialog-close" onClick={onCancel} type="button">×</button>
        <div className="dialog-symbol" aria-hidden="true">!</div>
        <div className="eyebrow dialog-eyebrow">DERNIÈRE ÉTAPE</div>
        <h2 id="confirm-title">Votre choix est-il définitif ?</h2>
        <p>Vous vous apprêtez à voter pour :</p>
        <div className="confirm-candidate">
          <img src={candidate.image} alt="" />
          <span><strong>{candidate.name}</strong><small>{candidate.slogan}</small></span>
          <span className="confirm-check" aria-hidden="true">✓</span>
        </div>
        <div className="confirm-warning">
          <span aria-hidden="true">⌑</span>
          <span>Une fois confirmé, votre vote ne pourra pas être modifié.</span>
        </div>
        <button className="button button-primary dialog-confirm" onClick={onConfirm} type="button">
          Oui, je confirme mon vote <span aria-hidden="true">→</span>
        </button>
        <button className="button button-quiet" onClick={onCancel} type="button">Revoir mon choix</button>
      </section>
    </div>
  )
}

export default ConfirmationDialog

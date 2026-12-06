import { useState } from 'react'
import AccessScreen from './interfaces/EcranAcces.jsx'
import BallotScreen from './interfaces/BulletinVote.jsx'
import ResultsScreen from './interfaces/EcranResultats.jsx'
import SuccessScreen from './interfaces/ConfirmationVote.jsx'
import ConfirmationDialog from './composants/DialogueConfirmation.jsx'
import { candidates as initialCandidates } from './donnees/candidats.js'
import './application.css'

function App() {
  const [screen, setScreen] = useState('access')
  const [selectedCandidate, setSelectedCandidate] = useState(null)
  const [confirmedCandidate, setConfirmedCandidate] = useState(null)
  const [candidates, setCandidates] = useState(initialCandidates)
  const [participation, setParticipation] = useState(186)
  const [dialogOpen, setDialogOpen] = useState(false)

  const confirmVote = () => {
    if (!selectedCandidate) return

    setCandidates((current) =>
      current.map((candidate) =>
        candidate.id === selectedCandidate.id
          ? { ...candidate, votes: candidate.votes + 1 }
          : candidate,
      ),
    )
    setParticipation((current) => current + 1)
    setConfirmedCandidate(selectedCandidate)
    setDialogOpen(false)
    setScreen('success')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button
          className="brand"
          type="button"
          aria-label="Retour à l'accueil"
          onClick={() => setScreen('access')}
        >
          <span className="brand-mark">v.</span>
          <span>voix<span className="brand-dot">.</span></span>
        </button>
        <nav className="main-nav" aria-label="Navigation principale">
          <button
            type="button"
            className={screen !== 'results' ? 'nav-link active' : 'nav-link'}
            onClick={() => setScreen(screen === 'success' ? 'success' : 'access')}
          >
            Le scrutin
          </button>
          <button
            type="button"
            className={screen === 'results' ? 'nav-link active' : 'nav-link'}
            onClick={() => setScreen('results')}
          >
            Résultats
          </button>
        </nav>
        <div className="topbar-status">
          <span className="status-dot" />
          <span>Scrutin ouvert</span>
        </div>
      </header>

      <main className="main-content">
        {screen === 'access' && (
          <AccessScreen
            onContinue={() => setScreen('ballot')}
            onViewResults={() => setScreen('results')}
          />
        )}
        {screen === 'ballot' && (
          <BallotScreen
            candidates={candidates}
            selectedCandidate={selectedCandidate}
            onSelect={setSelectedCandidate}
            onConfirm={() => setDialogOpen(true)}
          />
        )}
        {screen === 'success' && (
          <SuccessScreen
            candidate={confirmedCandidate}
            onViewResults={() => setScreen('results')}
          />
        )}
        {screen === 'results' && (
          <ResultsScreen
            candidates={candidates}
            participation={participation}
            onBack={() => setScreen('access')}
          />
        )}
      </main>

      {dialogOpen && selectedCandidate && (
        <ConfirmationDialog
          candidate={selectedCandidate}
          onCancel={() => setDialogOpen(false)}
          onConfirm={confirmVote}
        />
      )}
    </div>
  )
}

export default App

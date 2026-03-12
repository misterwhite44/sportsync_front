import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function Profil({ userId }) {
  const [profile, setProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        // Récupérer le profil tennis de l'utilisateur
        const profileRes = await fetch(
          `${API_URL}/user-tennis-profile/?user_id=${userId}`
        );
        const profiles = await profileRes.json();
        // On suppose que l'API retourne un tableau de profils, on prend le premier lié à l'utilisateur
        const userProfile = Array.isArray(profiles)
          ? profiles.find((p) => p.user_id === userId || p.user_id === Number(userId))
          : null;
        setProfile(userProfile || null);

        // Récupérer les matchs tennis de l'utilisateur
        const tennisMatchesRes = await fetch(
          `${API_URL}/user-tennis-match/?user_id=${userId}`
        );
        const tennisMatches = await tennisMatchesRes.json();
        // Correction : filtrer côté front si l'API ne filtre pas
        const filteredTennisMatches = Array.isArray(tennisMatches)
          ? tennisMatches.filter(m => m.user_id === userId || m.user_id === Number(userId))
          : [];
        // Récupérer les autres matchs (tous sports)
        const matchesRes = await fetch(
          `${API_URL}/users/matches?user_id=${userId}`
        );
        const matchesData = await matchesRes.json();
        setMatches([
          ...filteredTennisMatches.map(m => ({
            ...m,
            type: 'tennis',
            displayDate: m.match_date,
            displayOpponent: m.opponent_name,
            displayScore: m.score,
            displayCompetition: m.competition,
            displayLocation: m.location,
            displayResult: m.result || '',
          })),
          ...(Array.isArray(matchesData) ? matchesData.map(m => ({
            ...m,
            type: m.sport || 'autre',
            displayDate: m.match_date,
            displayOpponent: m.opponent,
            displayScore: m.score,
            displayCompetition: m.competition || '',
            displayLocation: m.location || '',
            displayResult: m.result || '',
          })) : [])
        ]);
      } catch (err) {
        setError('Erreur lors du chargement du profil');
      } finally {
        setLoading(false);
      }
    }
    if (userId) fetchData();
  }, [userId]);

  let avatarLetter = 'U';
  if (profile) {
    if (profile.fft_id && profile.fft_id.length > 0) {
      avatarLetter = profile.fft_id[0].toUpperCase();
    }
  }

  if (loading) return (
    <div style={{position:'fixed',top:0,left:0,width:'100vw',height:'100vh',display:'flex',justifyContent:'center',alignItems:'center',background:'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',zIndex:1000}}>
      <div className="loader"></div>
      <span style={{marginLeft:12,color:'#fff',fontSize:22}}>Chargement du profil...</span>
    </div>
  );
  if (error) return (
    <div style={{position:'fixed',top:0,left:0,width:'100vw',height:'100vh',display:'flex',justifyContent:'center',alignItems:'center',background:'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',zIndex:1000}}>
      <div className="error-message">{error}</div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', minWidth: '100vw', background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', padding: 0, margin: 0, display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
      <div style={{ width: '100%', maxWidth: 600, margin: '48px auto 0 auto', padding: '0 16px' }}>
        <div style={{ background: 'white', borderRadius: 16, boxShadow: '0 4px 24px #0002', padding: 32, marginBottom: 32, textAlign: 'center', position: 'relative' }}>
          <div style={{
            width: 100,
            height: 100,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #2a5298 0%, #1e3c72 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: 40,
            fontWeight: 700,
            margin: '0 auto 16px auto',
            boxShadow: '0 2px 8px #0001',
          }}>
            {avatarLetter}
          </div>
          <h2 style={{ margin: 0, color: '#1e3c72' }}>Profil Tennis</h2>
          <div style={{ marginTop: 16, fontSize: 18 }}>
            <p><b>FFT ID :</b> {profile?.fft_id || <span style={{color:'#aaa'}}>Non renseigné</span>}</p>
            <p><b>Classement :</b> {profile?.ranking || <span style={{color:'#aaa'}}>Non renseigné</span>}</p>
            <p><b>Club :</b> {profile?.club || <span style={{color:'#aaa'}}>Non renseigné</span>}</p>
          </div>
        </div>
        <div style={{ background: 'white', borderRadius: 16, boxShadow: '0 4px 24px #0002', padding: 32 }}>
          <h3 style={{ color: '#1e3c72', marginTop: 0 }}>Historique des matchs</h3>
          {matches.length === 0 ? (
            <div style={{ color: '#aaa', textAlign: 'center' }}>Aucun match trouvé.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 16 }}>
                <thead>
                  <tr style={{ background: '#f5f7fa' }}>
                    <th style={{ padding: 8, borderRadius: 8, color: '#1e3c72' }}>Sport</th>
                    <th style={{ padding: 8, borderRadius: 8, color: '#1e3c72' }}>Date</th>
                    <th style={{ padding: 8, borderRadius: 8, color: '#1e3c72' }}>Adversaire</th>
                    <th style={{ padding: 8, borderRadius: 8, color: '#1e3c72' }}>Score</th>
                    <th style={{ padding: 8, borderRadius: 8, color: '#1e3c72' }}>Résultat</th>
                    <th style={{ padding: 8, borderRadius: 8, color: '#1e3c72' }}>Compétition</th>
                    <th style={{ padding: 8, borderRadius: 8, color: '#1e3c72' }}>Lieu</th>
                  </tr>
                </thead>
                <tbody>
                  {matches.map((m, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: 8 }}>{m.type}</td>
                      <td style={{ padding: 8 }}>{m.displayDate}</td>
                      <td style={{ padding: 8 }}>{m.displayOpponent}</td>
                      <td style={{ padding: 8 }}>{m.displayScore}</td>
                      <td style={{ padding: 8 }}>{m.displayResult}</td>
                      <td style={{ padding: 8 }}>{m.displayCompetition}</td>
                      <td style={{ padding: 8 }}>{m.displayLocation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      <style>{`
        html, body, #root {
          height: 100%;
          margin: 0;
          padding: 0;
        }
        .loader {
          border: 6px solid #f3f3f3;
          border-top: 6px solid #1e3c72;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .error-message {
          color: #fff;
          background: #e74c3c;
          padding: 16px;
          border-radius: 8px;
          text-align: center;
          margin: 32px auto;
          max-width: 400px;
        }
      `}</style>
    </div>
  );
}

export default Profil;

import { useState } from 'react';
import Profil from './Profil';
import Login from './Login';

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return <Profil userId={user.id} />;
}

export default App;

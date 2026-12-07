import { Routes, Route } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-2">
      <h1 className="text-4xl font-bold text-amber-crypt">JobCrypt Detectives</h1>
      <p className="text-bone/70">Every job is a case. Crack it or bury it.</p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* Add your routes here. One line per page. */}
    </Routes>
  );
}

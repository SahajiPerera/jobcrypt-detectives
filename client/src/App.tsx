import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Card from './components/Card';
import Button from './components/Button';
import Input from './components/Input';
import StatusBadge from './components/StatusBadge';

function Home() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-amber-crypt">JobCrypt Detectives</h1>
      <p className="text-bone/70">Every job is a case. Crack it or bury it.</p>
      <Card className="space-y-3 max-w-sm">
        <StatusBadge status="investigating" />
        <StatusBadge status="buried" />
        <Input label="Company" placeholder="Infosys" />
        <div className="flex gap-2">
          <Button>Save</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="danger">Bury</Button>
        </div>
      </Card>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Layout>
  );
}
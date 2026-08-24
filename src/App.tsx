import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ClaimPage from './pages/ClaimPage';
import AdminPortal from './pages/AdminPortal';
import SoundwaveEditor from './pages/editors/SoundwaveEditor';
import ReceiptEditor from './pages/editors/ReceiptEditor';
import DictionaryEditor from './pages/editors/DictionaryEditor';
import CoordinatesEditor from './pages/editors/CoordinatesEditor';
import StarmapEditor from './pages/editors/StarmapEditor';
import CassetteEditor from './pages/editors/CassetteEditor';
import TypewriterEditor from './pages/editors/TypewriterEditor';
import PolaroidEditor from './pages/editors/PolaroidEditor';
import PatentEditor from './pages/editors/PatentEditor';
import PantoneEditor from './pages/editors/PantoneEditor';
import NewspaperEditor from './pages/editors/NewspaperEditor';
import HeartEditor from './pages/editors/HeartEditor';
import AirbnbEditor from './pages/editors/AirbnbEditor';
import ToddlerEditor from './pages/editors/ToddlerEditor';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/20 custom-scrollbar">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/claim" element={<ClaimPage />} />
        <Route path="/admin-portal" element={<AdminPortal />} />
        <Route path="/editor/soundwave" element={<SoundwaveEditor />} />
        <Route path="/editor/receipt" element={<ReceiptEditor />} />
        <Route path="/editor/typography" element={<DictionaryEditor />} />
        <Route path="/editor/coordinates" element={<CoordinatesEditor />} />
        <Route path="/editor/starmap" element={<StarmapEditor />} />
        <Route path="/editor/cassette" element={<CassetteEditor />} />
        <Route path="/editor/typewriter" element={<TypewriterEditor />} />
        <Route path="/editor/polaroid" element={<PolaroidEditor />} />
        <Route path="/editor/patent" element={<PatentEditor />} />
        <Route path="/editor/pantone" element={<PantoneEditor />} />
        <Route path="/editor/newspaper" element={<NewspaperEditor />} />
        <Route path="/editor/heart" element={<HeartEditor />} />
        <Route path="/editor/airbnb" element={<AirbnbEditor />} />
        <Route path="/editor/toddler" element={<ToddlerEditor />} />
      </Routes>
    </div>
  );
}

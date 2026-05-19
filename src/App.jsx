import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ChatProvider } from './context/ChatContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import ChatInterface from './pages/ChatInterface';
import EmotionDashboard from './pages/EmotionDashboard';
import InsightsSection from './pages/InsightsSection';
import SafeSpace from './pages/SafeSpace';
import GhostReaderPage from './pages/GhostReaderPage';
import AstrologerPage from './pages/AstrologerPage';

export default function App() {
  return (
    <ThemeProvider>
      <ChatProvider>
        <BrowserRouter>
          <div className="bg-gray-950 dark:bg-gray-950 min-h-screen transition-colors duration-300">
            <Navbar />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/chat" element={<ChatInterface />} />
              <Route path="/dashboard" element={<EmotionDashboard />} />
              <Route path="/insights" element={<InsightsSection />} />
              <Route path="/safe" element={<SafeSpace />} />
              <Route path="/ghost-reader" element={<GhostReaderPage />} />
              <Route path="/astrologer" element={<AstrologerPage />} />
            </Routes>
          </div>
        </BrowserRouter>
      </ChatProvider>
    </ThemeProvider>
  );
}

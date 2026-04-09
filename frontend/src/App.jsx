import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import QuotesList from './pages/QuotesList';
import QuotePage from './pages/QuotePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quotes" element={<QuotesList />} />
        <Route path="/quotes/:id" element={<QuotePage />} />
      </Routes>
    </Router>
  );
}

export default App;

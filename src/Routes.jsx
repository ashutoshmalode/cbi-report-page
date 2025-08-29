import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import page components
import SouthAmericaSeedFeedMarketResearchReportPage from './pages/SouthAmericaSeedFeedMarketResearchReport';
import MarketResearchReportDetailsPage from './pages/MarketResearchReportDetailsPage';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/south-america-seed-feed-market-research-report" element={<SouthAmericaSeedFeedMarketResearchReportPage />} />
        <Route path="/market-research-report-details" element={<MarketResearchReportDetailsPage />} />
        <Route path="/" element={<SouthAmericaSeedFeedMarketResearchReportPage />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
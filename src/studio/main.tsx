import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import '../design/tokens.css';
import { StudioApp } from './StudioApp';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <StudioApp />
    </MotionConfig>
  </React.StrictMode>,
);

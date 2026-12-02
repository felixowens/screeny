import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import '../design/tokens.css';
import { PopupApp } from './PopupApp';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <PopupApp />
    </MotionConfig>
  </React.StrictMode>,
);

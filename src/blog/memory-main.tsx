import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import '../design/tokens.css';
import { AgentMemoryApp } from './AgentMemoryApp';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <AgentMemoryApp />
    </MotionConfig>
  </React.StrictMode>,
);

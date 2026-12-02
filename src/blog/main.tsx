import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import '../design/tokens.css';
import { BlogApp } from './BlogApp';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <BlogApp />
    </MotionConfig>
  </React.StrictMode>,
);

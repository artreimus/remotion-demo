import React from 'react';
import { AbsoluteFill } from 'remotion';
import '../style.css';

interface SceneLayoutProps {
  children: React.ReactNode;
}

export const SceneLayout: React.FC<SceneLayoutProps> = ({ children }) => {
  return (
    <AbsoluteFill className="container">
      <div className="film-grain" />
      {children}
    </AbsoluteFill>
  );
};

import React from 'react';

export const EthLogo: React.FC<{ size?: number }> = ({ size = 200 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 784.37 1277.39" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        <path d="M392.07,0,383.5,29.11V874.63l8.57,8.55,392.06-231.75Z" fill="#343434"/>
        <path d="M392.07,0,0,651.43,392.07,883.18V472.33Z" fill="#8C8C8C"/>
        <path d="M392.07,954.81l-4.83,5.89v302.72l4.83,13.97L784.37,698.39,392.07,954.81Z" fill="#3C3C3B"/>
        <path d="M392.07,1277.39V954.81L0,698.39Z" fill="#8C8C8C"/>
        <path d="M392.07,883.18,784.13,651.43,392.07,472.33Z" fill="#141414"/>
        <path d="M0,651.43,392.07,883.18V472.33Z" fill="#393939"/>
      </g>
    </svg>
  );
};

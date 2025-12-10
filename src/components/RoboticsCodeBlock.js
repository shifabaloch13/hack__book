import React from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

// A simple component to display robotics-related code blocks with special styling
function RoboticsCodeBlock({ children, language = '', title = '' }) {
  return (
    <div className="robotics-code-block">
      {title && <div className="code-block-title">{title}</div>}
      <pre className={`language-${language}`}>
        <code>{children}</code>
      </pre>
    </div>
  );
}

export default BrowserOnly(() => ({
  default: RoboticsCodeBlock,
}));
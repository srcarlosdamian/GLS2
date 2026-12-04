import React from 'react';
import { DevicePreviewShell } from './components/DevicePreviewShell';

export const App: React.FC = () => {
  return (
    <DevicePreviewShell>
      <div className="w-full h-full bg-canvas" />
    </DevicePreviewShell>
  );
};

export default App;

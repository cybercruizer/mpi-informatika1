import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { MODULES_META } from './data/modulesMeta';
import { ModuleId } from './types/game';
import { HomePage } from './pages/HomePage';
import { IFPLayout } from './components/common/IFPLayout';
import { IdentifyModule } from './modules/IdentifyModule';
import { CompareModule } from './modules/CompareModule';
import { ChooseModule } from './modules/ChooseModule';
import { SortModule } from './modules/SortModule';
import { GroupModule } from './modules/GroupModule';
import { SequenceModule } from './modules/SequenceModule';

const AppContent: React.FC = () => {
  const { progress } = useGame();
  const [activeModule, setActiveModule] = useState<ModuleId | null>(null);
  const [level, setLevel] = useState<number>(1);

  const handleSelectModule = (id: ModuleId) => {
    setActiveModule(id);
    setLevel(1);
  };

  if (!activeModule) {
    return <HomePage onSelectModule={handleSelectModule} />;
  }

  const meta = MODULES_META.find((m) => m.id === activeModule) ?? MODULES_META[0];
  const completedLevels = progress[activeModule] ?? [];

  const renderModule = () => {
    const props = {
      level,
      onSelectLevel: setLevel,
      onBackHome: () => setActiveModule(null),
    };
    switch (activeModule) {
      case 'identify':
        return <IdentifyModule {...props} />;
      case 'compare':
        return <CompareModule {...props} />;
      case 'choose':
        return <ChooseModule {...props} />;
      case 'sort':
        return <SortModule {...props} />;
      case 'group':
        return <GroupModule {...props} />;
      case 'sequence':
        return <SequenceModule {...props} />;
    }
  };

  return (
    <IFPLayout
      title={meta.title}
      emoji={meta.emoji}
      level={level}
      totalLevels={3}
      onSelectLevel={setLevel}
      completedLevels={completedLevels}
      onBackHome={() => setActiveModule(null)}
      accentColorClass={meta.color}
    >
      {renderModule()}
    </IFPLayout>
  );
};

export function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;

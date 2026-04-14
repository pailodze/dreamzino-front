import React, { FC } from 'react';
import BonusHeader from './components/BonusHeader/BonusHeader';
import BonusStats from './components/BonusStats/BonusStats';
import BonusProgress from './components/BonusProgress/BonusProgress';

interface BonusCardProps {
  title: string;
  subtitle: string;
  description: string;
  stats: Array<{ label: string; value: string }>;
  progressValue?: number;
  wagerMultiplier: number;
}

const BonusCard: FC<BonusCardProps> = ({
  title,
  subtitle,
  description,
  stats,
  progressValue = 70,
  wagerMultiplier
}) => {
  return (
    <div className="rounded-[16px] bg-elevation p-5 backdrop-blur-[100px] flex flex-col gap-6">
      <div className="flex flex-col gap-6 md:flex-row items-start justify-between">
        <BonusHeader title={title} subtitle={subtitle} description={description} />
        <BonusStats stats={stats} />
      </div>
      <BonusProgress
        value={progressValue}
        wagerMultiplier={wagerMultiplier}
      />
    </div>
  );
};

export default BonusCard;

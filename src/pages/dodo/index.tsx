import React from 'react';
import DoduHero from '../../components/dodo/DodoHero';
import DoduHowItWorks from '../../components/dodo/DodoHowItWorks';
import DoduPlans from '../../components/dodo/DodoPlans';
import DoduWhyUs from '../../components/dodo/DodoWhyUs';
import DoduCTA from '../../components/dodo/DodoCTA';

const DoduLanding: React.FC = () => {
  return (
    <div className="min-h-screen">
      <DoduHero />
      <DoduHowItWorks />
      <DoduPlans />
      <DoduWhyUs />
      <DoduCTA />
    </div>
  );
};

export default DoduLanding;

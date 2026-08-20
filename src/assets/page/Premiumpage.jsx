import React from 'react';
import { 
  TbVolumeOff, 
  TbDownload, 
  TbArrowsShuffle, 
  TbHeadphones, 
  TbUsers, 
  TbPlaylistAdd 
} from 'react-icons/tb';
import { BsSpotify } from 'react-icons/bs';

const benefits = [
  { id: 1, icon: TbVolumeOff, text: 'Ad-free music listening' },
  { id: 2, icon: TbDownload, text: 'Download to listen offline' },
  { id: 3, icon: TbArrowsShuffle, text: 'Play songs in any order' },
  { id: 4, icon: TbHeadphones, text: 'High audio quality' },
  { id: 5, icon: TbUsers, text: 'Listen with friends in real time' },
  { id: 6, icon: TbPlaylistAdd, text: 'Organize listening queue' },
];

const plans = [
  {
    id: 'individual',
    title: 'Individual',
    badge: 'Free for 3 months',
    color: '#ffd2d7',
    features: ['1 Premium account', 'Cancel anytime'],
  },
  {
    id: 'student',
    title: 'Student',
    badge: 'Free for 1 month',
    color: '#c4b5fd',
    features: ['1 verified Premium account', 'Discount for eligible students', 'Cancel anytime'],
  },
  {
    id: 'duo',
    title: 'Duo',
    badge: null,
    color: '#ffc862',
    features: ['2 Premium accounts', 'Cancel anytime'],
  },
  {
    id: 'family',
    title: 'Family',
    badge: null,
    color: '#a5c9ff',
    features: ['Up to 6 Premium accounts', 'Parental controls for the plan manager', 'Cancel anytime'],
  },
];

const Premiumpage = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 text-white font-sans pb-28">
      
      <div className="w-full max-w-md space-y-6">
        
        {/* Why Join Premium Section */}
        <div className="bg-[#181818] rounded-xl p-5 border border-zinc-800/80">
          <h2 className="text-xl font-bold mb-4 pb-3 border-b border-zinc-800">
            Why join Premium?
          </h2>
          
          <div className="space-y-4">
            {benefits.map((item) => {
              const IconComponent = item.icon;
              return (
                <div key={item.id} className="flex items-center gap-4">
                  <IconComponent className="w-6 h-6 text-zinc-200" />
                  <p className="text-sm font-medium">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Header Text */}
        <div className="text-center pt-2">
          <h2 className="text-2xl font-bold mt-1">Available plans</h2>
        </div>

        {/* Available Plans Cards */}
        <div className="space-y-4">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className="bg-[#181818] rounded-xl relative overflow-hidden p-5 border border-zinc-800/80 flex flex-col justify-between"
            >
              {plan.badge && (
                <div 
                  className="inline-block self-start -mt-5 -ml-5 px-3 py-1 rounded-br-lg text-xs font-bold text-black"
                  style={{ backgroundColor: plan.color }}
                >
                  {plan.badge}
                </div>
              )}

              <div className={`flex items-center gap-1.5 ${plan.badge ? 'mt-3' : ''}`}>
                <BsSpotify className="w-5 h-5 text-white" />
                <span className="text-xs font-bold tracking-tight">Premium</span>
              </div>

              <h3 className="text-2xl font-bold mt-1 mb-3" style={{ color: plan.color }}>
                {plan.title}
              </h3>

              <ul className="space-y-1.5 text-sm text-zinc-200 list-disc list-inside mb-6 font-medium">
                {plan.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <button 
                className="w-full py-3.5 rounded-full font-bold text-sm hover:brightness-95 text-black transition-transform active:scale-95"
                style={{ backgroundColor: plan.color }}
              >
                Get started
              </button>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default Premiumpage;
import React from 'react';
import { Inbox, Settings, Zap, ArrowRight } from 'lucide-react';
import { features } from '../data/mock';

const iconMap = {
  Inbox: Inbox,
  Settings: Settings,
  Zap: Zap
};

const Features = () => {
  return (
    <section className="py-20 px-6 bg-[#F5F1EA]">
      <div className="max-w-7xl mx-auto space-y-32">
        {features.map((feature, index) => {
          const Icon = iconMap[feature.icon];
          const isReversed = index % 2 === 1;

          return (
            <div
              key={feature.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                isReversed ? 'lg:grid-flow-dense' : ''
              }`}
            >
              {/* Text Content */}
              <div className={`space-y-6 ${isReversed ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#6B8FF7] rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-[#6B8FF7] font-semibold text-lg">{feature.category}</span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold text-[#1E3A5F] leading-tight">
                  {feature.title}
                </h2>

                {feature.badge && (
                  <div className="flex items-center space-x-3">
                    <span className="inline-block px-3 py-1 bg-[#E8EDFA] text-[#6B8FF7] text-sm font-semibold rounded-full">
                      {feature.badge}
                    </span>
                    <span className="text-[#6B8FF7] font-medium">{feature.badgeText}</span>
                  </div>
                )}

                <p className="text-xl text-[#4A6FA5] leading-relaxed">
                  {feature.description}
                </p>

                <button className="group inline-flex items-center space-x-2 px-6 py-3 border-2 border-[#1E3A5F] text-[#1E3A5F] rounded-full font-semibold hover:bg-[#1E3A5F] hover:text-white transition-all">
                  <span>{feature.cta}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Illustration */}
              <div className={`${isReversed ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                {feature.illustration === 'growth' && <GrowthIllustration />}
                {feature.illustration === 'automation' && <AutomationIllustration />}
                {feature.illustration === 'transactional' && <TransactionalIllustration />}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const GrowthIllustration = () => (
  <div className="relative w-full aspect-square max-w-md mx-auto">
    <div className="absolute inset-0 bg-gradient-to-br from-[#BFD4F8] to-[#E8EDFA] rounded-full opacity-50"></div>
    {/* Circular rings */}
    {[0, 1, 2, 3].map((ring) => (
      <div
        key={ring}
        className="absolute inset-0 rounded-full border-2 border-[#A8BFE8]"
        style={{
          transform: `scale(${0.4 + ring * 0.2})`,
          opacity: 1 - ring * 0.15
        }}
      ></div>
    ))}
    {/* Email icons */}
    {[0, 45, 90, 135].map((angle, i) => (
      <div
        key={i}
        className="absolute w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center"
        style={{
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) rotate(${angle}deg) translate(0, -140px)`
        }}
      >
        <Inbox className="w-6 h-6 text-[#6B8FF7]" />
      </div>
    ))}
    {/* Center card */}
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-xl p-6 min-w-[200px]">
      <p className="text-sm text-[#6B8AB8] mb-1">Audience Growth</p>
      <p className="text-4xl font-bold text-[#6B8FF7]">80 (+23%)</p>
      <p className="text-xs text-[#6B8AB8] mt-1">Last 30 days</p>
    </div>
  </div>
);

const AutomationIllustration = () => (
  <div className="relative w-full aspect-square max-w-md mx-auto">
    <div className="absolute inset-0 bg-gradient-to-br from-[#BFD4F8] to-[#E8EDFA] rounded-full opacity-50"></div>
    {/* Flow diagram */}
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 space-y-8">
      <div className="bg-white rounded-lg shadow-lg p-4 text-center min-w-[180px]">
        <Inbox className="w-8 h-8 text-[#6B8FF7] mx-auto mb-2" />
        <p className="text-sm font-semibold text-[#1E3A5F]">EMAIL WAS OPENED?</p>
      </div>
      <div className="flex space-x-4">
        <div className="bg-white rounded-lg shadow-lg p-3 text-center flex-1">
          <p className="text-xs font-semibold text-green-600">YES</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-3 text-center flex-1">
          <p className="text-xs font-semibold text-red-600">NO</p>
        </div>
      </div>
    </div>
  </div>
);

const TransactionalIllustration = () => (
  <div className="relative w-full aspect-square max-w-md mx-auto">
    <div className="absolute inset-0 bg-gradient-to-br from-[#BFD4F8] to-[#E8EDFA] rounded-full opacity-50"></div>
    {/* Lightning bolt effect */}
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
      <Zap className="w-32 h-32 text-[#6B8FF7] animate-pulse" />
    </div>
    {/* Email cards */}
    {[-60, 0, 60].map((offset, i) => (
      <div
        key={i}
        className="absolute top-1/2 left-1/2 bg-white rounded-lg shadow-lg p-4 min-w-[160px] transform transition-transform hover:scale-105"
        style={{
          transform: `translate(-50%, calc(-50% + ${offset}px))`,
          zIndex: 3 - Math.abs(offset / 20)
        }}
      >
        <div className="h-2 bg-[#E8EDFA] rounded mb-2"></div>
        <div className="h-2 bg-[#E8EDFA] rounded w-3/4 mb-2"></div>
        <div className="h-2 bg-[#E8EDFA] rounded w-1/2"></div>
      </div>
    ))}
  </div>
);

export default Features;

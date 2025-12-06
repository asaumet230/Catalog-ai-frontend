import { ArrowRight, Download } from 'lucide-react';
import type { Platform } from '@/app/config';
import { platforms, getPlatformName } from '@/app/config';

interface PlatformSelectorProps {
  selectedPlatform: Platform | null;
  onSelectPlatform: (platform: Platform) => void;
  onContinue: () => void;
  onDownloadTemplate: () => void;
}

export const PlatformSelector: React.FC<PlatformSelectorProps> = ({
  selectedPlatform,
  onSelectPlatform,
  onContinue,
  onDownloadTemplate,
}) => {
  const platformName = selectedPlatform ? getPlatformName(selectedPlatform) : '';

  return (
    <>
      {/* Platform cards grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          const isSelected = selectedPlatform === platform.id;

          return (
            <button
              key={platform.id}
              onClick={() => onSelectPlatform(platform.id)}
              className={`
                relative p-6 rounded-xl border text-left transition-all duration-300
                ${
                  isSelected
                    ? 'bg-white/10 border-cyan-500 shadow-lg shadow-cyan-500/20'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }
              `}
            >
              {/* Checkmark */}
              {isSelected && (
                <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${platform.gradient} flex items-center justify-center mb-4`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-2">{platform.name}</h3>

              {/* Description */}
              <p className="text-slate-400 text-sm mb-4">{platform.description}</p>

              {/* Features */}
              <ul className="space-y-2">
                {platform.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: platform.color }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      {/* Actions */}
      {selectedPlatform && (
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            onClick={onDownloadTemplate}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
          >
            <Download className="w-5 h-5" />
            Download {platformName} Template
          </button>

          <button
            onClick={onContinue}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            Continue
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </>
  );
};

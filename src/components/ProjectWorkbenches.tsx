import { useState } from 'react';
import { CloudSun } from 'lucide-react';

type AgriLang = 'EN' | 'HI' | 'TA';
type AgriAgent = 'crop' | 'weather' | 'market' | 'schemes' | 'finance';

const AGRI_CONTENT: Record<
  AgriLang,
  {
    weatherDistrict: string;
    agents: Record<AgriAgent, { label: string; headline: string; detail: string }>;
  }
> = {
  EN: {
    weatherDistrict: 'Tamil Nadu · Humidity 64%',
    agents: {
      crop: {
        label: 'Crop Health',
        headline: 'Leaf Blight Diagnosis & NPK Plan',
        detail: 'Recommended foliar spray at dawn & balanced 82-44-38 NPK split.',
      },
      weather: {
        label: 'Weather',
        headline: '7-Day Microclimate Advisory',
        detail: 'Low rainfall window next 48h — ideal for irrigation & top dressing.',
      },
      market: {
        label: 'Market Price',
        headline: 'Regional Mandi Price Index',
        detail: 'Turmeric ₹14,200/qtl (+4.2% wk) · Paddy ₹2,340/qtl.',
      },
      schemes: {
        label: 'Gov Schemes',
        headline: 'PM-KISAN & Crop Insurance Match',
        detail: '3 eligible state & central subsidies matched for 2.4 ha holding.',
      },
      finance: {
        label: 'Finance',
        headline: 'Seasonal Input & Yield Ledger',
        detail: 'Projected net margin ₹64,500/acre with KCC 4% interest credit.',
      },
    },
  },
  HI: {
    weatherDistrict: 'तमिलनाडु · आर्द्रता 64%',
    agents: {
      crop: {
        label: 'फसल स्वास्थ्य',
        headline: 'पत्ती झुलसा निदान और NPK योजना',
        detail: 'भोर में फोलियर स्प्रे और संतुलित 82-44-38 NPK खुराक की सलाह।',
      },
      weather: {
        label: 'मौसम',
        headline: '7-दिवसीय सूक्ष्म जलवायु सलाह',
        detail: 'अगले 48 घंटों में कम वर्षा — सिंचाई और खाद के लिए उपयुक्त।',
      },
      market: {
        label: 'मंडी भाव',
        headline: 'क्षेत्रीय मंडी मूल्य सूचकांक',
        detail: 'हल्दी ₹14,200/क्विंटल (+4.2%) · धान ₹2,340/क्विंटल।',
      },
      schemes: {
        label: 'सरकारी योजनाएं',
        headline: 'पीएम-किसान और फसल बीमा मिलान',
        detail: '2.4 हेक्टेयर जोत के लिए 3 पात्र राज्य और केंद्रीय सब्सिडी।',
      },
      finance: {
        label: 'वित्त',
        headline: 'मौसमी लागत और उपज बही',
        detail: 'केसीसी 4% ब्याज ऋण के साथ अनुमानित शुद्ध लाभ ₹64,500/एकड़।',
      },
    },
  },
  TA: {
    weatherDistrict: 'தமிழ்நாடு · ஈரப்பதம் 64%',
    agents: {
      crop: {
        label: 'பயிர் நலம்',
        headline: 'இலை கருகல் நோய் மற்றும் NPK திட்டம்',
        detail: 'அதிகாலை தெளிப்பு மற்றும் சமநிலை 82-44-38 NPK அளவு பரிந்துரை.',
      },
      weather: {
        label: 'வானிலை',
        headline: '7-நாள் வானிலை ஆலோசனை',
        detail: 'அடுத்த 48 மணி நேரம் மழை குறைவு — நீர்ப்பாசனத்திற்கு உகந்தது.',
      },
      market: {
        label: 'சந்தை விலை',
        headline: 'மண்டல சந்தை விலை நிலவரம்',
        detail: 'மஞ்சள் ₹14,200/குவிண்டால் (+4.2%) · நெல் ₹2,340/குவிண்டால்.',
      },
      schemes: {
        label: 'அரசு திட்டங்கள்',
        headline: 'PM-KISAN & பயிர் காப்பீட்டு பொருத்தம்',
        detail: '2.4 ஹெக்டேர் நிலத்திற்கு 3 தகுதியான மானியத் திட்டங்கள்.',
      },
      finance: {
        label: 'நிதி',
        headline: 'பருவகால செலவு & மகசூல் கணக்கு',
        detail: 'KCC 4% வட்டி கடனுடன் ஏக்கருக்கு ₹64,500 நிகர லாப கணிப்பு.',
      },
    },
  },
};

export function AgriSevaWorkbench() {
  const [lang, setLang] = useState<AgriLang>('EN');
  const [activeAgent, setActiveAgent] = useState<AgriAgent>('crop');

  const currentLangData = AGRI_CONTENT[lang];
  const agentKeys: AgriAgent[] = ['crop', 'weather', 'market', 'schemes', 'finance'];

  return (
    <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-5 sm:p-6 text-light-on-surface dark:text-dark-on-surface flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline dark:border-dark-outline pb-3">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="font-mono text-mono-sm font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
            AgriSeva AI — Multi-Agent Workbench
          </span>
          <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            · Sample data — demo preview
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-mono-sm shrink-0">
          {(
            [
              { code: 'EN', label: 'EN' },
              { code: 'HI', label: 'हिं' },
              { code: 'TA', label: 'தமிழ்' },
            ] as const
          ).map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLang(item.code)}
              aria-pressed={lang === item.code}
              className={`px-2 py-0.5 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                lang === item.code
                  ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                  : 'border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        {/* Primary Active Agent Card */}
        <div className="sm:col-span-7 p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-mono-sm text-accent-strong dark:text-accent font-semibold uppercase">
              {currentLangData.agents[activeAgent].label} AGENT
            </span>
            <span className="px-2 py-0.5 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-mono text-mono-sm font-semibold shrink-0">
              Gemini-powered
            </span>
          </div>
          <div>
            <p className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {currentLangData.agents[activeAgent].headline}
            </p>
            {activeAgent !== 'crop' && (
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                {currentLangData.agents[activeAgent].detail}
              </p>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-light-outline dark:border-dark-outline font-mono text-mono-sm tabular-nums">
            <div>
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                N
              </span>
              <strong>82 kg/ha</strong>
            </div>
            <div>
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                P
              </span>
              <strong>44 kg/ha</strong>
            </div>
            <div>
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                K
              </span>
              <strong>38 kg/ha</strong>
            </div>
          </div>
        </div>

        {/* Weather Agent Card */}
        <div className="sm:col-span-5 p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-3">
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            WEATHER AGENT
          </span>
          <div className="flex items-baseline justify-between">
            <span className="font-display text-headline-lg text-accent-strong dark:text-accent tabular-nums">
              29°C
            </span>
            <CloudSun
              className="w-7 h-7 text-accent-strong dark:text-accent"
              aria-hidden="true"
            />
          </div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {currentLangData.weatherDistrict}
          </span>
        </div>
      </div>

      {/* 5-Agent Workflow Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
        {agentKeys.map((key) => {
          const isActive = activeAgent === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveAgent(key)}
              aria-pressed={isActive}
              className={`p-2.5 rounded-sm font-mono text-mono-sm text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                isActive
                  ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                  : 'bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface'
              }`}
            >
              {currentLangData.agents[key].label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

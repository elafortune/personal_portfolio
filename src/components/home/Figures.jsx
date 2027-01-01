import { useLanguage } from '../../context/LanguageContext';
import BeforeAfter from '../projects/BeforeAfter';

const fmt = (n, lang) => n.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR');

function Bars({ rows, lang }) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <dl className="space-y-4">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="flex justify-between gap-4 text-base mb-1.5">
            <dt className={row.kept ? 'font-semibold' : 'text-muted'}>{row.label}</dt>
            <dd className={`tnum ${row.kept ? 'font-semibold' : 'text-muted'}`}>{fmt(row.value, lang)}</dd>
          </div>
          <div className={`h-5 ${row.kept ? 'bg-leaf' : 'bg-before'}`} style={{ width: `${(row.value / max) * 100}%` }} />
        </div>
      ))}
    </dl>
  );
}

function FraudFigure({ t, lang }) {
  return (
    <Bars
      lang={lang}
      rows={[
        { label: t('fig_fraud_smote'), value: 18734 },
        { label: t('fig_fraud_none'), value: 6169 },
        { label: t('fig_fraud_kept'), value: 2702, kept: true },
      ]}
    />
  );
}

function RecallFigure({ t, lang }) {
  const values = [26.8, 40.5, 72, 77, 77.6];
  return (
    <ol className="grid grid-cols-5 gap-2 sm:gap-3">
      {values.map((value, i) => (
        <li key={value} className="flex flex-col">
          <div className="h-52 flex flex-col justify-end">
            <span className={`text-center text-sm sm:text-base tnum mb-1 ${i === 4 ? 'font-semibold' : 'text-muted'}`}>
              {fmt(value, lang)}{lang === 'fr' ? '\u00a0' : ''}%
            </span>
            <div className={i === 4 ? 'bg-leaf' : 'bg-before'} style={{ height: `${value * 2}px` }} />
          </div>
          <span className="text-center text-sm leading-tight text-muted mt-2">{t('fig_recall_steps')[i]}</span>
        </li>
      ))}
    </ol>
  );
}

function ClaimsFigure({ t }) {
  return (
    <div>
      <div className="grid grid-cols-7 gap-1.5 max-w-sm" aria-hidden="true">
        {Array.from({ length: 35 }, (_, i) => (
          <span key={i} className={`h-8 sm:h-9 ${i < 24 ? 'bg-leaf' : 'bg-leaf/35'}`} />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-1 mt-5 text-base">
        <li className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-leaf" />{t('fig_claims_exact')}</li>
        <li className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-leaf/35" />{t('fig_claims_near')}</li>
        <li className="text-muted">{t('fig_claims_far')}</li>
      </ul>
    </div>
  );
}

function VideoFigure({ t, lang }) {
  return (
    <Bars
      lang={lang}
      rows={[
        { label: 'PyTorch', value: 205 },
        { label: 'ONNX Runtime', value: 264 },
        { label: 'TensorRT INT8', value: 1239, kept: true },
      ]}
      t={t}
    />
  );
}

function GatewayFigure({ t }) {
  return (
    <ol className="space-y-1.5">
      {t('fig_gateway_steps').map((step, i) => (
        <li key={step} className="flex items-center gap-4 bg-white px-4 py-2.5 border-l-4 border-leaf">
          <span className="font-semibold text-leaf tnum">{i + 1}</span>
          {step}
        </li>
      ))}
    </ol>
  );
}

function DocumentsFigure({ t, lang }) {
  const [alone, text, direct] = t('fig_documents_rows');
  return (
    <Bars
      lang={lang}
      rows={[
        { label: text, value: 20.4 },
        { label: alone, value: 13 },
        { label: direct, value: 6.5, kept: true },
      ]}
    />
  );
}

function RlhfFigure({ t, lang }) {
  return (
    <>
      <Bars
        lang={lang}
        rows={[
          { label: 'DPO', value: 25 },
          { label: t('fig_rlhf_base'), value: 20 },
          { label: 'PPO', value: 15, kept: true },
          { label: 'GRPO', value: 15, kept: true },
        ]}
      />
      <p className="mt-4 text-sm text-muted">{t('fig_rlhf_note')}</p>
    </>
  );
}

const IMAGES = {
  video: '/images/projects/visdrone-1000.webp',
  twin: '/images/projects/twin-3d-1000.webp',
};

const FIGURES = {
  gateway: GatewayFigure,
  documents: DocumentsFigure,
  rlhf: RlhfFigure,

  fraud: FraudFigure,
  recall: RecallFigure,
  claims: ClaimsFigure,
  video: VideoFigure,
};

function Figure({ name }) {
  const { t, lang } = useLanguage();
  const Chart = FIGURES[name];
  return (
    <figure className="bg-mist">
      {name === 'erase' && <BeforeAfter bare />}
      {IMAGES[name] && (
        <img
          src={IMAGES[name]}
          alt={t(`fig_${name}_alt`)}
          width="1000"
          height="562"
          loading="lazy"
          className={`w-full object-cover ${name === 'video' ? 'aspect-[2/1]' : 'aspect-[16/10]'}`}
        />
      )}
      <div className="p-5 sm:p-7">
        <figcaption className={`font-semibold ${Chart ? 'mb-5' : ''}`}>{t(`fig_${name}`)}</figcaption>
        {Chart && <Chart t={t} lang={lang} />}
      </div>
    </figure>
  );
}

export default Figure;

const month = (date, lang) =>
  new Date(date).toLocaleDateString(lang === 'en' ? 'en-US' : 'fr-FR', { year: 'numeric', month: 'long' });

export const formatPeriod = ({ startDate, endDate }, lang) => {
  const start = month(startDate, lang);
  if (!endDate) return start;
  return lang === 'en' ? `${start} to ${month(endDate, lang)}` : `De ${start} à ${month(endDate, lang)}`;
};

export const formatMonth = month;

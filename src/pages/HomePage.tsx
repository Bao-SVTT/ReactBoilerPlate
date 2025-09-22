import { useTranslation } from "react-i18next";

export default function HomePage() {
  const { t } = useTranslation();
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold">{t('welcome')}</h1>
    </div>
  );
}

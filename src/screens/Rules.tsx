import Layout from '../components/Layout';
import { useLocale } from '../i18n/LocaleContext';
import { GAME_RULES } from '../data/gameRules';

export default function Rules() {
  const { locale } = useLocale();
  const copy = GAME_RULES[locale];
  return (
    <Layout showHomeNav showMenuNav title={copy.title}>
      <div className="screen screen--rules">
        <header className="rules__intro">
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </header>
        <div className="rules__grid">
          {copy.sections.map((section) => (
            <section className="rules__card" key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </Layout>
  );
}

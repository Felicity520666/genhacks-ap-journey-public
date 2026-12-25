import { useState } from 'react';
import { HAIR, SERVICES, type HairOption, type Service } from '../data/campusShop/catalog';
import { coinLabel, HAIR_NAMES, SHOP_COPY } from '../data/campusShop/copy';
import { campusLifeCopy } from '../data/campusLifeCopy';
import { useLocale } from '../i18n/LocaleContext';
import Button from './Button';

export default function SalonCatalogue() {
  const { locale } = useLocale();
  const copy = SHOP_COPY[locale];
  const [page, setPage] = useState<Service>('cuts');
  const [selected, setSelected] = useState<HairOption>();
  const options = HAIR.filter(option => option.service === page);
  return <details className="salon-catalogue">
    <summary>{copy.catalog}</summary>
    <section className="campus-shop" aria-label={copy.catalog}>
      <p>{copy.hairUnavailable}</p>
      <nav className="shop-departments" aria-label={copy.catalog}>
        {SERVICES.map(service => <Button key={service} variant="secondary" data-salon-page={service} aria-pressed={page === service}
          onClick={() => { setPage(service); setSelected(undefined); }}>{copy[service]}</Button>)}
      </nav>
      <div className="shop-rack">
        {options.map(option => <Button key={option.id} variant="secondary" data-salon-option={option.id}
          aria-pressed={selected === option} onClick={() => setSelected(option)}>
          <img src={option.src} alt="" loading="lazy"/>
          <span>{HAIR_NAMES[locale][option.id]}</span>
        </Button>)}
      </div>
      {selected && <article className="shop-preview salon-preview" data-salon-preview={selected.id}>
        <img src={selected.src} alt={copy.model}/>
        <div>
          <h3>{HAIR_NAMES[locale][selected.id]}</h3>
          <p><bdi>{coinLabel(locale, selected.price)}</bdi></p>
          <p role="status">{copy.hairUnavailable}</p>
          <Button variant="secondary" onClick={() => setSelected(undefined)}>{campusLifeCopy(locale).cancel}</Button>
        </div>
      </article>}
    </section>
  </details>;
}

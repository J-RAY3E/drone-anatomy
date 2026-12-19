import type { Lang } from '../data/types';

const COPY = {
  ru: {
    title: 'Как энергия помогает дрону взлететь',
    stages: [
      ['Аккумулятор', 'Даёт энергию'],
      ['Регулятор скорости', 'Меняет ток по команде'],
      ['Мотор', 'Вращает винт'],
      ['Винт', 'Толкает воздух вниз'],
    ],
    result: 'Поток воздуха поднимает дрон вверх.',
  },
  en: {
    title: 'How power makes the drone fly',
    stages: [
      ['Battery', 'Supplies energy'],
      ['Speed controller', 'Adjusts current on command'],
      ['Motor', 'Spins the propeller'],
      ['Propeller', 'Pushes air down'],
    ],
    result: 'The airflow lifts the drone upward.',
  },
} satisfies Record<Lang, { title: string; stages: [string, string][]; result: string }>;

export function PowerPath({ lang }: { lang: Lang }) {
  const copy = COPY[lang];

  return (
    <figure className="power-path" aria-label={copy.title}>
      <figcaption className="power-path-title">{copy.title}</figcaption>
      <ol className="power-path-stages">
        {copy.stages.map(([title, detail], index) => (
          <li className="power-path-stage" key={title}>
            <span className="power-path-index mono">0{index + 1}</span>
            <b>{title}</b>
            <small>{detail}</small>
          </li>
        ))}
      </ol>
      <p className="power-path-result">{copy.result}</p>
    </figure>
  );
}

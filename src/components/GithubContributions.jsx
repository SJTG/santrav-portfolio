import { useEffect, useState } from 'react';
import { GITHUB } from '../data';

const API = 'https://github-contributions-api.jogruber.de/v4/SJTG?y=last';

export function GithubContributions() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(API)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json) => active && setData(json))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);

  const days = data?.contributions ?? [];
  const total = data?.total?.lastYear;
  // La grilla va por columnas de 7 días; arrancamos en domingo para que cada fila sea un día de la semana.
  const padding = days.length ? new Date(days[0].date + 'T00:00').getDay() : 0;

  return (
    <section id="github">
      <h2>GitHub</h2>
      {failed && (
        <p>
          No se pudo cargar la actividad. Está en <a href={GITHUB}>github.com/SJTG</a>.
        </p>
      )}
      {!failed && !data && <p className="muted">Cargando…</p>}
      {data && (
        <>
          <p>
            {total} contribuciones en el último año en{' '}
            <a href={GITHUB} target="_blank" rel="noreferrer">github.com/SJTG</a>.
          </p>
          <div className="heatmap-scroll">
            <div className="heatmap" role="img" aria-label={`${total} contribuciones en el último año`}>
              {Array.from({ length: padding }, (_, i) => (
                <span key={`pad-${i}`} />
              ))}
              {days.map((d) => (
                <span
                  key={d.date}
                  className={`level-${d.level}`}
                  title={`${d.count} el ${d.date}`}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

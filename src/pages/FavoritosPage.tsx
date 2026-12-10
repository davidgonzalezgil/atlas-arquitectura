import { useFavoritos } from '../context/FavoritosContext';
import { useProgreso } from '../context/ProgresoContext';
import { listaEstilos } from '../data/arquitectura';
import { listaPintura } from '../data/pintura';
import { listaEscultura } from '../data/escultura';
import { EstiloCard } from '../components/EstiloCard';

export function FavoritosPage() {
  const { favoritos } = useFavoritos();
  const { progreso } = useProgreso();

  const obrasGuardadas = favoritos
    .map((fav) => {
      if (fav.disciplina === 'Arquitectura') {
        const obra = listaEstilos.find((o) => o.id === fav.id);
        return obra ? { obra, disciplina: fav.disciplina } : null;
      }
      if (fav.disciplina === 'Pintura') {
        const obra = listaPintura.find((o) => o.id === fav.id);
        return obra ? { obra, disciplina: fav.disciplina } : null;
      }
      const obra = listaEscultura.find((o) => o.id === fav.id);
      return obra ? { obra, disciplina: fav.disciplina } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const logradas = [
    {
      titulo: 'Coleccionista Inicial',
      desc: 'Guarda al menos 3 obras en tu colección',
      activa: favoritos.length >= 3,
    },
    {
      titulo: 'Visitante con Audioguía',
      desc: 'Escucha 3 audioguías de obras',
      activa: progreso.audiosEscuchados.length >= 3,
    },
    {
      titulo: 'Historiador del Arte',
      desc: 'Consigue 6 o más aciertos en el Quiz',
      activa: progreso.mejorPuntuacionQuiz >= 6,
    },
  ];

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Mi Colección y Progreso</h1>
        <p>Tu guía personalizada del museo y medallas de estudio desbloqueadas</p>

        {obrasGuardadas.length > 0 && (
          <div style={{ marginTop: '1.2rem' }} className="no-imprimir">
            <button className="btn-filtro activo" onClick={() => window.print()}>
              🖨️ Exportar Guía de Visita (PDF)
            </button>
          </div>
        )}
      </header>

      <section className="panel-logros no-imprimir">
        <div className="stats-resumen">
          <div>
            <strong>{favoritos.length}</strong>
            <span>Obras guardadas</span>
          </div>
          <div>
            <strong>{progreso.audiosEscuchados.length}</strong>
            <span>Audioguías oídas</span>
          </div>
          <div>
            <strong>{progreso.mejorPuntuacionQuiz} / 8</strong>
            <span>Récord en Quiz</span>
          </div>
        </div>

        <div className="medallas-grid">
          {logradas.map((m) => (
            <div key={m.titulo} className={`medalla-card ${m.activa ? 'desbloqueada' : ''}`}>
              <span className="medalla-icono">{m.activa ? '🏅' : '🔒'}</span>
              <div>
                <strong>{m.titulo}</strong>
                <p>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {obrasGuardadas.length === 0 ? (
        <p className="mensaje-vacio">
          Todavía no has guardado ninguna obra. Pulsa "☆ Guardar" en cualquier tarjeta para añadirla aquí.
        </p>
      ) : (
        <div className="grid-estilos">
          {obrasGuardadas.map(({ obra, disciplina }) => (
            <EstiloCard
              key={`${disciplina}-${obra.id}`}
              datos={obra}
              disciplina={disciplina}
            />
          ))}
        </div>
      )}
    </div>
  );
}
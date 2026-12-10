import { useFavoritos } from '../context/FavoritosContext';
import { listaEstilos } from '../data/arquitectura';
import { listaPintura } from '../data/pintura';
import { listaEscultura } from '../data/escultura';
import { EstiloCard } from '../components/EstiloCard';

export function FavoritosPage() {
  const { favoritos } = useFavoritos();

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

  return (
    <div className="contenedor">
      <header className="header">
        <h1>Mi Colección</h1>
        <p>Tus obras favoritas de Arquitectura, Pintura y Escultura guardadas en este navegador</p>
      </header>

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
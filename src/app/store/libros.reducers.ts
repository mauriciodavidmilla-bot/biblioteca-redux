import { createFeature, createReducer, on } from '@ngrx/store';
import { Libro } from '../shared/libro';
import { LibrosActions } from './libros.actions';

const agregarSinRepetir = (lista: Libro[], libro: Libro) =>
  lista.some((l) => l.id === libro.id) ? lista : [...lista, libro];

// Un atributo del estado global por cada feature
export const favoritosFeature = createFeature({
  name: 'favoritos',
  reducer: createReducer(
    { libros: [] as Libro[] },
    on(LibrosActions.agregarFavorito, (estado, { libro }) => ({ libros: agregarSinRepetir(estado.libros, libro) })),
  ),
});

export const lecturaFeature = createFeature({
  name: 'lectura',
  reducer: createReducer(
    { libros: [] as Libro[] },
    on(LibrosActions.leerAhora, (estado, { libro }) => ({ libros: agregarSinRepetir(estado.libros, libro) })),
  ),
});

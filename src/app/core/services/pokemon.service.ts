import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Pokemon } from '../models/pokemon.model';

const BASE_URL = 'https://pokeapi.co/api/v2';

@Injectable({
    providedIn: 'root'
})
export class PokemonService {

    private typeColors: { [key: string]: string } = {
        fire: '#FF4500', water: '#1E90FF', grass: '#228B22',
        electric: '#FFD700', psychic: '#FF69B4', ice: '#00CED1',
        dragon: '#8A2BE2', dark: '#2F2F2F', fairy: '#FFB6C1',
        normal: '#A8A878', fighting: '#C03028', poison: '#A040A0',
        ground: '#E0C068', flying: '#A890F0', bug: '#A8B820',
        rock: '#B8A038', ghost: '#705898', steel: '#B8B8D0',
    };

    constructor(private http: HttpClient) { }

    getPokemon(nameOrId: string): Observable<Pokemon> {
        return this.http.get<any>(`${BASE_URL}/pokemon/${nameOrId.toLowerCase()}`).pipe(
            map(data => this.formatPokemon(data))
        );
    }

    private formatPokemon(data: any): Pokemon {
        const mainType = data.types[0].type.name;

        return {
            id: data.id,
            name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
            poke_id: data.id.toString().padStart(3, '0'),
            types: data.types.map((t: any) => t.type.name),
            mainType: mainType,
            color: this.typeColors[mainType] || '#FFFFFF',
            height: data.height / 10,
            weight: data.weight / 10,
            stats: data.stats,
            abilities: data.abilities
                .filter((a: any) => !a.is_hidden)
                .map((a: any) => a.ability.name)
                .join(', '),
            hiddenAbility: data.abilities.find((a: any) => a.is_hidden)?.ability.name || 'Nenhuma',
            sprite: data.sprites.other['official-artwork'].front_default,
            spriteShiny: data.sprites.other['official-artwork'].front_shiny,
            description: '',
            isLegendary: false,
            isMythical: false
        };
    }

    // Vamos adicionar mais métodos depois
    getSpecies(name: string): Observable<any> {
        return this.http.get(`${BASE_URL}/pokemon-species/${name.toLowerCase()}`);
    }
}
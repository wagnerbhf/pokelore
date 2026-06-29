import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap, forkJoin, map, of } from 'rxjs';

export interface EvoNode {
    name: string;
    sprite: string;
    condition: string;
    evolvesTo: EvoNode[];
}

@Injectable({ providedIn: 'root' })
export class EvolutionService {
    constructor(private http: HttpClient) { }

    getChain(pokemonName: string): Observable<EvoNode> {
        return this.http.get<any>(`https://pokeapi.co/api/v2/pokemon-species/${pokemonName.toLowerCase()}`).pipe(
            switchMap(species => this.http.get<any>(species.evolution_chain.url)),
            switchMap(chain => this.buildNode(chain.chain, ''))
        );
    }

    private buildNode(node: any, condition: string): Observable<EvoNode> {
        return this.http.get<any>(`https://pokeapi.co/api/v2/pokemon/${node.species.name}`).pipe(
            switchMap(poke => {
                const sprite = poke.sprites?.other?.['official-artwork']?.front_default
                    || poke.sprites?.front_default || '';

                const children$ = node.evolves_to.length
                    ? forkJoin(node.evolves_to.map((child: any) =>
                        this.buildNode(child, this.getCondition(child.evolution_details?.[0]))
                    ))
                    : of([]);

                return children$.pipe(
                    map(children => ({
                        name: node.species.name,
                        sprite,
                        condition,
                        evolvesTo: children as EvoNode[],
                    }))
                );
            })
        );
    }

    private getCondition(details: any): string {
        if (!details) return '';
        if (details.min_level) return `Lv. ${details.min_level}`;
        if (details.item) return details.item.name.replace(/-/g, ' ');
        if (details.trigger?.name === 'trade') return 'Trade';
        if (details.min_happiness) return `Friendship${details.time_of_day ? ' (' + details.time_of_day + ')' : ''}`;
        if (details.held_item) return details.held_item.name.replace(/-/g, ' ');
        if (details.known_move) return `Move: ${details.known_move.name.replace(/-/g, ' ')}`;
        if (details.location) return 'Location';
        return details.trigger?.name?.replace(/-/g, ' ') || '';
    }
}
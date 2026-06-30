import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PokemonService } from '../core/services/pokemon.service';
import { EvolutionChainComponent } from '../shared/evolution-chain';
import { HttpClient } from '@angular/common/http';
import { TYPE_COLORS } from '../shared/type-colors';

@Component({
    selector: 'app-search',
    standalone: true,
    imports: [CommonModule, FormsModule, EvolutionChainComponent],
    templateUrl: './search.html',
    styleUrls: ['./search.scss'],
})
export class SearchComponent {
    searchTerm = '';
    pokemon: any = null;
    modalPokemon: any = null;
    species: any = null;
    description = '';
    loading = false;
    error = '';
    evoChain = false;

    constructor(
        private pokemonService: PokemonService,
        private http: HttpClient
    ) { }

    asEl(target: EventTarget | null): HTMLElement {
        return target as HTMLElement;
    }

    typeColor(type: string): string {
        return TYPE_COLORS[type] || '#9CA3AF';
    }

    search() {
        if (!this.searchTerm.trim()) return;
        this.loadPokemon(this.searchTerm.trim());
    }

    loadPokemon(nameOrId: string) {
        this.loading = true;
        this.error = '';
        this.pokemon = null;
        this.evoChain = false;

        this.pokemonService.getPokemon(nameOrId).subscribe({
            next: (data) => {
                this.pokemon = data;
                this.loading = false;
                this.evoChain = true;
                this.searchTerm = data.name;
            },
            error: () => {
                this.error = 'Pokémon not found. Try another name or number.';
                this.loading = false;
            }
        });
    }

    openModal() {
        this.loadModalPokemon(this.pokemon.name.toLowerCase());
    }

    loadModalPokemon(name: string) {
        this.pokemonService.getPokemon(name).subscribe(data => {
            this.modalPokemon = data;
            this.species = null;
            this.description = '';

            this.pokemonService.getSpecies(name).subscribe(speciesData => {
                this.species = speciesData;
                const ptEntry = speciesData.flavor_text_entries?.find((e: any) => e.language.name === 'pt-BR');
                const enEntry = speciesData.flavor_text_entries?.find((e: any) => e.language.name === 'en');
                const raw = ptEntry?.flavor_text || enEntry?.flavor_text || '';
                this.description = raw.replace(/\n|\f/g, ' ');
            });
        });
    }

    closeModal() {
        this.modalPokemon = null;
        this.species = null;
        this.description = '';
    }
}
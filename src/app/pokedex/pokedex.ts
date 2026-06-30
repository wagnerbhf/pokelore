import { Component, HostListener } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { PokemonService } from '../core/services/pokemon.service';
import { EvolutionChainComponent } from '../shared/evolution-chain';
import { TYPE_COLORS } from '../shared/type-colors';

interface Generation {
    id: number; roman: string; region: string;
    start: number; end: number; color: string; emoji: string;
}
interface PokemonEntry { id: number; name: string; }

@Component({
    selector: 'app-pokedex',
    standalone: true,
    imports: [CommonModule, TitleCasePipe, FormsModule, EvolutionChainComponent],
    templateUrl: './pokedex.html',
    styleUrls: ['./pokedex.scss'],
})
export class PokedexComponent {
    selectedGen: Generation | null = null;
    pokemonList: PokemonEntry[] = [];
    modalPokemon: any = null;
    loading = false;
    filterText = '';
    dropdownOpen = false;
    selectedPokemon = '';

    generations: Generation[] = [
        { id: 1, roman: 'I', region: 'Kanto', start: 1, end: 151, color: '#EF4444', emoji: '🔴' },
        { id: 2, roman: 'II', region: 'Johto', start: 152, end: 251, color: '#FACC15', emoji: '⭐' },
        { id: 3, roman: 'III', region: 'Hoenn', start: 252, end: 386, color: '#34D399', emoji: '🌿' },
        { id: 4, roman: 'IV', region: 'Sinnoh', start: 387, end: 493, color: '#60A5FA', emoji: '💎' },
        { id: 5, roman: 'V', region: 'Unova', start: 494, end: 649, color: '#A78BFA', emoji: '🌑' },
        { id: 6, roman: 'VI', region: 'Kalos', start: 650, end: 721, color: '#F472B6', emoji: '🌸' },
        { id: 7, roman: 'VII', region: 'Alola', start: 722, end: 809, color: '#FB923C', emoji: '🌺' },
        { id: 8, roman: 'VIII', region: 'Galar', start: 810, end: 905, color: '#38BDF8', emoji: '⚔️' },
        { id: 9, roman: 'IX', region: 'Paldea', start: 906, end: 1025, color: '#A3E635', emoji: '🫒' },
    ];

    constructor(private http: HttpClient, private pokemonService: PokemonService) { }

    // Fecha dropdown ao clicar fora
    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent) {
        const target = event.target as HTMLElement;
        if (!target.closest('[data-dropdown]')) {
            this.dropdownOpen = false;
        }
    }

    asEl(target: EventTarget | null): HTMLElement {
        return target as HTMLElement;
    }

    typeColor(type: string): string {
        return TYPE_COLORS[type] || '#9CA3AF';
    }

    get filteredList(): PokemonEntry[] {
        if (!this.filterText.trim()) return this.pokemonList;
        const f = this.filterText.toLowerCase().trim();
        return this.pokemonList.filter(p =>
            p.name.includes(f) || p.id.toString().includes(f)
        );
    }

    selectGen(gen: Generation) {
        this.selectedGen = gen;
        this.pokemonList = [];
        this.filterText = '';
        this.selectedPokemon = '';
        this.dropdownOpen = false;
        this.loading = true;

        const limit = gen.end - gen.start + 1;
        const offset = gen.start - 1;

        this.http.get<any>(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`)
            .subscribe(data => {
                this.pokemonList = data.results.map((p: any, i: number) => ({
                    id: gen.start + i,
                    name: p.name,
                }));
                this.loading = false;
            });
    }

    toggleDropdown() {
        this.dropdownOpen = !this.dropdownOpen;
        if (this.dropdownOpen) {
            // Foca o input de busca após abrir
            setTimeout(() => {
                const input = document.querySelector('[data-dropdown] input') as HTMLInputElement;
                input?.focus();
            }, 50);
        } else {
            this.filterText = '';
        }
    }

    closeDropdown() {
        this.dropdownOpen = false;
        this.filterText = '';
    }

    selectPokemon(p: PokemonEntry) {
        this.selectedPokemon = `#${p.id.toString().padStart(3, '0')} — ${p.name.charAt(0).toUpperCase() + p.name.slice(1)}`;
        this.dropdownOpen = false;
        this.filterText = '';
        this.loadModalPokemon(p.name);
    }

    loadModalPokemon(name: string) {
        this.pokemonService.getPokemon(name).subscribe(data => {
            this.modalPokemon = data;
        });
    }

    closeModal() {
        this.modalPokemon = null;
    }

    goToRandom() {
        if (!this.filteredList.length) return;
        const random = this.filteredList[Math.floor(Math.random() * this.filteredList.length)];
        this.selectPokemon(random);
    }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PokemonService } from '../core/services/pokemon.service';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-detail.html',
  styleUrls: ['./pokemon-detail.scss']
})
export class PokemonDetailComponent implements OnInit {
  pokemon: any = null;
  species: any = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private pokemonService: PokemonService
  ) { }

  ngOnInit() {
    const name = this.route.snapshot.paramMap.get('name');
    if (name) {
      this.loadPokemon(name);
    }
  }

  loadPokemon(name: string) {
    this.pokemonService.getPokemon(name).subscribe(poke => {
      this.pokemon = poke;

      // Carrega descrição da espécie
      this.pokemonService.getSpecies(name).subscribe(speciesData => {
        this.species = speciesData;
        this.loading = false;
      });
    });
  }

  getDescription(): string {
    if (!this.species?.flavor_text_entries) return 'Sem descrição disponível.';

    // Tenta pt-BR primeiro
    const ptEntry = this.species.flavor_text_entries.find((e: any) => e.language.name === 'pt-BR');
    if (ptEntry?.flavor_text) {
      return ptEntry.flavor_text.replace(/\n|\f/g, ' ');
    }

    // Depois inglês
    const enEntry = this.species.flavor_text_entries.find((e: any) => e.language.name === 'en');
    return enEntry?.flavor_text?.replace(/\n|\f/g, ' ') || 'Sem descrição disponível.';
  }
}
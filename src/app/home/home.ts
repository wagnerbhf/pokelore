import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PokemonService } from '../core/services/pokemon.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  searchTerm: string = '';
  pokemon: any = null;
  loading = false;
  error = '';

  constructor(
    private pokemonService: PokemonService,
    private router: Router
  ) { }

  searchPokemon() {
    if (!this.searchTerm.trim()) return;

    this.loading = true;
    this.error = '';

    this.pokemonService.getPokemon(this.searchTerm).subscribe({
      next: (data) => {
        this.pokemon = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Pokémon não encontrado!';
        this.loading = false;
      }
    });
  }

  goToDetail(name: string) {
    this.router.navigate(['/pokemon', name.toLowerCase()]);
  }
}
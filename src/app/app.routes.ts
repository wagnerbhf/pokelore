import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { PokemonDetailComponent } from './pokemon-detail/pokemon-detail';
import { SearchComponent } from './search/search';
import { PokedexComponent } from './pokedex/pokedex';
import { ItemsComponent } from './items/items';
import { MovesComponent } from './moves/moves';
import { GamesComponent } from './games/games';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'search', component: SearchComponent },
    { path: 'pokedex', component: PokedexComponent },
    { path: 'items', component: ItemsComponent },
    { path: 'moves', component: MovesComponent },
    { path: 'games', component: GamesComponent },
    { path: 'pokemon/:name', component: PokemonDetailComponent },
    { path: '**', redirectTo: '' }
];
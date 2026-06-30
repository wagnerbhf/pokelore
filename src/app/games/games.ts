import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Game {
    id: number;
    name: string;
    generation: string;
    region: string;
    versions: string[];
    pokemonCount: number;
    description: string;
}

@Component({
    selector: 'app-games',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './games.html',
    styleUrls: ['./games.scss'],
})
export class GamesComponent implements OnInit {
    games: Game[] = [];
    selectedGame: Game | null = null;
    loading = false;

    // Mapa de geração → cor
    private genColors: { [key: string]: string } = {
        'generation-i': '#EF4444',
        'generation-ii': '#FACC15',
        'generation-iii': '#34D399',
        'generation-iv': '#60A5FA',
        'generation-v': '#A78BFA',
        'generation-vi': '#F472B6',
        'generation-vii': '#FB923C',
        'generation-viii': '#38BDF8',
        'generation-ix': '#A3E635',
    };

    // Mapa de geração → região
    private genRegions: { [key: string]: string } = {
        'generation-i': 'Kanto',
        'generation-ii': 'Johto',
        'generation-iii': 'Hoenn',
        'generation-iv': 'Sinnoh',
        'generation-v': 'Unova',
        'generation-vi': 'Kalos',
        'generation-vii': 'Alola',
        'generation-viii': 'Galar',
        'generation-ix': 'Paldea',
    };

    // Mapa de geração → total de Pokémon
    private genPokemonCount: { [key: string]: number } = {
        'generation-i': 151,
        'generation-ii': 100,
        'generation-iii': 135,
        'generation-iv': 107,
        'generation-v': 156,
        'generation-vi': 72,
        'generation-vii': 88,
        'generation-viii': 96,
        'generation-ix': 120,
    };

    constructor(private http: HttpClient) { }

    ngOnInit() {
        this.loadGames();
    }

    asEl(target: EventTarget | null): HTMLElement {
        return target as HTMLElement;
    }

    generationColor(gen: string): string {
        return this.genColors[gen] || '#9CA3AF';
    }

    loadGames() {
        this.loading = true;
        this.http.get<any>('https://pokeapi.co/api/v2/version-group?limit=100').subscribe(data => {
            const groups = data.results;
            let loaded = 0;
            const tempGames: Game[] = new Array(groups.length);

            groups.forEach((group: any, index: number) => {
                this.http.get<any>(group.url).subscribe(detail => {
                    // Filtra apenas versões em inglês
                    const versions = detail.versions.map((v: any) => v.name.replace(/-/g, ' '));
                    const gen = detail.generation?.name || '';

                    // Busca descrição em inglês da geração
                    const description = this.getGameDescription(detail.name);

                    tempGames[index] = {
                        id: detail.id,
                        name: detail.name.replace(/-/g, ' '),
                        generation: gen,
                        region: this.genRegions[gen] || detail.regions?.[0]?.name || 'Unknown',
                        versions,
                        pokemonCount: this.genPokemonCount[gen] || 0,
                        description,
                    };

                    loaded++;
                    if (loaded === groups.length) {
                        // Ordena por ID
                        this.games = tempGames
                            .filter(g => g.generation)
                            .sort((a, b) => a.id - b.id);
                        this.loading = false;
                    }
                });
            });
        });
    }

    private getGameDescription(name: string): string {
        const descriptions: { [key: string]: string } = {
            'red-blue': 'The original Pokémon games that started it all. Players explore the Kanto region, collect 151 Pokémon and challenge the Elite Four.',
            'yellow': 'A special edition following the anime, where Pikachu follows you and Jessie & James appear as rivals.',
            'gold-silver': 'Introduced the Johto region with 100 new Pokémon, day/night cycles, and the ability to revisit Kanto.',
            'crystal': 'Enhanced version of Gold & Silver featuring animated battle sprites and the Battle Tower.',
            'ruby-sapphire': 'Set in the tropical Hoenn region. Introduced Pokémon Contests, double battles and abilities.',
            'emerald': 'Third version combining Ruby & Sapphire storylines, featuring the Battle Frontier.',
            'firered-leafgreen': 'Enhanced remakes of the original Red & Blue games with updated graphics and wireless trading.',
            'diamond-pearl': 'Introduced the Sinnoh region, the Underground, Pokémon Super Contests and the Global Trade System.',
            'platinum': 'Enhanced Diamond & Pearl with a distorted world storyline and the Battle Frontier.',
            'heartgold-soulsilver': 'Remakes of Gold & Silver with a Pokémon following mechanic and the Pokéwalker device.',
            'black-white': 'Set in the modern Unova region, featuring fully animated sprites and a deeper story.',
            'black-2-white-2': 'Direct sequels set two years after Black & White with new areas and the Pokémon World Tournament.',
            'x-y': 'Introduced the Kalos region and the first fully 3D mainline games with Mega Evolution.',
            'omega-ruby-alpha-sapphire': 'Remakes of Ruby & Sapphire with Mega Evolution, Primal Reversion and Soaring.',
            'sun-moon': 'Set in the tropical Alola region, replacing Gyms with Island Trials and introducing Z-Moves.',
            'ultra-sun-ultra-moon': 'Enhanced Sun & Moon with an expanded story, new Ultra Beasts and the Rainbow Rocket chapter.',
            'sword-shield': 'Set in the Galar region inspired by Britain, featuring Wild Areas, Dynamax and Gigantamax.',
            'the-isle-of-armor': 'DLC expansion adding the Isle of Armor with new Pokémon and a dojo storyline.',
            'the-crown-tundra': 'DLC expansion set in a snowy tundra with legendary Pokémon raids and the Dynamax Adventures.',
            'scarlet-violet': 'Open-world adventure in the Paldea region with three storylines and Terastallization.',
            'the-teal-mask': 'DLC set in Kitakami, a land of folklore and ancient Pokémon traditions.',
            'the-indigo-disk': 'DLC set at Blueberry Academy, featuring all starters and the ultimate battle against Kieran.',
        };
        return descriptions[name] || 'A mainline Pokémon game in the series.';
    }

    openGame(game: Game) {
        this.selectedGame = game;
    }

    closeGame() {
        this.selectedGame = null;
    }
}
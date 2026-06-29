import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface MoveType {
    name: string;
    color: string;
}

interface DamageClass {
    id: string;
    label: string;
    emoji: string;
    color: string;
}

interface MoveEntry {
    name: string;
    type: string;
    damageClass: string;
    power: number | null;
    accuracy: number | null;
    pp: number | null;
    effect: string;
}

@Component({
    selector: 'app-moves',
    standalone: true,
    imports: [CommonModule, TitleCasePipe],
    templateUrl: './moves.html',
    styleUrls: ['./moves.scss'],
})
export class MovesComponent implements OnInit {
    moves: MoveEntry[] = [];
    selectedMove: MoveEntry | null = null;
    selectedType: MoveType | null = null;
    selectedClass: DamageClass | null = null;
    loading = false;
    currentPage = 0;
    pageSize = 20;
    totalPages = 1;
    totalMoves = 0;

    // Guarda as URLs filtradas pelo tipo selecionado
    private filteredUrls: { name: string; url: string }[] = [];
    // Cache de moves já buscados: url -> MoveEntry
    private cache: { [url: string]: MoveEntry } = {};

    typeColors: { [key: string]: string } = {
        normal: '#A8A878', fire: '#FF4500', water: '#1E90FF', grass: '#228B22',
        electric: '#FFD700', psychic: '#FF69B4', ice: '#00CED1', dragon: '#8A2BE2',
        dark: '#6B5A5A', fairy: '#FFB6C1', fighting: '#C03028', poison: '#A040A0',
        ground: '#E0C068', flying: '#A890F0', bug: '#A8B820', rock: '#B8A038',
        ghost: '#705898', steel: '#B8B8D0',
    };

    types: MoveType[] = [
        { name: 'all', color: '#9CA3AF' },
        ...Object.entries(this.typeColors).map(([name, color]) => ({ name, color }))
    ];

    damageClasses: DamageClass[] = [
        { id: 'all', label: 'All', emoji: '📋', color: '#9CA3AF' },
        { id: 'physical', label: 'Physical', emoji: '👊', color: '#EF4444' },
        { id: 'special', label: 'Special', emoji: '✨', color: '#60A5FA' },
        { id: 'status', label: 'Status', emoji: '🔮', color: '#A78BFA' },
    ];

    constructor(private http: HttpClient) { }

    ngOnInit() {
        this.selectedType = this.types[0];
        this.selectedClass = this.damageClasses[0];
        this.loadAllMoves();
    }

    asEl(target: EventTarget | null): HTMLElement {
        return target as HTMLElement;
    }

    // Carrega lista de todos os moves (sem filtro de tipo)
    loadAllMoves() {
        this.loading = true;
        this.http.get<any>('https://pokeapi.co/api/v2/move?limit=2000&offset=0')
            .subscribe(data => {
                this.filteredUrls = data.results;
                this.updatePagination();
                this.loadPage(0);
            });
    }

    // Seleciona tipo e filtra via endpoint de tipo
    selectType(type: MoveType) {
        this.selectedType = type;
        this.currentPage = 0;

        if (type.name === 'all') {
            this.loadAllMoves();
            return;
        }

        this.loading = true;
        this.moves = [];

        // Busca o endpoint do tipo — ele retorna todos os moves daquele tipo
        this.http.get<any>(`https://pokeapi.co/api/v2/type/${type.name}`)
            .subscribe(data => {
                this.filteredUrls = data.moves.map((m: any) => m);
                this.updatePagination();
                this.loadPage(0);
            });
    }

    selectClass(cat: DamageClass) {
        this.selectedClass = cat;
        // Re-renderiza a página atual aplicando o filtro de classe visualmente
        // (o filtro de classe é aplicado na exibição, não na lista)
    }

    updatePagination() {
        this.totalMoves = this.filteredUrls.length;
        this.totalPages = Math.ceil(this.totalMoves / this.pageSize);
    }

    loadPage(page: number) {
        this.loading = true;
        this.currentPage = page;
        const start = page * this.pageSize;
        const slice = this.filteredUrls.slice(start, start + this.pageSize);

        if (slice.length === 0) {
            this.moves = [];
            this.loading = false;
            return;
        }

        let loaded = 0;
        const tempMoves: MoveEntry[] = new Array(slice.length);

        slice.forEach((move: any, index: number) => {
            const url = move.url;

            // Usa cache se já buscou esse move antes
            if (this.cache[url]) {
                tempMoves[index] = this.cache[url];
                loaded++;
                if (loaded === slice.length) {
                    this.moves = tempMoves;
                    this.loading = false;
                }
                return;
            }

            this.http.get<any>(url).subscribe(data => {
                const effect = data.effect_entries?.find((e: any) => e.language.name === 'en')?.short_effect || '';
                const entry: MoveEntry = {
                    name: data.name.replace(/-/g, ' '),
                    type: data.type?.name || '',
                    damageClass: data.damage_class?.name || '',
                    power: data.power,
                    accuracy: data.accuracy,
                    pp: data.pp,
                    effect,
                };
                this.cache[url] = entry;
                tempMoves[index] = entry;
                loaded++;
                if (loaded === slice.length) {
                    this.moves = tempMoves;
                    this.loading = false;
                }
            });
        });
    }

    // Moves filtrados pela classe selecionada (aplicado na exibição)
    get visibleMoves(): MoveEntry[] {
        if (!this.selectedClass || this.selectedClass.id === 'all') return this.moves;
        return this.moves.filter(m => m.damageClass === this.selectedClass!.id);
    }

    getTypeColor(type: string): string {
        return this.typeColors[type] || '#9CA3AF';
    }

    getClassColor(cls: string): string {
        const map: { [key: string]: string } = {
            physical: '#EF4444',
            special: '#60A5FA',
            status: '#A78BFA',
        };
        return map[cls] || '#9CA3AF';
    }

    openMove(move: MoveEntry) {
        this.selectedMove = move;
    }

    closeMove() {
        this.selectedMove = null;
    }

    prevPage() {
        if (this.currentPage > 0) this.loadPage(this.currentPage - 1);
    }

    nextPage() {
        if (this.currentPage < this.totalPages - 1) this.loadPage(this.currentPage + 1);
    }

    onTypeLeave(event: MouseEvent, type: MoveType) {
        const el = event.target as HTMLElement;
        if (this.selectedType?.name === type.name) return;
        el.style.color = '#9CA3AF';
        el.style.borderColor = 'rgba(255,255,255,0.08)';
    }

    onClassLeave(event: MouseEvent, cat: DamageClass) {
        const el = event.target as HTMLElement;
        if (this.selectedClass?.id === cat.id) return;
        el.style.color = '#9CA3AF';
        el.style.borderColor = 'rgba(255,255,255,0.08)';
    }
}
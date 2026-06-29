import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe, DecimalPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Category {
    id: string;
    label: string;
    emoji: string;
    pocket: string;
}

interface ItemEntry {
    name: string;
    sprite: string | null;
    category: string;
    cost: number;
    effect: string;
}

@Component({
    selector: 'app-items',
    standalone: true,
    imports: [CommonModule, TitleCasePipe, DecimalPipe],
    templateUrl: './items.html',
    styleUrls: ['./items.scss'],
})
export class ItemsComponent implements OnInit {
    items: ItemEntry[] = [];
    selectedItem: ItemEntry | null = null;
    selectedCategory: Category | null = null;
    loading = false;
    currentPage = 0;
    pageSize = 24;
    totalPages = 1;
    private allItems: { name: string; url: string }[] = [];

    categories: Category[] = [
        { id: 'all', label: 'All', emoji: '🎒', pocket: '' },
        { id: 'pokeballs', label: 'Poké Balls', emoji: '⭕', pocket: 'pokeballs' },
        { id: 'medicine', label: 'Medicine', emoji: '💊', pocket: 'medicine' },
        { id: 'berries', label: 'Berries', emoji: '🍓', pocket: 'berries' },
        { id: 'machines', label: 'TMs & HMs', emoji: '💿', pocket: 'machines' },
        { id: 'battle', label: 'Battle', emoji: '⚔️', pocket: 'battle' },
    ];

    constructor(private http: HttpClient) { }

    ngOnInit() {
        this.selectedCategory = this.categories[0];
        this.loadAllItems();
    }

    asEl(target: EventTarget | null): HTMLElement {
        return target as HTMLElement;
    }

    loadAllItems() {
        this.loading = true;
        // Carrega lista completa de itens (limit alto para pegar todos)
        this.http.get<any>('https://pokeapi.co/api/v2/item?limit=2000&offset=0')
            .subscribe(data => {
                this.allItems = data.results;
                this.totalPages = Math.ceil(this.allItems.length / this.pageSize);
                this.loadPage(0);
            });
    }

    loadPage(page: number) {
        this.loading = true;
        this.currentPage = page;
        const start = page * this.pageSize;
        const slice = this.allItems.slice(start, start + this.pageSize);

        let loaded = 0;
        const tempItems: ItemEntry[] = new Array(slice.length);

        slice.forEach((item, index) => {
            this.http.get<any>(item.url).subscribe(data => {
                const effect = data.effect_entries?.find((e: any) => e.language.name === 'en')?.short_effect || '';
                tempItems[index] = {
                    name: data.name.replace(/-/g, ' '),
                    sprite: data.sprites?.default || null,
                    category: data.category?.name?.replace(/-/g, ' ') || '',
                    cost: data.cost || 0,
                    effect,
                };
                loaded++;
                if (loaded === slice.length) {
                    this.items = tempItems;
                    this.loading = false;
                }
            });
        });
    }

    selectCategory(cat: Category) {
        this.selectedCategory = cat;

        if (cat.id === 'all') {
            this.http.get<any>('https://pokeapi.co/api/v2/item?limit=2000&offset=0')
                .subscribe(data => {
                    this.allItems = data.results;
                    this.totalPages = Math.ceil(this.allItems.length / this.pageSize);
                    this.loadPage(0);
                });
        } else {
            this.loading = true;
            this.http.get<any>(`https://pokeapi.co/api/v2/item-pocket/${cat.pocket}`)
                .subscribe(pocket => {
                    // Busca todas as categorias do pocket
                    const catRequests = pocket.categories.map((c: any) => c.url);
                    let allPocketItems: { name: string; url: string }[] = [];
                    let done = 0;

                    catRequests.forEach((url: string) => {
                        this.http.get<any>(url).subscribe(catData => {
                            allPocketItems = [...allPocketItems, ...catData.items];
                            done++;
                            if (done === catRequests.length) {
                                this.allItems = allPocketItems;
                                this.totalPages = Math.ceil(this.allItems.length / this.pageSize);
                                this.loadPage(0);
                            }
                        });
                    });
                });
        }
    }

    openItem(item: ItemEntry) {
        this.selectedItem = item;
    }

    closeItem() {
        this.selectedItem = null;
    }

    prevPage() {
        if (this.currentPage > 0) this.loadPage(this.currentPage - 1);
    }

    nextPage() {
        if (this.currentPage < this.totalPages - 1) this.loadPage(this.currentPage + 1);
    }

    onCategoryLeave(event: MouseEvent) {
        const el = event.target as HTMLElement;
        if (this.selectedCategory && el.textContent?.trim().includes(this.selectedCategory.label)) return;
        el.style.color = '#9CA3AF';
        el.style.borderColor = 'rgba(255,255,255,0.1)';
    }
}
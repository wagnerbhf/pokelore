import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { EvolutionService, EvoNode } from '../core/services/evolution.service';

@Component({
    selector: 'app-evolution-chain',
    standalone: true,
    imports: [CommonModule, TitleCasePipe],
    templateUrl: './evolution-chain.html',
})
export class EvolutionChainComponent implements OnChanges {
    @Input() pokemonName = '';
    @Input() currentName = '';
    @Input() typeColor = '#FACC15';
    @Output() selectPokemon = new EventEmitter<string>();

    chain: EvoNode | null = null;

    constructor(private evoService: EvolutionService) { }

    ngOnChanges() {
        if (this.pokemonName) {
            this.chain = null;
            this.evoService.getChain(this.pokemonName).subscribe({
                next: chain => this.chain = chain,
                error: () => this.chain = null,
            });
        }
    }

    asEl(target: EventTarget | null): HTMLElement {
        return target as HTMLElement;
    }

    onSelect(name: string) {
        if (name !== this.currentName) {
            this.selectPokemon.emit(name);
        }
    }
}
export interface Pokemon {
    id: number;
    name: string;
    poke_id: string;
    types: string[];
    mainType: string;
    color: string;
    height: number;
    weight: number;
    stats: any;
    abilities: string;
    hiddenAbility: string;
    sprite: string;
    spriteShiny: string;
    description: string;
    isLegendary: boolean;
    isMythical: boolean;
}

export interface TypeColor {
    [key: string]: string;
}
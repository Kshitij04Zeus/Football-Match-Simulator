import type { IPlayer } from './IPlayer.js';
export interface ITeam {
    name: string;
    players: IPlayer[];
    addPlayer(player: IPlayer): boolean;
    getPlayers(): IPlayer[];
}
//# sourceMappingURL=ITeam.d.ts.map
import type { ITeam } from "../interfaces/ITeam.js";
import type { Player } from "./Player.js";
export declare class Team implements ITeam {
    name: string;
    players: Player[];
    constructor(name: string);
    addPlayer(player: Player): boolean;
    getPlayers(): Player[];
}
//# sourceMappingURL=Team.d.ts.map
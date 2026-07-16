import type { IPlayer } from "../interfaces/IPlayer.js";
export declare abstract class Player implements IPlayer {
    name: string;
    constructor(name: string);
    run(teamName: string): void;
    pass(teamName: string): void;
    celebrate(): void;
    abstract performAction(teamName: string): void;
}
//# sourceMappingURL=Player.d.ts.map
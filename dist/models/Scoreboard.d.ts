import type { IScoreboard } from '../interfaces/IScoreboard.js';
import { Team } from './Team.js';
export declare class Scoreboard implements IScoreboard {
    private team1;
    private team2;
    private score;
    constructor(team1: Team, team2: Team);
    goal(team: Team): void;
    displayScore(): void;
    getWinner(): string;
}
//# sourceMappingURL=Scoreboard.d.ts.map
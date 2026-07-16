import { Team } from './Team.js';
import type { ICommentary } from '../interfaces/ICommentary.js';
import type { IMatch } from '../interfaces/IMatch.js';
import type { ITeam } from '../interfaces/ITeam.js';
import type { IScoreboard } from '../interfaces/IScoreboard.js';
export declare class Match implements IMatch {
    private team1;
    private team2;
    private scoreboard;
    private commentary;
    constructor(team1: ITeam, team2: ITeam, scoreboard: IScoreboard, commentary: ICommentary);
    play(): void;
    scoreGoal(team: Team): void;
    endMatch(): void;
}
//# sourceMappingURL=Match.d.ts.map
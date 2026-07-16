import type { ITeam } from './ITeam.js';
export interface IScoreboard {
    goal(team: ITeam): void;
    displayScore(): void;
    getWinner(): string;
}
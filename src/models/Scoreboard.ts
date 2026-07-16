import type { IScoreboard } from '../interfaces/IScoreboard.js';
import type { ITeam } from '../interfaces/ITeam.js';
import { Team } from './Team.js';
export class Scoreboard implements IScoreboard
{
    private team1: ITeam;
    private team2: ITeam;
    private score: Record<string,number>;

    constructor(team1:Team,team2:Team)
    {
        this.score={};
        this.team1=team1;
        this.team2=team2;
        this.score[team1.name]=0;
        this.score[team2.name]=0;
    }
    goal(team:Team):void 
    {
        this.score[team.name]!++;
    }
    displayScore():void
    {
        console.log("Score:\n");
        console.log("Team 1 - Team 2:\n");
        console.log(`${this.score[this.team1.name]}   -   ${this.score[this.team2.name]}`);
    }
    getWinner():string
    {
        if(this.score[this.team1.name]!>this.score[this.team2.name]!) return this.team1.name;
        if(this.score[this.team1.name]!<this.score[this.team2.name]!) return this.team2.name;
        return "Draw";
    }
}
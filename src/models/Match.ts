import {Scoreboard}  from './Scoreboard.js';
import { Team } from './Team.js';
import type { ICommentary } from '../interfaces/ICommentary.js';
import type { IMatch } from '../interfaces/IMatch.js';
import type { ITeam } from '../interfaces/ITeam.js';
import type { IScoreboard } from '../interfaces/IScoreboard.js';

export class Match implements IMatch
{
    private team1: ITeam;
    private team2: ITeam;
    private scoreboard: IScoreboard;
    private commentary: ICommentary;

    constructor(team1:ITeam,team2:ITeam,scoreboard:IScoreboard,commentary:ICommentary)
    {
        this.team1=team1;
        this.team2=team2;
        this.scoreboard=scoreboard;
        this.commentary=commentary;
    }

    play():void
    {
        this.commentary.addComment(`${this.team1.name} VS ${this.team2.name} has started.`);
        this.team1.getPlayers().forEach(player => {
            player.run(this.team1.name);
            player.pass(this.team1.name);
            player.performAction(this.team1.name);
        });

        this.team2.getPlayers().forEach(player => {
            player.run(this.team2.name);
            player.pass(this.team2.name);
            player.performAction(this.team2.name);
        });

        const teams = [this.team1, this.team2];
        const randomGoals=Math.floor(Math.random()*10);
        for (let i = 0; i < randomGoals; i++) {
            const randomTeam = teams[Math.floor(Math.random() * teams.length)]!;
            this.scoreGoal(randomTeam);
        }
        this.endMatch();
    }

    scoreGoal(team:Team):void
    {
        this.scoreboard.goal(team);
        this.commentary.announceGoal(team.name); 
    }

    endMatch():void
    {
        this.scoreboard.displayScore();
        var winner=this.scoreboard.getWinner()
        console.log(`The winner of this match: ${winner}`);

        if(winner=="Draw") return;
        var team=(winner==this.team1.name)?this.team1:this.team2;
        team.getPlayers().forEach(player => {
                player.celebrate();
        });
    }
}
import { Team } from './Team.js';
export class Scoreboard {
    team1;
    team2;
    score;
    constructor(team1, team2) {
        this.score = {};
        this.team1 = team1;
        this.team2 = team2;
        this.score[team1.name] = 0;
        this.score[team2.name] = 0;
    }
    goal(team) {
        this.score[team.name]++;
    }
    displayScore() {
        console.log("Score:\n");
        console.log("Team 1 - Team 2:\n");
        console.log(`${this.score[this.team1.name]}   -   ${this.score[this.team2.name]}`);
    }
    getWinner() {
        if (this.score[this.team1.name] > this.score[this.team2.name])
            return this.team1.name;
        if (this.score[this.team1.name] < this.score[this.team2.name])
            return this.team2.name;
        return "Draw";
    }
}
//# sourceMappingURL=Scoreboard.js.map
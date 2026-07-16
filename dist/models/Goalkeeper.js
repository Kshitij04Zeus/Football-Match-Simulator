import { Player } from './Player.js';
export class Goalkeeper extends Player {
    constructor(name) {
        super(name);
    }
    performAction(teamName) {
        console.log(`[${teamName}] ${this.name} saves the goal`);
    }
}
//# sourceMappingURL=Goalkeeper.js.map
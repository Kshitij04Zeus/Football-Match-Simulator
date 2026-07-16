import { Player } from './Player.js';
export class Midfielder extends Player {
    constructor(name) {
        super(name);
    }
    performAction(teamName) {
        console.log(`[${teamName}] ${this.name} makes a long pass`);
    }
}
//# sourceMappingURL=Midfielder.js.map
import { Player } from './Player.js';
export class Defender extends Player {
    constructor(name) {
        super(name);
    }
    performAction(teamName) {
        console.log(`[${teamName}] ${this.name} performs a strong tackle`);
    }
}
//# sourceMappingURL=Defender.js.map
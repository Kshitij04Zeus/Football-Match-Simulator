import { Player } from './Player.js';
export class Striker extends Player {
    shotType;
    constructor(name, shotType) {
        super(name);
        this.shotType = shotType;
    }
    performAction(teamName) {
        this.shotType.executeShot(this.name, teamName);
    }
}
//# sourceMappingURL=Striker.js.map
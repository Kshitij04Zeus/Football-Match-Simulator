import type { IShotType } from '../interfaces/IShotType.js';
import { Player } from './Player.js';
export declare class Striker extends Player {
    private shotType;
    constructor(name: string, shotType: IShotType);
    performAction(teamName: string): void;
}
//# sourceMappingURL=Striker.d.ts.map
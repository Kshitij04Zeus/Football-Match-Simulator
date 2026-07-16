export class Player {
    name;
    constructor(name) {
        this.name = name;
    }
    run(teamName) {
        console.log(`[${teamName}] ${this.name} is running`);
    }
    pass(teamName) {
        console.log(`[${teamName}] ${this.name} passes the ball`);
    }
    celebrate() {
        console.log(`${this.name} celebrates!!!`);
    }
}
//# sourceMappingURL=Player.js.map
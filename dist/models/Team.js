export class Team {
    name;
    players;
    constructor(name) {
        this.name = name;
        this.players = [];
    }
    addPlayer(player) {
        if (this.players.length >= 11) {
            console.log("Team can have only 11 players");
            return false;
        }
        this.players.push(player);
        return true;
    }
    getPlayers() {
        return this.players;
    }
}
//# sourceMappingURL=Team.js.map
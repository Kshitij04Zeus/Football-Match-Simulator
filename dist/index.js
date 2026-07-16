import { Team } from './models/Team.js';
import { Striker } from './models/Striker.js';
import { Midfielder } from './models/Midfielder.js';
import { Defender } from './models/Defender.js';
import { Goalkeeper } from './models/Goalkeeper.js';
import { Match } from './models/Match.js';
import { Scoreboard } from './models/Scoreboard.js';
import { EnglishCommentary } from './models/EnglishCommentary.js';
import { HindiCommentary } from './models/HindiCommentary.js';
import { BicycleKick } from './models/BicycleKick.js';
import { PowerShot } from './models/PowerShot.js';
//TEAM 1
const barcelona = new Team("Barcelona");
barcelona.addPlayer(new Striker("Lionel Messi", new BicycleKick()));
barcelona.addPlayer(new Midfielder("Joshua Menezes"));
barcelona.addPlayer(new Defender("Piyush Pawar"));
barcelona.addPlayer(new Goalkeeper("Kshitij Poojary"));
//TEAM 2
const realmadrid = new Team("Real Madrid");
realmadrid.addPlayer(new Striker("Cristiano Ronaldo", new PowerShot()));
realmadrid.addPlayer(new Midfielder("Onkar Kale"));
realmadrid.addPlayer(new Defender("Michael Hosamani"));
realmadrid.addPlayer(new Goalkeeper("Suraj Prajapati"));
const scoreboard = new Scoreboard(barcelona, realmadrid);
const commentary = new EnglishCommentary();
const match = new Match(barcelona, realmadrid, scoreboard, commentary);
match.play();
//# sourceMappingURL=index.js.map
# Football Match Simulator

A highly extensible, object-oriented Football Match Simulator built with TypeScript. The engine simulates realistic football matches, unique player abilities, scoreboard, and live commentary.

The project strictly follows **SOLID design principles** and **OOPS Principles**.


## Key Features
- Shared Actions: All players can do basic football actions like running, passing the ball, and celebrating after a win.
- Role-Specific Actions: Each player role has a unique skill. Strikers shoot, Midfielders make long passes, Defenders tackle, and Goalkeepers save goals.
- Extensible Shot System: A striker can use different shot types such as PowerShot, BicycleKick and Curve Ball 
- Multilingual Commentary: The match prints live updates to the screen, supporting multiple languages like English and Hindi.
- Live Match Simulation: The simulator automatically starts the game, loops through the players to perform actions, and runs a n-goal simulation loop (where n is determined randomly).
- Automatic Scoreboard: The system tracks goals for both teams, displays the final score line, and automatically figures out the winner or a draw.

## Installation & Setup

### Prerequisites
Ensure you have [Node.js](https://nodejs.org) (v18+) installed on your machine.

1. Clone or drop your code files into a localized development directory.
2. Initialize and download dependencies by executing:
   ```bash
   npm install
   ```

### Running the Simulator
To run the simulator:
1. Compile the Typescript source code
   ```bash
   npm run build
   ```
2. Execute the compiled Javascript production environment:
   ```bash
   npm run dev
   ```

## Sample Output Demo

During runtime, the output engine will print the live simulation directly into your console:

```text
Commentator says: Barcelona VS Real Madrid has started.
[Barcelona] Lionel Messi is running
[Barcelona] Lionel Messi passes the ball
[Barcelona] Lionel Messi executes a Bicycle Kick!!!
[Barcelona] Joshua Menezes is running
[Barcelona] Joshua Menezes passes the ball
[Barcelona] Joshua Menezes makes a long pass
[Barcelona] Piyush Pawar is running
[Barcelona] Piyush Pawar passes the ball
[Barcelona] Piyush Pawar performs a strong tackle
[Barcelona] Kshitij Poojary is running
[Barcelona] Kshitij Poojary passes the ball
[Barcelona] Kshitij Poojary saves the goal
[Real Madrid] Cristiano Ronaldo is running
[Real Madrid] Cristiano Ronaldo passes the ball
[Real Madrid] Cristiano Ronaldo unleashes a Power Shot!!!
[Real Madrid] Onkar Kale is running
[Real Madrid] Onkar Kale passes the ball
[Real Madrid] Onkar Kale makes a long pass
[Real Madrid] Michael Hosamani is running
[Real Madrid] Michael Hosamani passes the ball
[Real Madrid] Michael Hosamani performs a strong tackle
[Real Madrid] Suraj Prajapati is running
[Real Madrid] Suraj Prajapati passes the ball
[Real Madrid] Suraj Prajapati saves the goal
Commentator says: Real Madrid has scored a goal!!
Commentator says: Barcelona has scored a goal!!
Commentator says: Real Madrid has scored a goal!!
Commentator says: Barcelona has scored a goal!!
Commentator says: Barcelona has scored a goal!!
Commentator says: Barcelona has scored a goal!!
Score:

Team 1 - Team 2:

4   -   2
The winner of this match: Barcelona
Lionel Messi celebrates!!!
Joshua Menezes celebrates!!!
Piyush Pawar celebrates!!!
Kshitij Poojary celebrates!!!
```


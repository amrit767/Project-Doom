Project Doom
A Marvel-inspired browser game built with HTML, CSS, and vanilla JavaScript. You play as Iron Man, take on Doctor Doom in Tic-Tac-Toe, win six matches in a row to unlock the Infinity Stones, and finish things off with a Gauntlet Snap.
About
I built Project Doom as a fun way to practice front-end development while making something movie-inspired. Instead of a regular Tic-Tac-Toe game, every win pushes your streak closer to unlocking the six Infinity Stones. Once you hit six straight wins, the final Gauntlet page unlocks where you can trigger the snap sequence, watch a short ending animation, and get redirected.
What's Inside
• Iron Man vs. Doctor Doom Tic-Tac-Toe: A 3×3 board using custom character images instead of plain X and O. Doctor Doom plays automatically after your turn, with win, loss, and draw detection built in.
• 6-Win Streak & Progress Bar: You need six consecutive wins to finish the challenge. A loss resets your streak back to zero, while a draw keeps it where it is. Progress is saved in localStorage, so refreshing the page won't wipe your streak.
• Infinity Stones: Winning all six matches lights up the Power, Space, Reality, Soul, Time, and Mind stones.
• Locked Finale: The Follow Up and Claim the Six Stones buttons stay disabled or hidden until you actually beat the challenge.
• The Final Snap (gauntlate.html): Clicking either button takes you to the Gauntlet screen. Hitting Snap triggers a white flash, fades in the final scene image, types out the ending message line by line, pauses for three seconds, plays a CSS glitch effect, and redirects you.
• Responsive Layout: Built with Flexbox and media queries so it fits nicely on both desktop and mobile screens.
Built With
HTML5, CSS3 (Flexbox, keyframe animations, media queries), and vanilla JavaScript (ES6+, DOM manipulation, localStorage, setTimeout, Promises, and async/await). No frameworks or game engines 

How to Run It
1. Download or clone this repository.
2. Open the folder in VS Code.
3. Make sure you have the Live Server extension installed.






i have also use ai in 93 to 117 of tic tac toe js and line 97 and i gauntlate js only for debugging

only this

last part of read me not decor as i have 2 min to make it so sorry fo it
4. Open html/tictactoe.html with Live Server.
5. Win six games in a row and hit Snap!
Just double-check that your image filenames and paths match what's in the images folder if anything fails to load.

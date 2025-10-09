const firstplayer = prompt("First player's name", "First player");
const secondplayer = prompt("Second player's name", "Second player");
console.log("firstplayer:", firstplayer)
console.log("secondplayer:", secondplayer)

let status = 0;
let times = 1;
let firstPlayercount = 0;
let secondPlayercount = 0;

const randomDice = () => Math.floor(Math.random() * 6)+1; //help came from chat in regards of changing the math.random

const output = document.getElementById("output");

const welcome = `\nWelcome to the dice rolling championship!\n`;
output.textContent += welcome;
output.textContent += `\n${firstplayer}`;
output.textContent += `\n${secondplayer}`;

const firstPlayerStart = () => {
    output.textContent += `\n\n${firstplayer}, press Enter to roll the dice`;
    status = 1;
};

const secondPlayerStart = () => {
    output.textContent += `\n\n${secondplayer}, press Enter to roll the dice`;
    status = 2;
};

const startDice = (loops) => {
    firstPlayerStart();

    document.addEventListener("keydown", () => {
        if (status === 1) {
            let num = randomDice();
            firstPlayercount += num;
            output.textContent = `${welcome}\nRound nr. ${times}\n\n${firstplayer} rolled ${num}`;
            output.textContent += `\nYour total is ${firstPlayercount}`;

            if (times < loops) {
                times++;
                secondPlayerStart();
            } else {
                status = 0;
                output.textContent += `\n\n${firstplayer} got ${firstPlayercount}`;
                output.textContent += `\n${secondplayer} got ${secondPlayercount}`;
            }
        } else if (status === 2) {
            let num = randomDice();
            secondPlayercount += num;
            output.textContent = `${welcome}\nRound nr. ${times}\n\n${secondplayer} rolled ${num}`;
            output.textContent += `\nYour total is ${secondPlayercount}`;

            if (times < loops) {
                times++;
                firstPlayerStart();
            } else {
               // Game over annoucement
                status = 0;
                output.textContent += `\n\n🥳 Game over! \n Final Scores:\n`;
                output.textContent += `\n\n${firstplayer} got ${firstPlayercount}`;
                output.textContent += `\n${secondplayer} got ${secondPlayercount}`;

                //Winner announcement🎉🎉
                if (firstPlayercount > secondPlayercount){
                    output.textContent += `\n🏆 ${firstplayer} Wins the championship`
                } else if (secondPlayercount > firstPlayercount){
                    output.textContent += `\n🏆${secondplayer} Wins the championship`
                } else {
                    output.textContent += `\n 🤝 it's a tie well played!`;
                }
            }
        }
    });
};

startDice(10);

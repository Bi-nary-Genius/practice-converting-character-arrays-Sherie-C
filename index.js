/* Task 1: Decode the Following Reversed Messages
Use .split(''), reverse.(‘’) and .join('') to convert messages between strings and
arrays dynamically. Then log the messages.
*/

let messageOne = (`!yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks
gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC`);

let decodedMessage = messageOne.split('').reverse().join('');
console.log(decodedMessage);

let messageTwo = (`!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef 
    lliw gnitirw edoc tuB`);
let decodedMessageTwo = messageTwo.split('').reverse().join('');
console.log(decodedMessageTwo);

let messageThree = (`elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI
.lanoisseforp a ekil leef ot evah t'nod uoY`);
let decodedMessageThree = messageThree.split('').reverse().join('');
console.log(decodedMessageThree);

let messageFour = (`.rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom 
    tcefrep eht rof tiaw t'noD .yadot trats tsuJ`);
    let decodedMessageFour = messageFour.split('').reverse().join('');
    console.log(decodedMessageFour);

// Task 2

let shortMessage = (`Depart from evil, and do good; seek peace, and pursue it`);
let shortMessageOne = (`Blessed are the peacemakers, for they will be called children of God`);
let inspirationMessage = shortMessage.split('').reverse().join('');
let inspirationMessageOne = shortMessageOne.split('').reverse().join('');
console.log(inspirationMessage);
console.log(inspirationMessageOne);
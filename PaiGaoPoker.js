const JokerArray = ["R", "R"];
let Deck = [];

//let BlankCard = {
//  Value: null,
//  Suit: null,
//};

export function GiveCardsSuits() {
  let CardTemplate = [];
  const SuitArray = ["H", "S", "D", "C"];

  for (let i = 0; i < SuitArray.length; i++) {
    let CardOutline = {
      Suit: null,
      Number: null,
    };

    CardOutline.Suit = SuitArray[i];
    CardTemplate.push(CardOutline);
  }

console.log(CardTemplate)
  const ValueArray = [
    "A",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
  ];
  // console.log(`This is CardTemplate ${JSON.stringify(CardTemplate)}`)
//[{"Suit":"H","Number":null},{"Suit":"S","Number":null},{"Suit":"D","Number":null},{"Suit":"C","Number":null}]
  for (let j = 1; j <= ValueArray.length; j++) {
  CardTemplate.forEach(Card => {
Card.Number = j;      
 Deck.push({...Card, j})
  //CardTemplate = ""
})


  // CardTemplate[j].Number = j
  // Deck.push(CardTemplate[j])


 
  // ??????  CardTemplate = ""
//  console.log(`This is the Card ${JSON.stringify(Card)} and its number ${j}`)
  // console.log(`This is CardTemplate ${JSON.stringify(CardTemplate)}`)
//   console.log(`This is CardTemplate's first node ${JSON.stringify(CardTemplate[j])}`)
//   console.log(`This is CardTemplate first node's number value ${JSON.stringify(CardTemplate[j].Number)}`)
//   console.log(`This is CardTemplate after being updated${JSON.stringify(CardTemplate)}`)
//   console.log(`This is CardTemplate's first node after being updateed ${JSON.stringify(CardTemplate[j])}`)
//   console.log(`This is CardTemplate first node's number value after being updated ${JSON.stringify(CardTemplate[j].Number)}`)
   //console.log(`This is deck mid loop ${JSON.stringify(Deck)}`)
//   console.log(`This is the POST update Card ${JSON.stringify(Card)} and its number ${j}`)  
// }); 
//console.log(`This is deck mid loop ${JSON.stringify(Deck)}`)
 // },



//)
//console.log(`This is deck when still in the middle of the loop ${JSON.stringify(Deck)}`)

}

console.log(`This is deck after the loop ${JSON.stringify(Deck)}`)

//  console.log(`This is the POST update Card ${JSON.stringify(Card)} and its number ${j}`)  

  let DeckConcat = Deck.concat;
  for (let k = 0; k < JokerArray.length; k++) {
    let JokerCard = {
      Suit: "J",
      Value: 1,
    };

    let DeckConcat2 = Deck.push(JokerCard);
    return DeckConcat2;
  }
}
console.log(`This is deck after the loop ${JSON.stringify(Deck)}`)
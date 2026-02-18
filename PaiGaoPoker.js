const JokerArray = ["R", "R"];
let Deck = [];

let BlankCard = {
  Value: null,
  Suit: null,
};

export function GiveCardsSuits() {
  let FourCardGroup = [];
  const SuitArray = ["H", "S", "D", "C"];

  for (let i = 0; i < SuitArray.length; i++) {
    let CardOutline = {
      Suit: null,
      Number: null,
    };

    CardOutline.Suit = SuitArray[i];
    FourCardGroup.push(CardOutline);
  }

  let CardOutline = {
    Suit: "",
    Number: "",
  };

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

  for (let j = 1; j <= ValueArray.length; j++) {
  //  FourCardGroup.forEach((Card) => {
   // console.log(`This is the Card ${JSON.stringify(Card)} and its number ${j}`)
  // Card.Number = j;      
  console.log(`This is FourCardGroup ${JSON.stringify(FourCardGroup)}`)
  console.log(`This is FourCardGroup's first node ${JSON.stringify(FourCardGroup[j])}`)
  console.log(`This is FourCardGroup first node's number value ${JSON.stringify(FourCardGroup[j].Number)}`)
  

  FourCardGroup[j].Number = j
  console.log(`This is FourCardGroup after being updated${JSON.stringify(FourCardGroup)}`)
  console.log(`This is FourCardGroup's first node after being updateed ${JSON.stringify(FourCardGroup[j])}`)
  console.log(`This is FourCardGroup first node's number value after being updated ${JSON.stringify(FourCardGroup[j].Number)}`)
   // console.log(`This is the POST update Card ${JSON.stringify(Card)} and its number ${j}`)
    Deck.push(FourCardGroup[j]);
    console.log(`This is deck mid loop ${JSON.stringify(Deck)}`)
       // console.log(`This is the POST update Card ${JSON.stringify(Card)} and its number ${j}`)  });


  }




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
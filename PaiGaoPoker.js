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


console.log(`The objects for FourCardGroup 1 are ${Object.values(FourCardGroup)[1]}`)
console.log(FourCardGroup)
  for (let j = 0; j <= ValueArray.length; j++) {
  
   Object.keys(FourCardGroup).forEach(key => {
  //  console.log(`The number for FourCardGroup Number is ${FourCardGroup[1].Number}`)
    let UpdatedFourCardGroup = FourCardGroup.map((listen => j))
console.log(UpdatedFourCardGroup)
  
    Deck = Deck.concat(FourCardGroup);

})
   // Deck = Deck.concat(FourCardGroup);

//console.log(`This is Deck ${JSON.stringify(Deck)}`)
//console.log(`This is FourCardGroup ${JSON.stringify(FourCardGroup)}`)
//console.log(`This is Deck ${JSON.stringify(Deck)}`)

}


 let DeckConcat = Deck.concat
//console.log(`This is DeckConcat ${JSON.stringify(DeckConcat)}`)

  for (let k = 0; k < JokerArray.length; k++) {
    let JokerCard = {
      Suit:"J",
      Value:1
    }
//console.log(`Deck is a ${typeof Deck}`)
  //console.log(Deck)

let DeckConcat2 = Deck.push(JokerCard)
return DeckConcat2
  }
//console.log(`This is deck concat ${DeckConcat}`)
//console.log(`This is deck concat2 ${DeckConcat2}`)
 // console.log(Deck)
}



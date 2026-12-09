/// <reference types="node" />
import { test } from "node:test";
import { strict as assert } from "node:assert";
import { records } from "./records";

const additions: [string, string, number][] = [
  [
    "A Winged Victory for the Sullen",
    "Atomos",
    2014
  ],
  [
    "Beach House",
    "Teen Dream",
    2010
  ],
  [
    "Belle & Sebastian",
    "The Boy with the Arab Strap",
    1998
  ],
  [
    "Big Star",
    "#1 Record",
    1972
  ],
  [
    "Bill Fay",
    "Life Is People",
    2012
  ],
  [
    "Bitchin Bajas",
    "Transporteur",
    2015
  ],
  [
    "Bonnie \"Prince\" Billy",
    "I See a Darkness",
    1999
  ],
  [
    "Brightblack Morning Light",
    "Motion to Rejoin",
    2008
  ],
  [
    "Califone",
    "Roots & Crowns",
    2006
  ],
  [
    "Captain Beefheart & His Magic Band",
    "Trout Mask Replica",
    1969
  ],
  [
    "Cluster",
    "Zuckerzeit",
    1974
  ],
  [
    "Dirty Three",
    "Toward the Low Sun",
    2012
  ],
  [
    "Emahoy Tsege Mariam Gebru",
    "Souvenirs",
    2024
  ],
  [
    "Endless Boogie",
    "Long Island",
    2013
  ],
  [
    "Ex Hex",
    "It's Real",
    2019
  ],
  [
    "Freakwater",
    "Feels Like the Third Time",
    1993
  ],
  [
    "Gene Clark",
    "White Light",
    1971
  ],
  [
    "Greg Ashley",
    "Another Generation of Slaves",
    2014
  ],
  [
    "John Coltrane & Johnny Hartman",
    "John Coltrane and Johnny Hartman",
    1963
  ],
  [
    "Karen Dalton",
    "In My Own Time",
    1971
  ],
  [
    "Mac McCaughan",
    "The Sound of Yourself",
    2021
  ],
  [
    "The Feelies",
    "Only Life",
    1988
  ],
  [
    "The Flying Burrito Brothers",
    "The Gilded Palace of Sin",
    1969
  ]
];

for (const [artist, album, year] of additions) {
  test(`record addition: ${artist} — ${album}`, () => {
    const matches = records.filter((record) => record.artist === artist && record.album === album);
    assert.equal(matches.length, 1);
    assert.equal(matches[0]?.year, year);
    assert.ok((matches[0]?.id ?? 0) > 862);
  });
}

test("record IDs remain unique", () => {
  assert.equal(new Set(records.map((record) => record.id)).size, records.length);
});

const vinylOwned: [string, string][] = [
  [
    "A Winged Victory for the Sullen",
    "Atomos"
  ],
  [
    "Alice Coltrane",
    "Journey in Satchi­­­­­­dananda"
  ],
  [
    "Amen Dunes",
    "Love"
  ],
  [
    "American Analog Set",
    "Know By Heart"
  ],
  [
    "Art Blakey & the Jazz Messengers",
    "Moanin'"
  ],
  [
    "Beach House",
    "Teen Dream"
  ],
  [
    "Bedhead",
    "Transaction de Novo"
  ],
  [
    "Belle & Sebastian",
    "The Boy with the Arab Strap"
  ],
  [
    "Big Star",
    "#1 Record"
  ],
  [
    "Bill Fay",
    "Life Is People"
  ],
  [
    "Bill Fox",
    "Shelter from the Smoke"
  ],
  [
    "Bitchin Bajas",
    "Transporteur"
  ],
  [
    "Bob Dylan",
    "Bringing It All Back Home"
  ],
  [
    "Bonnie \"Prince\" Billy",
    "I See a Darkness"
  ],
  [
    "Brightblack Morning Light",
    "Motion to Rejoin"
  ],
  [
    "Califone",
    "Roots & Crowns"
  ],
  [
    "Can",
    "Future Days"
  ],
  [
    "Cannonball Adderley",
    "Somethin' Else"
  ],
  [
    "Captain Beefheart & His Magic Band",
    "Safe As Milk"
  ],
  [
    "Captain Beefheart & His Magic Band",
    "Trout Mask Replica"
  ],
  [
    "Cluster",
    "Zuckerzeit"
  ],
  [
    "Colleen Green",
    "Sock It to Me"
  ],
  [
    "Deep Time",
    "Deep Time"
  ],
  [
    "Dick Diver",
    "Calendar Days"
  ],
  [
    "Dirty Three",
    "Toward the Low Sun"
  ],
  [
    "Emahoy Tsege Mariam Gebru",
    "Souvenirs"
  ],
  [
    "Endless Boogie",
    "Vibe Killer"
  ],
  [
    "Endless Boogie",
    "Long Island"
  ],
  [
    "Ex Hex",
    "Rips"
  ],
  [
    "Ex Hex",
    "It's Real"
  ],
  [
    "Foxygen",
    "We Are the 21st Century Ambassadors of Peace and Magic"
  ],
  [
    "Freakwater",
    "Feels Like the Third Time"
  ],
  [
    "Fuzz",
    "Fuzz"
  ],
  [
    "Gene Clark",
    "White Light"
  ],
  [
    "Greg Ashley",
    "Pictures of Saint Paul Street"
  ],
  [
    "Greg Ashley",
    "Another Generation of Slaves"
  ],
  [
    "John Coltrane & Johnny Hartman",
    "John Coltrane and Johnny Hartman"
  ],
  [
    "Karen Dalton",
    "In My Own Time"
  ],
  [
    "Kim Gordon",
    "No Home Record"
  ],
  [
    "LCD Soundsystem",
    "american dream"
  ],
  [
    "Leonard Cohen",
    "New Skin for the Old Ceremony"
  ],
  [
    "Lô Borges",
    "Lô Borges"
  ],
  [
    "Mac McCaughan",
    "The Sound of Yourself"
  ],
  [
    "Mazzy Star",
    "So Tonight That I Might See"
  ],
  [
    "MF DOOM",
    "MM..FOOD"
  ],
  [
    "Mikal Cronin",
    "MCII"
  ],
  [
    "Miles Davis",
    "Kind Of Blue"
  ],
  [
    "Miles Davis",
    "Bitches Brew"
  ],
  [
    "Moon Duo",
    "Circles"
  ],
  [
    "Nap Eyes",
    "Whine of the Mystic"
  ],
  [
    "Nick Cave",
    "Ghosteen"
  ],
  [
    "Stephen Malkmus",
    "Traditional Techniques"
  ],
  [
    "Terry Allen",
    "Juarez"
  ],
  [
    "Terry Allen",
    "Lubbock (on everything)"
  ],
  [
    "The Byrds",
    "Sweetheart of the Rodeo"
  ],
  [
    "The Comet Is Coming",
    "Channel the Spirits"
  ],
  [
    "The Feelies",
    "The Good Earth"
  ],
  [
    "The Feelies",
    "Only Life"
  ],
  [
    "The Flying Burrito Brothers",
    "The Gilded Palace of Sin"
  ],
  [
    "The Modern Lovers",
    "The Modern Lovers"
  ],
  [
    "The Beatles",
    "Rubber Soul"
  ],
  [
    "The Beatles",
    "Abbey Road"
  ],
  [
    "Angel Olsen",
    "Burn Your Fire for No Witness"
  ],
  [
    "Arthur Russell",
    "Iowa Dream"
  ],
  [
    "Bill Withers",
    "Still Bill"
  ],
  [
    "Dwight Yoakam",
    "Guitars, Cadillacs, Etc., Etc."
  ],
  [
    "Fred Neil",
    "Fred Neil"
  ],
  [
    "Gram Parsons",
    "GP"
  ],
  [
    "Mickey Newbury",
    "Heaven Help the Child"
  ],
  [
    "Nico",
    "Chelsea Girl"
  ],
  [
    "Nina Simone",
    "At Town Hall"
  ],
  [
    "Os Mutantes",
    "Os Mutantes"
  ],
  [
    "Spacin'",
    "Total Freedom"
  ],
  [
    "Spider Bags",
    "Frozen Letter"
  ],
  [
    "Tom Waits",
    "Alice"
  ],
  [
    "White Fence",
    "Family Perfume Vol. 1"
  ],
  [
    "White Fence",
    "Family Perfume Vol. 2"
  ],
  [
    "White Fence",
    "Cyclops Reap"
  ],
  [
    "Arthur Russell",
    "World of Echo"
  ],
  [
    "Bill Orcutt",
    "Four Louies Live"
  ],
  [
    "Chad VanGaalen",
    "Shrink Dust"
  ],
  [
    "Iggy & The Stooges",
    "Raw Power"
  ],
  [
    "Kurt Vile",
    "Smoke Ring for My Halo"
  ],
  [
    "Lou Reed",
    "Transformer"
  ],
  [
    "Lou Reed",
    "The Blue Mask"
  ],
  [
    "Oblivians",
    "Desperation"
  ],
  [
    "Pavement",
    "Slanted & Enchanted"
  ],
  [
    "Phosphorescent",
    "Muchacho"
  ],
  [
    "Psychic Ills",
    "One Track Mind"
  ],
  [
    "Psychic Ills",
    "Inner Journey Out"
  ],
  [
    "Purple Mountains",
    "Purple Mountains"
  ],
  [
    "Reigning Sound",
    "Shattered"
  ],
  [
    "Reigning Sound",
    "Love and Curses"
  ],
  [
    "Sharon Van Etten",
    "Epic"
  ],
  [
    "Silver Jews",
    "American Water"
  ],
  [
    "Six Organs of Admittance",
    "School of the Flower"
  ],
  [
    "Sleaford Mods",
    "English Tapas"
  ],
  [
    "Sonic Youth",
    "Murray Street"
  ],
  [
    "Spider Bags",
    "Shake My Head"
  ],
  [
    "Spiritualized",
    "Ladies And Gentlemen We Are Floating In Space"
  ],
  [
    "Stars of the Lid",
    "And Their Refinement of the Decline"
  ],
  [
    "Suicide",
    "First Album"
  ],
  [
    "Superchunk",
    "Majesty Shredding"
  ],
  [
    "The Jon Spencer Blues Explosion",
    "Extra Width"
  ],
  [
    "The New Pornographers",
    "Electric Version"
  ],
  [
    "The Parting Gifts",
    "Strychnine Dandelions"
  ],
  [
    "The Ramones",
    "End Of The Century"
  ],
  [
    "The Roches",
    "The Roches"
  ],
  [
    "The Velvet Underground",
    "Loaded"
  ],
  [
    "The Velvet Underground",
    "White Light/White Heat"
  ],
  [
    "The War on Drugs",
    "Slave Ambient"
  ],
  [
    "The Wooden Birds",
    "Two Matchsticks"
  ],
  [
    "Townes Van Zandt",
    "Live At The Old Quarter Houston Texas"
  ],
  [
    "Ty Segall",
    "Goodbye Bread"
  ],
  [
    "Ty Segall & White Fence",
    "Hair"
  ],
  [
    "Uncle Tupelo",
    "No Depression"
  ],
  [
    "Whiskeytown",
    "Pneumonia"
  ],
  [
    "White Fence",
    "Orange"
  ],
  [
    "Woods",
    "Bend Beyond"
  ],
  [
    "Yo La Tengo",
    "Electr-O-Pura"
  ]
];

test("exactly the 120 owner-listed records are marked as vinyl", () => {
  const marked = records.filter((r) => r.vinyl).map((r) => `${r.artist} — ${r.album}`).sort();
  assert.equal(marked.length, 120);
  assert.deepEqual(marked, vinylOwned.map(([a, b]) => `${a} — ${b}`).sort());
});

test("Beatles additions carry their release years", () => {
  const year = (album: string) => records.find((r) => r.artist === "The Beatles" && r.album === album)?.year;
  assert.equal(year("Rubber Soul"), 1965);
  assert.equal(year("Abbey Road"), 1969);
});

const latestVinylAdditions: [string, string, number][] = [
  ["Angel Olsen", "Burn Your Fire for No Witness", 2014],
  ["Arthur Russell", "Iowa Dream", 2019],
  ["Bill Withers", "Still Bill", 1972],
  ["Dwight Yoakam", "Guitars, Cadillacs, Etc., Etc.", 1986],
  ["Fred Neil", "Fred Neil", 1966],
  ["Gram Parsons", "GP", 1973],
  ["Mickey Newbury", "Heaven Help the Child", 1973],
  ["Nico", "Chelsea Girl", 1967],
  ["Nina Simone", "At Town Hall", 1959],
  ["Os Mutantes", "Os Mutantes", 1968],
  ["Spacin'", "Total Freedom", 2016],
  ["Spider Bags", "Frozen Letter", 2014],
  ["Tom Waits", "Alice", 2002],
  ["White Fence", "Family Perfume Vol. 1", 2012],
  ["White Fence", "Family Perfume Vol. 2", 2012],
  ["White Fence", "Cyclops Reap", 2013],
];

test("latest 16 vinyl additions carry their release years and new IDs", () => {
  for (const [artist, album, year] of latestVinylAdditions) {
    const matches = records.filter((r) => r.artist === artist && r.album === album);
    assert.equal(matches.length, 1);
    assert.equal(matches[0]?.year, year);
    assert.equal(matches[0]?.vinyl, true);
    assert.ok((matches[0]?.id ?? 0) > 887);
  }
});

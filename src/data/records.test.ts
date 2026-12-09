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
    assert.equal(matches[0]?.vinyl, undefined);
  });
}

test("record IDs remain unique", () => {
  assert.equal(new Set(records.map((record) => record.id)).size, records.length);
});

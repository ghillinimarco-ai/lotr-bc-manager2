/* Advancement reference data extracted from passaggio di livello.xlsx.
 * Promotion descriptions are source text, NOT resolved profile/gear mappings.
 * Stat deltas use displayed characteristic direction, not h.mod direction.
 * No gameplay mutation or automatic activation in this file.
 */
(function () {
    "use strict";
    window.BCAdvancementData = {
  "schemaVersion": 1,
  "source": "passaggio di livello.xlsx",
  "promotionMappingStatus": "unresolved",
  "xpStep": 5,
  "troopRolls": {
    "1": "none",
    "2": "none",
    "3": "none",
    "4": "promotion",
    "5": "promotion",
    "6": "heroOrPromotion"
  },
  "heroPromotionMfw": [
    1,
    1,
    1
  ],
  "promotions": {
    "Minas_Tirith": [
      {
        "row": 12,
        "fromText": "Warrior of Minas Tirith with shield",
        "toText": "Knight of Minas Tirith"
      },
      {
        "row": 13,
        "fromText": "Warrior of Minas Tirith with bow",
        "toText": "Citadel Guard with Longbow"
      },
      {
        "row": 14,
        "fromText": "Citadel Guard with Spear",
        "toText": "Guard of the Fountain Court"
      }
    ],
    "Osgiliath_Ithilien": [
      {
        "row": 16,
        "fromText": "Warrior of Minas Tirith",
        "toText": "Osgiliath Veteran"
      },
      {
        "row": 17,
        "fromText": "Ranger of Gondor",
        "toText": "Ranger of Ithilien"
      }
    ],
    "Fiefdoms": [
      {
        "row": 19,
        "fromText": "Man-at-arms of Dol Amroth",
        "toText": "Knight of Dol Amroth"
      },
      {
        "row": 20,
        "fromText": "Knight of Dol Amroth",
        "toText": "Knight of Dol Amroth on armoured horse"
      }
    ],
    "Fornost": [
      {
        "row": 22,
        "fromText": "Warrior of Minas Tirith",
        "toText": "Knight of Minas Tirith"
      }
    ],
    "Arnor": [
      {
        "row": 24,
        "fromText": "Warrior of Arnor",
        "toText": "Knight of Arnor"
      }
    ],
    "Rohan": [
      {
        "row": 26,
        "fromText": "Warrior of Rohan with shield",
        "toText": "Rider of Rohan or Rohan Royal Guard"
      },
      {
        "row": 27,
        "fromText": "Warrior of Rohan with bow",
        "toText": "Rider of Rohan or Rohan Outrider"
      },
      {
        "row": 28,
        "fromText": "Rohan Royal Guard",
        "toText": "Rohan Royal Guard on horse"
      },
      {
        "row": 29,
        "fromText": "Rohan Outrider",
        "toText": "Rohan Outrider on horse"
      }
    ],
    "Helms_Deep": [
      {
        "row": 31,
        "fromText": "Warrior of Rohan",
        "toText": "Helminga with equivalent wargear"
      }
    ],
    "Paths_of_the_Druadan": [
      {
        "row": 33,
        "fromText": "Warrior of Rohan",
        "toText": "Rider of Rohan"
      },
      {
        "row": 34,
        "fromText": "Rohan Outrider",
        "toText": "Rohan Outrider on horse"
      }
    ],
    "Erebor_Dale": [
      {
        "row": 36,
        "fromText": "Warrior of Erebor",
        "toText": "Grimhammer"
      }
    ],
    "Defenders_of_the_North": [
      {
        "row": 38,
        "fromText": "Warrior of Dale with Shield & spear",
        "toText": "Knight of Dale"
      }
    ],
    "Lothorien": [
      {
        "row": 40,
        "fromText": "Lothlorien Warrior",
        "toText": "Galadhrim Warrior"
      },
      {
        "row": 41,
        "fromText": "Lothlorien Warrior with Wood Elf Spear",
        "toText": "Galadhrim Warrior with Elven Spear"
      },
      {
        "row": 42,
        "fromText": "Galadhrim Warrior",
        "toText": "Lorien Guard"
      }
    ],
    "Halls_of_Thranduil": [
      {
        "row": 44,
        "fromText": "Mirkwood Elf with shield",
        "toText": "Palace Guard with shield"
      },
      {
        "row": 45,
        "fromText": "Mirkwood Elf with Elven-made glaive",
        "toText": "Mirkwood Cavalry"
      },
      {
        "row": 46,
        "fromText": "Mirkwood Elf with Elf bow",
        "toText": "Mirkwood Ranger"
      }
    ],
    "Durins_Folk": [
      {
        "row": 48,
        "fromText": "Dwarf Warrior with shield",
        "toText": "Khazâd Guard"
      },
      {
        "row": 49,
        "fromText": "Dwarf Warrior with two-handed axe",
        "toText": "Khazâd Guard"
      },
      {
        "row": 50,
        "fromText": "Dwarf Warrior with Dwarf bow",
        "toText": "Dwarf Ranger with Dwarf Longbow"
      }
    ],
    "Lake_Town": [
      {
        "row": 52,
        "fromText": "Lake-town Militia",
        "toText": "Lake-town Guard"
      }
    ],
    "Shire": [
      {
        "row": 54,
        "fromText": "Hobbit Militia",
        "toText": "Battlin’ Brandybuck"
      },
      {
        "row": 55,
        "fromText": "Hobbit Archer",
        "toText": "Tookish Hunter"
      }
    ],
    "Mordor": [
      {
        "row": 57,
        "fromText": "Mordor Orc Warrior",
        "toText": "Morannon Orc"
      },
      {
        "row": 58,
        "fromText": "Mordor Orc with Orc bow",
        "toText": "Orc Tracker"
      },
      {
        "row": 59,
        "fromText": "Mordor Uruk-hai",
        "toText": "Black Guard of Barad-dûr"
      }
    ],
    "Cirith_Ungol": [
      {
        "row": 61,
        "fromText": "Mordor Orc with Orc Bow",
        "toText": "Orc Tracker"
      }
    ],
    "Minas_Morgul": [
      {
        "row": 63,
        "fromText": "Black Númenórean",
        "toText": "Black Númenórean Knight"
      },
      {
        "row": 64,
        "fromText": "Mordor Orc with Orc Bow",
        "toText": "Orc Tracker"
      }
    ],
    "Angmar_Carn_Dum": [
      {
        "row": 66,
        "fromText": "Angmar Orc",
        "toText": "Angmar Warg Rider"
      },
      {
        "row": 67,
        "fromText": "Wild Warg",
        "toText": "Fell Warg"
      }
    ],
    "Burning_of_the_Westfold": [
      {
        "row": 69,
        "fromText": "Wildman of Dunland",
        "toText": "Dunlending Warrior"
      },
      {
        "row": 70,
        "fromText": "Wildman of Dunland",
        "toText": "Dunlending Warrior with Shield"
      }
    ],
    "Muster_of_Isengard": [
      {
        "row": 72,
        "fromText": "Uruk-hai Scout",
        "toText": "Uruk-hai Warrior with pike"
      },
      {
        "row": 73,
        "fromText": "Uruk-hai Scout with shield",
        "toText": "Uruk-hai Warrior with shield"
      },
      {
        "row": 74,
        "fromText": "Uruk-hai Scout with Uruk bow",
        "toText": "Uruk-hai Warrior with crossbow"
      }
    ],
    "Wolves_of_Isengard": [
      {
        "row": 76,
        "fromText": "Isengard Warg",
        "toText": "Isengard Warg Rider"
      }
    ],
    "Hill_Tribes_of_Dunland": [
      {
        "row": 78,
        "fromText": "Hill Tribesman",
        "toText": "Dunlending Warrior with Shield"
      },
      {
        "row": 79,
        "fromText": "Hill Tribesman",
        "toText": "Dunlending Warrior"
      }
    ],
    "Sharkeys_Rogues": [
      {
        "row": 81,
        "fromText": "Ruffian",
        "toText": "Hill Tribesman"
      },
      {
        "row": 82,
        "fromText": "Hill Tribesman",
        "toText": "Rohirrim Traitor"
      },
      {
        "row": 83,
        "fromText": "Hill Tribesman with spear",
        "toText": "Rohirrim Traitor with Shield & Throwing Spear"
      },
      {
        "row": 84,
        "fromText": "Hill Tribesman",
        "toText": "Rohirrim Traitor with Shield"
      }
    ],
    "Moria": [
      {
        "row": 86,
        "fromText": "Moria Goblin",
        "toText": "Moria Blackshield"
      },
      {
        "row": 87,
        "fromText": "Moria Goblin",
        "toText": "Moria Goblin Prowler"
      }
    ],
    "Mirkwood": [
      {
        "row": 89,
        "fromText": "Moria Goblin",
        "toText": "Moria Goblin Prowler"
      },
      {
        "row": 90,
        "fromText": "Mordor Orc with Orc Bow",
        "toText": "Orc Tracker"
      },
      {
        "row": 91,
        "fromText": "Wild Warg",
        "toText": "Fell Warg"
      }
    ],
    "Harad": [
      {
        "row": 93,
        "fromText": "Haradrim Warrior",
        "toText": "Haradrim Raider"
      },
      {
        "row": 94,
        "fromText": "Haradrim Warrior with spear",
        "toText": "Haradrim Raider with war spear"
      },
      {
        "row": 95,
        "fromText": "Serpent Guard",
        "toText": "Serpent Rider"
      }
    ],
    "City_of_Umbar": [
      {
        "row": 97,
        "fromText": "Corsair of Umbar with bow",
        "toText": "Corsair Crossbowman"
      }
    ],
    "Easterlings": [
      {
        "row": 99,
        "fromText": "Easterling Warrior",
        "toText": "Black Dragon Warrior"
      }
    ],
    "Grand_Army_of_the_South": [
      {
        "row": 101,
        "fromText": "Khandish Warrior",
        "toText": "Khandish Horseman"
      },
      {
        "row": 102,
        "fromText": "Haradrim Warrior",
        "toText": "Haradrim Raider"
      },
      {
        "row": 103,
        "fromText": "Haradrim Warrior with spear",
        "toText": "Haradrim Raider with war spear"
      }
    ],
    "Dol_Goldur": [
      {
        "row": 105,
        "fromText": "Hunter Orc",
        "toText": "Hunter Orc Warg Rider"
      },
      {
        "row": 106,
        "fromText": "Fell Warg",
        "toText": "Hunter Orc on Warg Rider"
      }
    ],
    "Goblin_town": [
      {
        "row": 108,
        "fromText": "Goblin Warrior",
        "toText": "Goblin Mercenary"
      }
    ]
  },
  "paths": {
    "Move": {
      "sourceRow": 2,
      "limits": {
        "Fv": {
          "relative": 3
        },
        "Sv": {
          "relative": -1
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 2
        },
        "W": {
          "absolute": 2
        },
        "C": {
          "relative": -3
        },
        "I": {
          "relative": -3
        },
        "Might": {
          "absolute": 2
        },
        "Will": {
          "absolute": 6
        },
        "Fate": {
          "absolute": 1
        }
      },
      "minorMax": 4,
      "heroicMax": 5,
      "rolls": {
        "2": {
          "row": 7,
          "text": "Know All Paths (Active)",
          "type": "pathRule",
          "rule": "Know All Paths (Active)"
        },
        "3": {
          "row": 8,
          "text": "Gatekeeper (Active)",
          "type": "pathRule",
          "rule": "Gatekeeper (Active)"
        },
        "4": {
          "row": 9,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 10,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 11,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 12,
          "text": "Master of Move (Active)",
          "type": "pathRule",
          "rule": "Master of Move (Active)"
        },
        "8": {
          "row": 13,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 14,
          "text": "Migliora might o Fate di 1, oppure migliora Will di 2 (fino a un massimo di 6 Volontà)!",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 2
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 15,
          "text": "Aggiungi una regola minore (fino a un massimo di 4) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 5)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 16,
          "text": "Longbeard (Active)",
          "type": "pathRule",
          "rule": "Longbeard (Active)"
        },
        "12": {
          "row": 17,
          "text": "Reading the Portents (Active)",
          "type": "pathRule",
          "rule": "Reading the Portents (Active)"
        }
      }
    },
    "Shoot": {
      "sourceRow": 20,
      "limits": {
        "Fv": {
          "relative": 1
        },
        "Sv": {
          "absolute": 3
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 1
        },
        "W": {
          "absolute": 2
        },
        "C": {
          "relative": -3
        },
        "I": {
          "relative": -3
        },
        "Might": {
          "absolute": 2
        },
        "Will": {
          "absolute": 2
        },
        "Fate": {
          "absolute": 2
        }
      },
      "minorMax": 3,
      "heroicMax": 6,
      "rolls": {
        "2": {
          "row": 25,
          "text": "Dead-eye Shot (Active)",
          "type": "pathRule",
          "rule": "Dead-eye Shot (Active)"
        },
        "3": {
          "row": 26,
          "text": "“Archers, this way!” (Active)",
          "type": "pathRule",
          "rule": "“Archers, this way!” (Active)"
        },
        "4": {
          "row": 27,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 28,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 29,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 30,
          "text": "Master of Shoot",
          "type": "pathRule",
          "rule": "Master of Shoot"
        },
        "8": {
          "row": 31,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 32,
          "text": "Migliora might, will o Fate di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 1
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 33,
          "text": "Aggiungi una regola minore (fino a un massimo di 3) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 6)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 34,
          "text": "Swift Shot (Active)",
          "type": "pathRule",
          "rule": "Swift Shot (Active)"
        },
        "12": {
          "row": 35,
          "text": "Rapid Fire (Active)",
          "type": "pathRule",
          "rule": "Rapid Fire (Active)"
        }
      }
    },
    "Combat": {
      "sourceRow": 37,
      "limits": {
        "Fv": {
          "relative": 4
        },
        "Sv": {
          "relative": -1
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 2
        },
        "W": {
          "absolute": 2
        },
        "C": {
          "relative": -3
        },
        "I": {
          "relative": -3
        },
        "Might": {
          "absolute": 2
        },
        "Will": {
          "absolute": 2
        },
        "Fate": {
          "absolute": 2
        }
      },
      "minorMax": 3,
      "heroicMax": 6,
      "rolls": {
        "2": {
          "row": 42,
          "text": "A Good Sort (Active)",
          "type": "pathRule",
          "rule": "A Good Sort (Active)"
        },
        "3": {
          "row": 43,
          "text": "Relentless Commander (Active)",
          "type": "pathRule",
          "rule": "Relentless Commander (Active)"
        },
        "4": {
          "row": 44,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 45,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 46,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 47,
          "text": "Master of Combat (Active)",
          "type": "pathRule",
          "rule": "Master of Combat (Active)"
        },
        "8": {
          "row": 48,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 49,
          "text": "Migliora might, will o Fate di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 1
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 50,
          "text": "Aggiungi una regola minore (fino a un massimo di 3) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 6)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 51,
          "text": "Fearsome Charge (Active)",
          "type": "pathRule",
          "rule": "Fearsome Charge (Active)"
        },
        "12": {
          "row": 52,
          "text": "Reckless Charge (Active)",
          "type": "pathRule",
          "rule": "Reckless Charge (Active)"
        }
      }
    },
    "Accuracy": {
      "sourceRow": 55,
      "limits": {
        "Fv": {
          "relative": 1
        },
        "Sv": {
          "absolute": 2
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 1
        },
        "W": {
          "absolute": 2
        },
        "C": {
          "relative": -3
        },
        "I": {
          "relative": -3
        },
        "Might": {
          "absolute": 2
        },
        "Will": {
          "absolute": 2
        },
        "Fate": {
          "absolute": 2
        }
      },
      "minorMax": 3,
      "heroicMax": 6,
      "rolls": {
        "2": {
          "row": 60,
          "text": "Pinpoint Shot (Active)",
          "type": "pathRule",
          "rule": "Pinpoint Shot (Active)"
        },
        "3": {
          "row": 61,
          "text": "Lord of the Vale (Active)",
          "type": "pathRule",
          "rule": "Lord of the Vale (Active)"
        },
        "4": {
          "row": 62,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 63,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 64,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 65,
          "text": "Master of Accuracy",
          "type": "pathRule",
          "rule": "Master of Accuracy"
        },
        "8": {
          "row": 66,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 67,
          "text": "Migliora might, will o Fate di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 1
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 68,
          "text": "Aggiungi una regola minore (fino a un massimo di 3) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 6)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 69,
          "text": "Volley Fire (Active)",
          "type": "pathRule",
          "rule": "Volley Fire (Active)"
        },
        "12": {
          "row": 70,
          "text": "Lethal Aim (Active)",
          "type": "pathRule",
          "rule": "Lethal Aim (Active)"
        }
      }
    },
    "Challenge": {
      "sourceRow": 73,
      "limits": {
        "Fv": {
          "relative": 4
        },
        "Sv": {
          "relative": -1
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 3
        },
        "W": {
          "absolute": 2
        },
        "C": {
          "relative": -3
        },
        "I": {
          "relative": -3
        },
        "Might": {
          "absolute": 3
        },
        "Will": {
          "absolute": 2
        },
        "Fate": {
          "absolute": 1
        }
      },
      "minorMax": 3,
      "heroicMax": 6,
      "rolls": {
        "2": {
          "row": 78,
          "text": "Usurper of Kings (Active)",
          "type": "pathRule",
          "rule": "Usurper of Kings (Active)"
        },
        "3": {
          "row": 79,
          "text": "Claim the Throne (Passive)",
          "type": "pathRule",
          "rule": "Claim the Throne (Passive)"
        },
        "4": {
          "row": 80,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 81,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 82,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 83,
          "text": "Master of Challenge",
          "type": "pathRule",
          "rule": "Master of Challenge"
        },
        "8": {
          "row": 84,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 85,
          "text": "Migliora might, will o Fate di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 1
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 86,
          "text": "Aggiungi una regola minore (fino a un massimo di 3) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 6)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 87,
          "text": "Master Duelist (Active)",
          "type": "pathRule",
          "rule": "Master Duelist (Active)"
        },
        "12": {
          "row": 88,
          "text": "General Hunter (Active)",
          "type": "pathRule",
          "rule": "General Hunter (Active)"
        }
      }
    },
    "Channeling": {
      "sourceRow": 91,
      "limits": {
        "Fv": {
          "relative": 2
        },
        "Sv": {
          "relative": -1
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 2
        },
        "W": {
          "absolute": 3
        },
        "C": {
          "absolute": 3
        },
        "I": {
          "absolute": 3
        },
        "Might": {
          "absolute": 1
        },
        "Will": {
          "absolute": 6
        },
        "Fate": {
          "absolute": 2
        }
      },
      "minorMax": 4,
      "heroicMax": null,
      "rolls": {
        "2": {
          "row": 96,
          "text": "Deceptive Caster (Passive)",
          "type": "pathRule",
          "rule": "Deceptive Caster (Passive)"
        },
        "3": {
          "row": 97,
          "text": "Scegli un nuovo incentesimo o diminuisci di 1 il tiro richiesto da un incantesimo che già possiedi",
          "type": "choice",
          "options": [
            "spellAdd",
            "spellImprove"
          ]
        },
        "4": {
          "row": 98,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 99,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 100,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 101,
          "text": "Master of Channeling",
          "type": "pathRule",
          "rule": "Master of Channeling"
        },
        "8": {
          "row": 102,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 103,
          "text": "Migliora might o Fate di 1, oppure migliora Will di 2 (fino a un massimo di 6 Volontà)!",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 2
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 104,
          "text": "Aggiungi una regola minore (fino a un massimo di 4) \noppure diminuisci di 1 il tiro richiesto da un incantesimo che già possiedi",
          "type": "choice",
          "options": [
            "minor",
            "spellImprove"
          ]
        },
        "11": {
          "row": 105,
          "text": "Scegli un nuovo incentesimo o diminuisci di 1 il tiro richiesto da un incantesimo che già possiedi",
          "type": "choice",
          "options": [
            "spellAdd",
            "spellImprove"
          ]
        },
        "12": {
          "row": 106,
          "text": "Master of Magic (Passive)",
          "type": "pathRule",
          "rule": "Master of Magic (Passive)"
        }
      }
    },
    "Defence": {
      "sourceRow": 109,
      "limits": {
        "Fv": {
          "relative": 3
        },
        "Sv": {
          "relative": -1
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 2
        },
        "W": {
          "absolute": 3
        },
        "C": {
          "relative": -4
        },
        "I": {
          "relative": -4
        },
        "Might": {
          "absolute": 2
        },
        "Will": {
          "absolute": 1
        },
        "Fate": {
          "absolute": 3
        }
      },
      "minorMax": 2,
      "heroicMax": 6,
      "rolls": {
        "2": {
          "row": 114,
          "text": "Swift Parry (Active)",
          "type": "pathRule",
          "rule": "Swift Parry (Active)"
        },
        "3": {
          "row": 115,
          "text": "Marshal (Passive)",
          "type": "pathRule",
          "rule": "Marshal (Passive)"
        },
        "4": {
          "row": 116,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 117,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 118,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 119,
          "text": "Master of Defence",
          "type": "pathRule",
          "rule": "Master of Defence"
        },
        "8": {
          "row": 120,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 121,
          "text": "Migliora might, will o Fate di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 1
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 122,
          "text": "Aggiungi una regola minore (fino a un massimo di 2) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 6)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 123,
          "text": "Defender of the City (Active)",
          "type": "pathRule",
          "rule": "Defender of the City (Active)"
        },
        "12": {
          "row": 124,
          "text": "The King’s Protector (Active)",
          "type": "pathRule",
          "rule": "The King’s Protector (Active)"
        }
      }
    },
    "March": {
      "sourceRow": 127,
      "limits": {
        "Mv": {
          "relative": 2
        },
        "Fv": {
          "relative": 2
        },
        "Sv": {
          "relative": -2
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 2
        },
        "W": {
          "absolute": 2
        },
        "C": {
          "relative": -3
        },
        "I": {
          "relative": -4
        },
        "Might": {
          "absolute": 2
        },
        "Will": {
          "absolute": 2
        },
        "Fate": {
          "absolute": 2
        }
      },
      "minorMax": 3,
      "heroicMax": 5,
      "rolls": {
        "2": {
          "row": 132,
          "text": "Spectral Walk (Passive)",
          "type": "pathRule",
          "rule": "Spectral Walk (Passive)"
        },
        "3": {
          "row": 133,
          "text": "Experienced Tracker (Passive)",
          "type": "pathRule",
          "rule": "Experienced Tracker (Passive)"
        },
        "4": {
          "row": 134,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 135,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 136,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 137,
          "text": "Master of March",
          "type": "pathRule",
          "rule": "Master of March"
        },
        "8": {
          "row": 138,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 139,
          "text": "Migliora might, will o Fate di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 1
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 140,
          "text": "Aggiungi una regola minore (fino a un massimo di 3) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 5)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 141,
          "text": "Chief Advisor (Active)",
          "type": "pathRule",
          "rule": "Chief Advisor (Active)"
        },
        "12": {
          "row": 142,
          "text": "Rallying Cry (Passive)",
          "type": "pathRule",
          "rule": "Rallying Cry (Passive)"
        }
      }
    },
    "Resolve": {
      "sourceRow": 145,
      "limits": {
        "Fv": {
          "relative": 4
        },
        "Sv": {
          "relative": -2
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 3
        },
        "W": {
          "absolute": 3
        },
        "C": {
          "absolute": 3
        },
        "I": {
          "absolute": 3
        },
        "Might": {
          "absolute": 3
        },
        "Will": {
          "absolute": 3
        },
        "Fate": {
          "absolute": 3
        }
      },
      "minorMax": 4,
      "heroicMax": 7,
      "rolls": {
        "2": {
          "row": 150,
          "text": "Furious Tirade (Active)",
          "type": "pathRule",
          "rule": "Furious Tirade (Active)"
        },
        "3": {
          "row": 151,
          "text": "Commanding Bellow (Passive)",
          "type": "pathRule",
          "rule": "Commanding Bellow (Passive)"
        },
        "4": {
          "row": 152,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 153,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 154,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 155,
          "text": "Master of Resolve",
          "type": "pathRule",
          "rule": "Master of Resolve"
        },
        "8": {
          "row": 156,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 157,
          "text": "Migliora might, will o Fate di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 1
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 158,
          "text": "Aggiungi una regola minore (fino a un massimo di 4) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 7)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 159,
          "text": "Master of Battle (3+) (Active)",
          "type": "pathRule",
          "rule": "Master of Battle (3+) (Active)"
        },
        "12": {
          "row": 160,
          "text": "Voice of Command (Active)",
          "type": "pathRule",
          "rule": "Voice of Command (Active)"
        }
      }
    },
    "Strength": {
      "sourceRow": 163,
      "limits": {
        "Fv": {
          "relative": 4
        },
        "Sv": {
          "relative": -1
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 3
        },
        "W": {
          "absolute": 2
        },
        "C": {
          "relative": -4
        },
        "I": {
          "relative": -2
        },
        "Might": {
          "absolute": 3
        },
        "Will": {
          "absolute": 1
        },
        "Fate": {
          "absolute": 2
        }
      },
      "minorMax": 3,
      "heroicMax": 6,
      "rolls": {
        "2": {
          "row": 168,
          "text": "Strength of the Marshal (Active)",
          "type": "pathRule",
          "rule": "Strength of the Marshal (Active)"
        },
        "3": {
          "row": 169,
          "text": "To Arms! (Active)",
          "type": "pathRule",
          "rule": "To Arms! (Active)"
        },
        "4": {
          "row": 170,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 171,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 172,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 173,
          "text": "Master of Strength",
          "type": "pathRule",
          "rule": "Master of Strength"
        },
        "8": {
          "row": 174,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 175,
          "text": "Migliora might, will o Fate di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 1
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 176,
          "text": "Aggiungi una regola minore (fino a un massimo di 3) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 6)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 177,
          "text": "Oblivious to Pain (Passive)",
          "type": "pathRule",
          "rule": "Oblivious to Pain (Passive)"
        },
        "12": {
          "row": 178,
          "text": "Fury of the Bear (Active)",
          "type": "pathRule",
          "rule": "Fury of the Bear (Active)"
        }
      }
    },
    "Strike": {
      "sourceRow": 181,
      "limits": {
        "Fv": {
          "absolute": 9
        },
        "Sv": {
          "relative": -1
        },
        "S": {
          "relative": 1
        },
        "D": {
          "relative": 1
        },
        "A": {
          "absolute": 2
        },
        "W": {
          "absolute": 2
        },
        "C": {
          "relative": -4
        },
        "I": {
          "relative": -2
        },
        "Might": {
          "absolute": 2
        },
        "Will": {
          "absolute": 3
        },
        "Fate": {
          "absolute": 1
        }
      },
      "minorMax": 3,
      "heroicMax": 6,
      "rolls": {
        "2": {
          "row": 186,
          "text": "Cunning Fighter (Active)",
          "type": "pathRule",
          "rule": "Cunning Fighter (Active)"
        },
        "3": {
          "row": 187,
          "text": "For Glory (Active)",
          "type": "pathRule",
          "rule": "For Glory (Active)"
        },
        "4": {
          "row": 188,
          "text": "Migliora attacchi o ferite di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "A",
              "delta": 1
            },
            {
              "stat": "W",
              "delta": 1
            }
          ]
        },
        "5": {
          "row": 189,
          "text": "Migliora Coraggio o Intelligenza di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "C",
              "delta": -1
            },
            {
              "stat": "I",
              "delta": -1
            }
          ]
        },
        "6": {
          "row": 190,
          "text": "Migliora Forza o Difesa di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "S",
              "delta": 1
            },
            {
              "stat": "D",
              "delta": 1
            }
          ]
        },
        "7": {
          "row": 191,
          "text": "Master of Strike",
          "type": "pathRule",
          "rule": "Master of Strike"
        },
        "8": {
          "row": 192,
          "text": "Aumenta Fv di 1 o diminuisce Sv di 1.",
          "type": "statChoice",
          "options": [
            {
              "stat": "Fv",
              "delta": 1
            },
            {
              "stat": "Sv",
              "delta": -1
            }
          ]
        },
        "9": {
          "row": 193,
          "text": "Migliora might, will o Fate di 1",
          "type": "statChoice",
          "options": [
            {
              "stat": "Might",
              "delta": 1
            },
            {
              "stat": "Will",
              "delta": 1
            },
            {
              "stat": "Fate",
              "delta": 1
            }
          ]
        },
        "10": {
          "row": 194,
          "text": "Aggiungi una regola minore (fino a un massimo di 3) \noppure scegli un'azione aggiuntiva da aggiungere all'elenco delle Azioni Eroiche dell'Eroe! (fino a un massimo di 6)",
          "type": "choice",
          "options": [
            "minor",
            "heroic"
          ]
        },
        "11": {
          "row": 195,
          "text": "Duelist’s Blade (Active)",
          "type": "pathRule",
          "rule": "Duelist’s Blade (Active)"
        },
        "12": {
          "row": 196,
          "text": "Adaptive Fighter (Active)",
          "type": "pathRule",
          "rule": "Adaptive Fighter (Active)"
        }
      }
    }
  }
};

    /* Community Edition Beta 1.0 - Rules integration */

    const data = window.BCAdvancementData;

    data.rulesEdition = '2nd Community Edition Beta 1.0';

    data.heroRollCount = 2;

    data.globalLimits = {
        Mv: {relative: 2},
        Fv: {absolute: 9},
        Sv: {absolute: 2},
        S: {relative: 1},
        D: {relative: 1},
        A: {absolute: 3},
        W: {absolute: 3},
        C: {absolute: 3},
        I: {absolute: 3},
        Might: {absolute: 3},
        Will: {absolute: 3},
        Fate: {absolute: 3}
    };

    data.pathSignature = {
        Move: [
            {stat: 'Will', delta: 1}
        ],
        Shoot: [
            {stat: 'Sv', delta: -1}
        ],
        Combat: [
            {stat: 'Fv', delta: 1}
        ],
        Accuracy: [
            {stat: 'Sv', delta: -1}
        ],
        Challenge: [
            {stat: 'Might', delta: 1}
        ],
        Channeling: [
            {stat: 'Will', delta: 1},
            {type: 'spellAdd'},
            {type: 'spellImprove'}
        ],
        Defence: [
            {stat: 'D', delta: 1}
        ],
        March: [
            {stat: 'Mv', delta: 1}
        ],
        Resolve: [
            {
                type: 'multiStat',
                options: [
                    {stat: 'C', delta: -1},
                    {stat: 'I', delta: -1}
                ],
                keepOtherRoll: true
            }
        ],
        Strength: [
            {type: 'specialRule', rule: 'Burly'}
        ],
        Strike: [
            {stat: 'Fv', delta: 1}
        ]
    };

    Object.keys(data.paths).forEach(function (name) {
        const path = data.paths[name];

        path.rolls['5'].keepOtherRoll = true;

        path.rolls['7'].alternatives =
            data.pathSignature[name] || [];

        path.rolls['7'].allowCompanyUpgrade = true;

        ['2', '3', '11', '12'].forEach(function (roll) {
            if (path.rolls[roll].type === 'pathRule') {
                path.rolls[roll].allowCompanyUpgrade = true;
            }
        });

        path.initialHeroicAction =
            ['Move', 'Shoot', 'Combat'].includes(name)
                ? null
                : 'Heroic ' + name;

        path.initialSpell =
            name === 'Channeling'
                ? 'Wither'
                : null;
    });

    data.paths.Channeling.rolls['10'].options = [
        'minor',
        'spellAdd',
        'spellImprove'
    ];

    data.paths.Move.globalWillMax = 6;
    data.paths.Channeling.globalWillMax = 6;

    data.heroicUniversalActions = [
        'Heroic Move',
        'Heroic Shoot',
        'Heroic Combat'
    ];

    data.ratingThresholds = {
        Fv: 4,
        Sv: 4,
        S: 3,
        D: 3,
        A: 1,
        W: 1,
        C: 7,
        I: 7
    };

    data.rerollInvalidResults = true;
    data.allowDuplicatePathRules = false;

})();

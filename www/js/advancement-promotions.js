
/* ==================================================
   TROOP PROMOTION MAPPING
   Battle Companies - 2nd Community Edition Beta 1.0
   ================================================== */

(function () {
    'use strict';

    // Structure:
    // [source profile, required gear, target profile, granted gear]

    window.BCPromotionData = {

        Minas_Tirith: [
            ['Warrior of Minas Tirith', ['Shield'], 'Knight of Minas Tirith'],
            ['Warrior of Minas Tirith', ['Bow'], 'Citadel Guard with Longbow'],
            ['Citadel Guard', ['Spear'], 'Guard of the Fountain Court']
        ],

        Osgiliath_Ithilien: [
            ['Warrior of Minas Tirith', [], 'Osgiliath Veteran'],
            ['Ranger of Gondor', [], 'Ranger of Ithilien']
        ],

        Fiefdoms: [
            ['Man-at-arms of Dol Amroth', [], 'Knight of Dol Amroth'],
            ['Knight of Dol Amroth', [], 'Knight of Dol Amroth', ['Armoured Horse']]
        ],

        Fornost: [
            ['Warrior of Minas Tirith', [], 'Knight of Minas Tirith']
        ],

        Arnor: [
            ['Warrior of Arnor', [], 'Knight of Arnor']
        ],

        Rohan: [
            ['Warrior of Rohan', [], 'Rider of Rohan'],
            ['Warrior of Rohan', ['Shield'], 'Rohan Royal Guard'],
            ['Warrior of Rohan', ['Bow'], 'Rohan Outrider'],
            ['Rohan Royal Guard', [], 'Rohan Royal Guard', ['Horse']],
            ['Rohan Outrider', [], 'Rohan Outrider', ['Horse']]
        ],

        Helms_Deep: [
            ['Warrior of Rohan', ['Bow'], 'Helminga with Bow'],
            ['Warrior of Rohan', ['Shield'], 'Helminga with Shield'],
            ['Warrior of Rohan', ['Shield', 'Throwing Spear'], 'Helminga with Shield and Throwing Spear']
        ],

        Paths_of_the_Druadan: [
            ['Warrior of Rohan', [], 'Rider of Rohan'],
            ['Rohan Outrider', [], 'Rohan Outrider', ['Horse']]
        ],

        Erebor_Dale: [
            ['Warrior of Erebor', [], 'Grimhammer']
        ],

        Defenders_of_the_North: [
            ['Warrior of Dale', ['Shield', 'Spear'], 'Knight of Dale']
        ],

        Lothorien: [
            ['Lothlorien Warrior', [], 'Galadhrim Warrior'],
            ['Lothlorien Warrior', ['Wood Elf Spear'], 'Galadhrim Warrior Elven Spear (Elf Only)'],
            ['Galadhrim Warrior', [], 'Lorien Guard']
        ],

        Halls_of_Thranduil: [
            ['Mirkwood Elf', ['Shield'], 'Palace Guard with Shield'],
            ['Mirkwood Elf', ['Elven Glaive'], 'Mirkwood Cavalry'],
            ['Mirkwood Elf', ['Elf Bow'], 'Mirkwood Ranger']
        ],

        Durins_Folk: [
            ['Dwarf Warrior', ['Shield'], 'Khazâd Guard'],
            ['Dwarf Warrior', ['2H Weapon'], 'Khazâd Guard'],
            ['Dwarf Warrior', ['Dwarf Bow'], 'Dwarf Ranger with Dwarf Longbow']
        ],

        Lake_Town: [
            ['Lake-town Militia', [], 'Lake-town Guard']
        ],

        Shire: [
            ['Hobbit Militia', [], 'Battlin’ Brandybuck'],
            ['Hobbit Archer', [], 'Tookish Hunter']
        ],

        Mordor: [
            ['Mordor Orc', [], 'Morannon Orc'],
            ['Mordor Orc', ['Orc Bow'], 'Orc Tracker'],
            ['Mordor Uruk-hai', [], 'Black Guard of Barad-dûr']
        ],

        Cirith_Ungol: [
            ['Mordor Orc', ['Orc Bow'], 'Orc Tracker']
        ],

        Minas_Morgul: [
            ['Black Númenórean', [], 'Black Númenórean Knight'],
            ['Mordor Orc', ['Orc Bow'], 'Orc Tracker']
        ],

        Angmar_Carn_Dum: [
            ['Angmar Orc Warrior', [], 'Angmar Warg Rider'],
            ['Wild Warg', [], 'Fell Warg']
        ],

        Burning_of_the_Westfold: [
            ['Wildman of Dunland', [], 'Dunlending Warrior'],
            ['Wildman of Dunland', [], 'Dunlending Warrior with Shield']
        ],

        Muster_of_Isengard: [
            ['Uruk-hai Scout', [], 'Uruk-hai Warrior with Pike'],
            ['Uruk-hai Scout', ['Shield'], 'Uruk-hai Warrior with Shield'],
            ['Uruk-hai Scout', ['Uruk-hai Bow'], 'Uruk-hai Warrior with Crossbow']
        ],

        Wolves_of_Isengard: [
            ['Isengard Warg', [], 'Isengard Warg Rider']
        ],

        Hill_Tribes_of_Dunland: [
            ['Hill Tribesman', [], 'Dunlending Warrior with Shield'],
            ['Hill Tribesman', [], 'Dunlending Warrior']
        ],

        Sharkeys_Rogues: [
            ['Ruffian', [], 'Hill Tribesman'],
            ['Hill Tribesman', [], 'Rohirrim Traitor'],
            ['Hill Tribesman', ['Spear'], 'Rohirrim Traitor with Shield and throwing spears'],
            ['Hill Tribesman', [], 'Rohirrim Traitor with Shield']
        ],

        Moria: [
            ['Moria Goblin Warrior', [], 'Moria Blackshield'],
            ['Moria Goblin Warrior', [], 'Moria Goblin Prowler']
        ],

        Mirkwood: [
            ['Moria Goblin Warrior', [], 'Moria Goblin Prowler'],
            ['Mordor Orc', ['Orc Bow'], 'Orc Tracker'],
            ['Wild Warg', [], 'Fell Warg']
        ],

        Harad: [
            ['Haradrim Warrior', [], 'Haradrim Raider'],
            ['Haradrim Warrior', ['Spear'], 'Haradrim Raider with Warspear'],
            ['Serpent Guard', [], 'Serpent Rider']
        ],

        City_of_Umbar: [
            ['Corsair of Umbar', ['Bow'], 'Corsair Crossbowman']
        ],

        Easterlings: [
            ['Easterling Warrior', [], 'Black Dragon Warrior']
        ],

        Grand_Army_of_the_South: [
            ['Khandish Warrior', [], 'Khandish Horseman'],
            ['Haradrim Warrior', [], 'Haradrim Raider'],
            ['Haradrim Warrior', ['Spear'], 'Haradrim Raider with Warspear']
        ],

        Dol_Goldur: [
            ['Hunter Orc', [], 'Hunter Orc Warg Rider'],
            ['Fell Warg', [], 'Hunter Orc Warg Rider']
        ],

        Goblin_town: [
            ['Goblin Warrior', [], 'Goblin Mercenary']
        ]

    };

})();

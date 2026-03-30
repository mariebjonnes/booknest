const COVER_MAP = {
    'A Christmas Carol': 'AChristmasCarol.jpg',
    'Adventures of Huckleberry Finn': 'AdventuresofHuckleberryFinn.jpg',
    'Candide': 'Candide.jpg',
    'Crime and Punishment': 'CrimeandPunishment.jpg',
    'Great Expectations': 'GreatExpectations.jpg',
    "Gulliver's Travels": 'GulliversTravels.jpg',
    'Jane Eyre': 'JaneEyre.jpg',
    'Little Women': 'LittleWomen.jpg',
    'Metamorphoses': 'Metamorphoses.jpg',
    'Sense and Sensibility': 'SenseandSensibility.jpg',
    'The Adventures of Tom Sawyer': "TheAdventuresofTomSawyer'.jpg",
    'The Count of Monte Cristo': 'TheCountofMonteCristo.jpg',
    'The Importance of Being Earnest': 'TheImportanceofBeingEarnest.jpg',
    'The Metamorphosis': 'TheMetamorphosis.jpg',
    'The Picture of Dorian Gray': 'ThePictureofDorianGray.jpg',
    'The Prince': 'ThePrince.jpg',
    'The Republic': 'TheRepublic.jpg',
    'The Wonderful Wizard of Oz': 'TheWonderfulWizardofOz.jpg',
    'The Yellow Wallpaper': 'TheYellowWallpaper.jpg',
    'Ulysses': 'Ulysses.jpg',
    'War and Peace': 'WarandPeace.jpg',
    'Wuthering Heights': 'WutheringHeights.jpg',
    "Alice's Adventures in Wonderland": 'aliceinwonderland.jpg',
    'Alice in Wonderland': 'aliceinwonderland.jpg',
    'A Tale of Two Cities': 'ataleoftwocities.jpg',
    'Dracula': 'dracula.jpg',
    'Emma': 'emma.jpg',
    'Frankenstein': 'frankenstein.jpg',
    'Frankenstein; Or, The Modern Prometheus': 'frankenstein.jpg',
    'Moby Dick': 'mobydick.jpg',
    'Moby-Dick; or, The Whale': 'mobydick.jpg',
    'Moby Dick; or, The Whale': 'mobydick.jpg',
    'Pride and Prejudice': 'prideandpredjudice.jpg',
    'The Adventures of Sherlock Holmes': 'theadventuresofsherlockholmes.jpg',
}

function getCoverUrl(title) {
    const file = COVER_MAP[title]
    if (file) return `/src/img/covers/${file}`
    return ''
}

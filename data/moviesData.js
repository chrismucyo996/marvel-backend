// data/moviesData.js - Complete with working YouTube trailers
const movies = [
    // ============================================
    // PHASE 1
    // ============================================
    { 
        id: 1, 
        title: "Iron Man", 
        year: 2008, 
        phase: "phase1", 
        director: "Jon Favreau", 
        description: "Tony Stark builds a suit of armor to escape captivity and becomes the Invincible Iron Man.", 
        poster: "/images/ironman.jpg", 
        videoUrl: "8ugaeA-nMTc",
        tags: ["Action", "Origin", "Solo"] 
    },
    { 
        id: 2, 
        title: "The Incredible Hulk", 
        year: 2008, 
        phase: "phase1", 
        director: "Louis Leterrier", 
        description: "Bruce Banner must avoid the military while dealing with his rage-fueled alter ego, the Hulk.", 
        poster: "/images/incredible hulk.jpg", 
        videoUrl: "xbqNb2PFKKA",
        tags: ["Action", "Solo", "Scientist"] 
    },
    { 
        id: 3, 
        title: "Iron Man 2", 
        year: 2010, 
        phase: "phase1", 
        director: "Jon Favreau", 
        description: "Tony Stark faces pressure from the government and a new enemy with a vendetta.", 
        poster: "/images/ironman2.jpg", 
        videoUrl: "Booh8317x6k",
        tags: ["Action", "Sequel", "Technology"] 
    },
    { 
        id: 4, 
        title: "Thor", 
        year: 2011, 
        phase: "phase1", 
        director: "Kenneth Branagh", 
        description: "The mighty Thor is cast out of Asgard to Earth, where he learns humility.", 
        poster: "/images/thor1.jpg", 
        videoUrl: "JOddp-nlNvQ",
        tags: ["Action", "Fantasy", "Mythology"] 
    },
    { 
        id: 5, 
        title: "Captain America: The First Avenger", 
        year: 2011, 
        phase: "phase1", 
        director: "Joe Johnston", 
        description: "Steve Rogers transforms from a weak soldier into Captain America during WWII.", 
        poster: "/images/captain1.jpg", 
        videoUrl: "W4DlMggBPvc",
        tags: ["Action", "Origin", "War"] 
    },
    { 
        id: 6, 
        title: "The Avengers", 
        year: 2012, 
        phase: "phase1", 
        director: "Joss Whedon", 
        description: "Earth's mightiest heroes must come together to stop Loki and his alien army.", 
        poster: "/images/avengers.jpg", 
        videoUrl: "eOrNdBpGMv8",
        tags: ["Action", "Team-up", "Epic"] 
    },
    
    // ============================================
    // PHASE 2
    // ============================================
    { 
        id: 7, 
        title: "Iron Man 3", 
        year: 2013, 
        phase: "phase2", 
        director: "Shane Black", 
        description: "Tony Stark faces a terrorist called the Mandarin while dealing with PTSD.", 
        poster: "/images/iron man.jpg", 
        videoUrl: "2CbSqZjvtbk",
        tags: ["Action", "Sequel", "Technology"] 
    },
    { 
        id: 8, 
        title: "Thor: The Dark World", 
        year: 2013, 
        phase: "phase2", 
        director: "Alan Taylor", 
        description: "Thor must save the Nine Realms from the dark elves led by Malekith.", 
        poster: "/images/thor2.jpg", 
        videoUrl: "npvJ9FTgZbM",
        tags: ["Action", "Fantasy", "Sequel"] 
    },
    { 
        id: 9, 
        title: "Captain America: The Winter Soldier", 
        year: 2014, 
        phase: "phase2", 
        director: "Russo Brothers", 
        description: "Steve Rogers uncovers a conspiracy within S.H.I.E.L.D. while facing the Winter Soldier.", 
        poster: "/images/captain2.jpg", 
        videoUrl: "7SlILk2WMTI",
        tags: ["Action", "Thriller", "Conspiracy"] 
    },
    { 
        id: 10, 
        title: "Guardians of the Galaxy", 
        year: 2014, 
        phase: "phase2", 
        director: "James Gunn", 
        description: "A group of intergalactic misfits must save the galaxy from Ronan.", 
        poster: "/images/guardians.jpg", 
        videoUrl: "d96cjJhvlMA",
        tags: ["Action", "Comedy", "Space"] 
    },
    { 
        id: 11, 
        title: "Avengers: Age of Ultron", 
        year: 2015, 
        phase: "phase2", 
        director: "Joss Whedon", 
        description: "Tony Stark creates Ultron, an AI that decides humanity must be destroyed.", 
        poster: "/images/avengers2.jpg", 
        videoUrl: "tmeOjFno6Do",
        tags: ["Action", "Team-up", "AI"] 
    },
    { 
        id: 12, 
        title: "Ant-Man", 
        year: 2015, 
        phase: "phase2", 
        director: "Peyton Reed", 
        description: "Scott Lang uses a suit that shrinks in size but increases in strength.", 
        poster: "/images/antman2.jpg", 
        videoUrl: "pWdKf3MneyI",
        tags: ["Action", "Comedy", "Heist"] 
    },
    
    // ============================================
    // PHASE 3
    // ============================================
    { 
        id: 13, 
        title: "Captain America: Civil War", 
        year: 2016, 
        phase: "phase3", 
        director: "Russo Brothers", 
        description: "The Avengers split into factions over government oversight.", 
        poster: "/images/captain3.5.jpg", 
        videoUrl: "dKrVegVI0Us",
        tags: ["Action", "Team-up", "Conflict"] 
    },
    { 
        id: 14, 
        title: "Doctor Strange", 
        year: 2016, 
        phase: "phase3", 
        director: "Scott Derrickson", 
        description: "A surgeon learns the mystic arts from the Ancient One.", 
        poster: "/images/docter strange.png", 
        videoUrl: "Lt-U_t2pUHI",
        tags: ["Action", "Magic", "Origin"] 
    },
    { 
        id: 15, 
        title: "Guardians of the Galaxy Vol. 2", 
        year: 2017, 
        phase: "phase3", 
        director: "James Gunn", 
        description: "The Guardians unravel the mystery of Peter Quill's parentage.", 
        poster: "/images/guardians2.jpg", 
        videoUrl: "dW1BIid8Osg",
        tags: ["Action", "Comedy", "Family"] 
    },
    { 
        id: 16, 
        title: "Spider-Man: Homecoming", 
        year: 2017, 
        phase: "phase3", 
        director: "Jon Watts", 
        description: "Peter Parker balances high school life with being Spider-Man.", 
        poster: "/images/spiderman1.jpg", 
        videoUrl: "39udgGPptmY",
        tags: ["Action", "Teen", "Solo"] 
    },
    { 
        id: 17, 
        title: "Thor: Ragnarok", 
        year: 2017, 
        phase: "phase3", 
        director: "Taika Waititi", 
        description: "Thor must escape the planet Sakaar and save Asgard from Hela.", 
        poster: "/images/thor2.jpg", 
        videoUrl: "ue80QwXMRHg",
        tags: ["Action", "Comedy", "Cosmic"] 
    },
    { 
        id: 18, 
        title: "Black Panther", 
        year: 2018, 
        phase: "phase3", 
        director: "Ryan Coogler", 
        description: "T'Challa returns home as king of Wakanda but faces challenges to his throne.", 
        poster: "/images/black panther.png", 
        videoUrl: "xjDjIWPwcPU",
        tags: ["Action", "Cultural", "Solo"] 
    },
    { 
        id: 19, 
        title: "Avengers: Infinity War", 
        year: 2018, 
        phase: "phase3", 
        director: "Russo Brothers", 
        description: "The Avengers must stop Thanos from collecting all Infinity Stones.", 
        poster: "/images/avengers infinity war.jpg", 
        videoUrl: "6ZfuNTqbHE8",
        tags: ["Action", "Epic", "Crossover"] 
    },
    { 
        id: 20, 
        title: "Ant-Man and The Wasp", 
        year: 2018, 
        phase: "phase3", 
        director: "Peyton Reed", 
        description: "Scott Lang teams up with Hope van Dyne as The Wasp.", 
        poster: "/images/antman2.jpg", 
        videoUrl: "8_rTIAOohas",
        tags: ["Action", "Comedy", "Sequel"] 
    },
    { 
        id: 21, 
        title: "Captain Marvel", 
        year: 2019, 
        phase: "phase3", 
        director: "Anna Boden", 
        description: "Carol Danvers becomes one of the universe's most powerful heroes.", 
        poster: "/images/captain marvel.jpg", 
        videoUrl: "Z1BCujX3pw8",
        tags: ["Action", "Origin", "Space"] 
    },
    { 
        id: 22, 
        title: "Avengers: Endgame", 
        year: 2019, 
        phase: "phase3", 
        director: "Russo Brothers", 
        description: "The Avengers assemble for one final mission to undo Thanos' actions.", 
        poster: "/images/avengers endgame.jpg", 
        videoUrl: "TcMBFSGVi1c",
        tags: ["Action", "Epic", "Finale"] 
    },
    { 
        id: 23, 
        title: "Spider-Man: Far From Home", 
        year: 2019, 
        phase: "phase3", 
        director: "Jon Watts", 
        description: "Peter Parker goes on a European vacation but faces elemental threats.", 
        poster: "/images/spider man2.jpg", 
        videoUrl: "Nt9L1jCKGnE",
        tags: ["Action", "Teen", "Travel"] 
    },
    
    // ============================================
    // PHASE 4
    // ============================================
    { 
        id: 24, 
        title: "Black Widow", 
        year: 2021, 
        phase: "phase4", 
        director: "Cate Shortland", 
        description: "Natasha Romanoff confronts her past and faces the villain Taskmaster.", 
        poster: "/images/black widow.jpg", 
        videoUrl: "ybji16u608U",
        tags: ["Action", "Spy", "Prequel"] 
    },
    { 
        id: 25, 
        title: "Shang-Chi", 
        year: 2021, 
        phase: "phase4", 
        director: "Destin Cretton", 
        description: "Shang-Chi must confront his past when he's drawn into the Ten Rings organization.", 
        poster: "/images/shangchi.jpg", 
        videoUrl: "8YjFbMbfXaQ",
        tags: ["Action", "Martial Arts", "Origin"] 
    },
    { 
        id: 26, 
        title: "Eternals", 
        year: 2021, 
        phase: "phase4", 
        director: "Chloé Zhao", 
        description: "Ancient aliens must protect Earth from their evil counterparts, the Deviants.", 
        poster: "/images/eternals.jpg", 
        videoUrl: "0WVDKZJkGlY",
        tags: ["Action", "Mythology", "Cosmic"] 
    },
    { 
        id: 27, 
        title: "Spider-Man: No Way Home", 
        year: 2021, 
        phase: "phase4", 
        director: "Jon Watts", 
        description: "Peter Parker's secret identity is revealed, leading to multiversal chaos.", 
        poster: "/images/spiderman3.jpg", 
        videoUrl: "JfVOs4VSpmA",
        tags: ["Action", "Multiverse", "Crossover"] 
    },
    { 
        id: 28, 
        title: "Doctor Strange in the Multiverse of Madness", 
        year: 2022, 
        phase: "phase4", 
        director: "Sam Raimi", 
        description: "Doctor Strange explores the multiverse with America Chavez.", 
        poster: "/images/docter strange.png", 
        videoUrl: "aWzlQ2N6qqg",
        tags: ["Action", "Horror", "Multiverse"] 
    },
    { 
        id: 29, 
        title: "Thor: Love and Thunder", 
        year: 2022, 
        phase: "phase4", 
        director: "Taika Waititi", 
        description: "Thor teams up with Jane Foster, who becomes The Mighty Thor.", 
        poster: "/images/thor2.jpg", 
        videoUrl: "Go8nTmfrQd8",
        tags: ["Action", "Comedy", "Romance"] 
    },
    { 
        id: 30, 
        title: "Black Panther: Wakanda Forever", 
        year: 2022, 
        phase: "phase4", 
        director: "Ryan Coogler", 
        description: "Wakanda fights to protect their nation from intervening world powers.", 
        poster: "/images/black panther.png", 
        videoUrl: "_Z3QKkl1WyM",
        tags: ["Action", "Tribute", "War"] 
    },
    
    // ============================================
    // PHASE 5
    // ============================================
    { 
        id: 31, 
        title: "Ant-Man and The Wasp: Quantumania", 
        year: 2023, 
        phase: "phase5", 
        director: "Peyton Reed", 
        description: "Scott Lang and Hope van Dyne explore the Quantum Realm.", 
        poster: "/images/antman2.jpg", 
        videoUrl: "5WfTEZJnv_8",
        tags: ["Action", "Comedy", "Sci-Fi"] 
    },
    { 
        id: 32, 
        title: "Guardians of the Galaxy Vol. 3", 
        year: 2023, 
        phase: "phase5", 
        director: "James Gunn", 
        description: "The Guardians embark on a mission to protect Rocket's past.", 
        poster: "/images/guardians3.jpg", 
        videoUrl: "u3V5KDHRQvk",
        tags: ["Action", "Comedy", "Space"] 
    },
    { 
        id: 33, 
        title: "The Marvels", 
        year: 2023, 
        phase: "phase5", 
        director: "Nia DaCosta", 
        description: "Carol Danvers, Monica Rambeau, and Kamala Khan team up.", 
        poster: "/images/the marvels.jpg", 
        videoUrl: "wS_qbDztgVY",
        tags: ["Action", "Team-up", "Space"] 
    },
    { 
        id: 34, 
        title: "Deadpool & Wolverine", 
        year: 2024, 
        phase: "phase5", 
        director: "Shawn Levy", 
        description: "Deadpool joins the MCU with Wolverine.", 
        poster: "/images/deadpool3.jpg", 
        videoUrl: "73_1biulkYk",
        tags: ["Action", "Comedy", "R-Rated"] 
    },
    { 
        id: 35, 
        title: "Captain America: Brave New World", 
        year: 2025, 
        phase: "phase5", 
        director: "Julius Onah", 
        description: "Sam Wilson takes on his first mission as Captain America.", 
        poster: "/images/captain4.jpg", 
        videoUrl: "ydbOVGPRjW0",
        tags: ["Action", "Political", "Solo"] 
    }
];

module.exports = movies;
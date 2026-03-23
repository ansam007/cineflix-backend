require("dotenv").config();
const mongoose = require("mongoose");
const Plan = require("./models/Plan");
const Content = require("./models/Content");

// 1. We write the exact data we want to inject
const plansData = [
  { name: "Basic", price: 199, resolution: "720p", devices: 1 },
  { name: "Standard", price: 499, resolution: "1080p", devices: 2 },
  { name: "Premium", price: 649, resolution: "4K", devices: 4 },
];

const contentData = [
  // ================= ACTION =================

  {
    title: "John Wick: Chapter 4",
    description:
      "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe.",
    videoUrl: "https://www.youtube.com/embed/qEVUtrk8_B4",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg",
    genre: "Action",
  },
  {
    title: "Mad Max: Fury Road",
    description:
      "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max.",
    videoUrl: "https://www.youtube.com/embed/hEJnMQG9ev8",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    genre: "Action",
  },
  {
    title: "The Dark Knight",
    description:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    videoUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    genre: "Action",
  },
  {
    title: "Gladiator",
    description:
      "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
    videoUrl: "https://www.youtube.com/embed/owK1qxDselE",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/wGTuP1QeLPP2ovXMT9FgzV4pgOs.jpg",
    genre: "Action",
  },
  {
    title: "Avengers: Infinity War",
    description:
      "The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation and ruin puts an end to the universe.",
    videoUrl: "https://www.youtube.com/embed/6ZfuNTqbHE8",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    genre: "Action",
  },

  // ================= SCI-FI =================
  {
    title: "Interstellar",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival as Earth's resources are slowly depleted.",
    videoUrl: "https://www.youtube.com/embed/zSWdZVtXT7E",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
    genre: "Sci-Fi",
  },
  {
    title: "Dune: Part One",
    description:
      "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions of a dark future.",
    videoUrl: "https://www.youtube.com/embed/n9xhJrPXop4",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/lr3cYNDlJcpT1EWzFH42aSIvkab.jpg",
    genre: "Sci-Fi",
  },
  {
    title: "The Matrix",
    description:
      "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    videoUrl: "https://www.youtube.com/embed/vKQi3bBA1y8",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    genre: "Sci-Fi",
  },
  {
    title: "Blade Runner 2049",
    description:
      "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
    videoUrl: "https://www.youtube.com/embed/gCcx85zbxz4",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    genre: "Sci-Fi",
  },
  {
    title: "Inception",
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    videoUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    genre: "Sci-Fi",
  },

  // ================= DRAMA =================
  {
    title: "Oppenheimer",
    description:
      "The story of American scientist, J. Robert Oppenheimer, and his role in the development of the atomic bomb during World War II.",
    videoUrl: "https://www.youtube.com/embed/uYPbbksJxIg",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    genre: "Drama",
  },
  {
    title: "The Godfather",
    description:
      "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.",
    videoUrl: "https://www.youtube.com/embed/UaVTIH8mujA",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    genre: "Drama",
  },
  {
    title: "Fight Club",
    description:
      "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
    videoUrl: "https://www.youtube.com/embed/qtRKdVHc-cE",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    genre: "Drama",
  },
  {
    title: "Killers of the Flower Moon",
    description:
      "When oil is discovered in 1920s Oklahoma under Osage Nation land, the Osage people are murdered one by one—until the FBI steps in to unravel the mystery.",
    videoUrl: "https://www.youtube.com/embed/EP34Yoxs3FQ",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/1X7vow16X7CnCoexXh4H4F2yDJv.jpg",
    genre: "Drama",
  },
  {
    title: "Joker",
    description:
      "During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City while becoming an infamous psychopathic crime figure.",
    videoUrl: "https://www.youtube.com/embed/zAGVQLHvwOY",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    genre: "Drama",
  },

  // ================= THRILLER / HORROR =================
  {
    title: "Se7en",
    description:
      "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.",
    videoUrl: "https://www.youtube.com/embed/znmZoVkCjpI",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/6yoghtyTpznpBik8EngEmJskVUO.jpg",
    genre: "Thriller",
  },
  {
    title: "Get Out",
    description:
      "Chris and his girlfriend Rose go upstate to visit her parents for the weekend. At first, Chris reads the family's overly accommodating behavior as nervous attempts to deal with their daughter's interracial relationship, but as the weekend progresses, a series of increasingly disturbing discoveries lead him to a truth that he never could have imagined.",
    videoUrl: "https://www.youtube.com/embed/DzfpyUB60YY",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/mE24wUCfjK8AoBBjaMjho7Rczr7.jpg",
    genre: "Thriller",
  },
  {
    title: "A Quiet Place",
    description:
      "A family is forced to live in silence while hiding from creatures that hunt by sound.",
    videoUrl: "https://www.youtube.com/embed/WR7cc5t7tv8",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/5O2HfZALjxOyUb0qYzDOHSxxeQL.jpg",
    genre: "Thriller",
  },
  {
    title: "Prisoners",
    description:
      "When Keller Dover's daughter and her friend go missing, he takes matters into his own hands as the police pursue multiple leads and the pressure mounts.",
    videoUrl: "https://www.youtube.com/embed/bpXfcTF6iVk",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/jsS3a3ep2KyBVmmiwaz3LvK49b1.jpg",
    genre: "Thriller",
  },
  {
    title: "The Shining",
    description:
      "A family heads to an isolated hotel for the winter where a sinister presence influences the father into violence, while his psychic son sees horrific forebodings from both past and future.",
    videoUrl: "https://www.youtube.com/embed/S014oGZiSdI",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    genre: "Thriller",
  },

  // ================= COMEDY =================
  {
    title: "The Wolf of Wall Street",
    description:
      "A New York stockbroker refuses to cooperate in a large securities fraud case involving corruption on Wall Street, corporate banking world and mob infiltration.",
    videoUrl: "https://www.youtube.com/embed/iszwuX1AK6A",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/kW9LmvYHAaS9iA0tHmZVq8hQYoq.jpg",
    genre: "Comedy",
  },
  {
    title: "Superbad",
    description:
      "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.",
    videoUrl: "https://www.youtube.com/embed/4eaZ_48ZYIQ",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/8fIgsHFQtg47xxN7SBwZkg0tZJn.jpg",
    genre: "Comedy",
  },
  {
    title: "The Hangover",
    description:
      "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing. They make their way around the city in order to find their friend before his wedding.",
    videoUrl: "https://www.youtube.com/embed/tcdUhdOlz9M",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/A0uS9rHR56FeBtpjVki16M5xxSW.jpg",
    genre: "Comedy",
  },
  {
    title: "Step Brothers",
    description:
      "Two aimless middle-aged losers still living at home are forced against their will to become roommates when their parents marry.",
    videoUrl: "https://www.youtube.com/embed/CewglxElBK0",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/nvggBbEraUTAVR6ffP3AaBUWSHs.jpg",
    genre: "Comedy",
  },
  {
    title: "Deadpool",
    description:
      "A former Special Forces operative turned mercenary is subjected to a rogue experiment that leaves him with accelerated healing powers, adopting the alter ego Deadpool.",
    videoUrl: "https://www.youtube.com/embed/ONHBaC-pfsk",
    thumbnailUrl:
      "https://image.tmdb.org/t/p/original/fSRb7vyIP8rQpL0I47P3qUsEKX3.jpg",
    genre: "Comedy",
  },
];

// 2. The Engine that does the heavy lifting
const seedDatabase = async () => {
  try {
    // Connect to the Vault
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to Vault for seeding...");

    // Wipe any old data so we don't get duplicates
    await Plan.deleteMany();
    await Content.deleteMany();
    console.log("🧹 Old data wiped clean.");

    // Inject the new data
    await Plan.insertMany(plansData);
    await Content.insertMany(contentData);
    console.log("🌱 Data successfully seeded!");

    // Close the door and leave
    mongoose.connection.close();
    console.log("🚪 Vault closed. Seed complete.");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
};

// 3. Turn the engine on
seedDatabase();

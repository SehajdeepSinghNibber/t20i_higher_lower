import { CricketPlayer } from "../types/cricket";
import { GameItem } from "../types/game";
import gayleStrom from "../images/Gayle_Strom.png";

export const rawPlayers: CricketPlayer[] = [
  {
    id: "virat-kohli",
    name: "Virat Kohli",
    team: "India",
    funFact: "Holds the record for most centuries in IPL chases with 8 tons.",
    ipl: {
      image: "https://images.indianexpress.com/2024/05/Virat-Kohli-RCB.jpg",
      highestScore: 113,
      formattedScore: "113",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170661/virat-kohli.jpg",
      highestScore: 122,
      formattedScore: "122*",
    },
  },
  {
    id: "rohit-sharma",
    name: "Rohit Sharma",
    team: "India",
    funFact: "Only player to win the IPL title as captain and player in the same season (2013).",
    ipl: {
      image: "https://images.news18.com/ibnlive/uploads/2023/04/rohit-sharma-mi-ipl-2023.jpg",
      highestScore: 109,
      formattedScore: "109*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170658/rohit-sharma.jpg",
      highestScore: 121,
      formattedScore: "121*",
    },
  },
  {
    id: "shubman-gill",
    name: "Shubman Gill",
    team: "India",
    funFact: "Became the youngest Indian to score a T20I century at 23 years old.",
    ipl: {
      image: "https://sportzpoint.com/wp-content/uploads/2023/05/Shubman-Gill-Centuries-in-IPL-2023.jpg",
      highestScore: 129,
      formattedScore: "129",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170984/shubman-gill.jpg",
      highestScore: 126,
      formattedScore: "126*",
    },
  },
  {
    id: "ms-dhoni",
    name: "MS Dhoni",
    team: "India",
    funFact: "Only captain to win all three ICC trophies: T20 World Cup, ODI World Cup, and Champions Trophy.",
    ipl: {
      image: "https://upload.wikimedia.org/wikipedia/commons/b/b8/MS_Dhoni_CSK.jpg",
      highestScore: 84,
      formattedScore: "84*",
    },
    t20i: {
      image: "https://upload.wikimedia.org/wikipedia/commons/7/70/MS_Dhoni_at_the_JSCA_International_Stadium.jpg",
      highestScore: 56,
      formattedScore: "56",
    },
  },
  {
    id: "ab-de-villiers",
    name: "AB de Villiers",
    team: "South Africa",
    funFact: "Holds the record for fastest ODI century off just 31 balls.",
    ipl: {
      image: "https://upload.wikimedia.org/wikipedia/commons/7/7a/AB_de_Villiers_at_IPL_2015.jpg",
      highestScore: 133,
      formattedScore: "133*",
    },
    t20i: {
      image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/AB_de_Villiers_2015.jpg",
      highestScore: 79,
      formattedScore: "79*",
    },
  },
  {
    id: "chris-gayle",
    name: "Chris Gayle",
    team: "West Indies",
    funFact: "Only player to score a century in the first over of a T20I match.",
    ipl: {
      image: gayleStrom.src,
      highestScore: 175,
      formattedScore: "175*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170660/chris-gayle.jpg",
      highestScore: 117,
      formattedScore: "117",
    },
  },
  {
    id: "priyansh-arya",
    name: "Priyansh Arya",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c571761/priyansh-arya.jpg",
      highestScore: 103,
      formattedScore: "103",
    }
  },
  {
    id: "prabhsimran-singh",
    name: "Prabhsimran Singh",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183422/prabhsimran-singh.jpg",
      highestScore: 103,
      formattedScore: "103",
    },
  },
  {
    id: "nehal-wadera",
    name: "Nehal Wadhera",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c291244/nehal-wadhera.jpg",
      highestScore: 70,
      formattedScore: "70",
    },
  },
  {
    id: "sai-sudharsan",
    name: "Sai Sudharsan",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289566/sai-sudharsan.jpg",
      highestScore: 108,
      formattedScore: "108*",
    },
  },
  {
    id: "ms-dhoni",
    name: "MS Dhoni",
    ipl: {
      image: "https://upload.wikimedia.org/wikipedia/commons/b/b8/MS_Dhoni_CSK.jpg",
      highestScore: 84,
      formattedScore: "84*",
    },
    t20i: {
      image: "https://upload.wikimedia.org/wikipedia/commons/7/70/MS_Dhoni_at_the_JSCA_International_Stadium.jpg",
      highestScore: 56,
      formattedScore: "56",
    },
  },
  {
    id: "ab-de-villiers",
    name: "AB de Villiers",
    ipl: {
      image: "https://upload.wikimedia.org/wikipedia/commons/7/7a/AB_de_Villiers_at_IPL_2015.jpg",
      highestScore: 133,
      formattedScore: "133*",
    },
    t20i: {
      image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/AB_de_Villiers_2015.jpg",
      highestScore: 79,
      formattedScore: "79*",
    },
  },
  {
    id: "chris-gayle",
    name: "Chris Gayle",
    ipl: {
      image: gayleStrom.src,
      highestScore: 175,
      formattedScore: "175*",
    },
    t20i: {
      image: gayleStrom.src,
      highestScore: 117,
      formattedScore: "117",
    },
  },
  {
    id: "suryakumar-yadav",
    name: "Suryakumar Yadav",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171031/suryakumar-yadav.jpg",
      highestScore: 103,
      formattedScore: "103*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171031/suryakumar-yadav.jpg",
      highestScore: 117,
      formattedScore: "117",
    },
  },
  {
    id: "hardik-pandya",
    name: "Hardik Pandya",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170666/hardik-pandya.jpg",
      highestScore: 91,
      formattedScore: "91",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170666/hardik-pandya.jpg",
      highestScore: 71,
      formattedScore: "71*",
    },
  },
  {
    id: "yashasvi-jaiswal",
    name: "Yashasvi Jaiswal",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289569/yashasvi-jaiswal.jpg",
      highestScore: 124,
      formattedScore: "124",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289569/yashasvi-jaiswal.jpg",
      highestScore: 100,
      formattedScore: "100",
    },
  },
  {
    id: "kl-rahul",
    name: "KL Rahul",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170663/kl-rahul.jpg",
      highestScore: 152,
      formattedScore: "152*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170663/kl-rahul.jpg",
      highestScore: 110,
      formattedScore: "110*",
    },
  },
  {
    id: "rishabh-pant",
    name: "Rishabh Pant",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171010/rishabh-pant.jpg",
      highestScore: 128,
      formattedScore: "128*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171010/rishabh-pant.jpg",
      highestScore: 69,
      formattedScore: "69*",
    },
  },
  {
    id: "sanju-samson",
    name: "Sanju Samson",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171020/sanju-samson.jpg",
      highestScore: 119,
      formattedScore: "119",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171020/sanju-samson.jpg",
      highestScore: 111,
      formattedScore: "111",
    },
  },
  {
    id: "ruturaj-gaikwad",
    name: "Ruturaj Gaikwad",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183424/ruturaj-gaikwad.jpg",
      highestScore: 108,
      formattedScore: "108*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183424/ruturaj-gaikwad.jpg",
      highestScore: 123,
      formattedScore: "123*",
    },
  },
  {
    id: "shreyas-iyer",
    name: "Shreyas Iyer",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170997/shreyas-iyer.jpg",
      highestScore: 101,
      formattedScore: "101*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170997/shreyas-iyer.jpg",
      highestScore: 80,
      formattedScore: "80*",
    },
  },
  {
    id: "jasprit-bumrah",
    name: "Jasprit Bumrah",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170685/jasprit-bumrah.jpg",
      highestScore: 16,
      formattedScore: "16*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170685/jasprit-bumrah.jpg",
      highestScore: 16,
      formattedScore: "16*",
    },
  },
  {
    id: "ravindra-jadeja",
    name: "Ravindra Jadeja",
    ipl: {
      image: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Ravindra_Jadeja_IPL_2015.jpg",
      highestScore: 62,
      formattedScore: "62*",
    },
    t20i: {
      image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Ravindra_Jadeja_2018.jpg",
      highestScore: 46,
      formattedScore: "46*",
    },
  },
  {
    id: "yuvraj-singh",
    name: "Yuvraj Singh",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170664/yuvraj-singh.jpg",
      highestScore: 83,
      formattedScore: "83",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170664/yuvraj-singh.jpg",
      highestScore: 77,
      formattedScore: "77*",
    },
  },
  {
    id: "suresh-raina",
    name: "Suresh Raina",
    ipl: {
      image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Suresh_Raina_IPL_2011.jpg",
      highestScore: 100,
      formattedScore: "100*",
    },
    t20i: {
      image: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Suresh_Raina_2015.jpg",
      highestScore: 101,
      formattedScore: "101",
    },
  },
  {
    id: "ishan-kishan",
    name: "Ishan Kishan",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171015/ishan-kishan.jpg",
      highestScore: 106,
      formattedScore: "106",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171015/ishan-kishan.jpg",
      highestScore: 103,
      formattedScore: "103",
    },
  },
  {
    id: "prithvi-shaw",
    name: "Prithvi Shaw",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171004/prithvi-shaw.jpg",
      highestScore: 99,
      formattedScore: "99",
    },
  },
  {
    id: "david-warner",
    name: "David Warner",
    ipl: {
      image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/David_Warner_IPL_2015.jpg",
      highestScore: 126,
      formattedScore: "126",
    },
    t20i: {
      image: "https://upload.wikimedia.org/wikipedia/commons/4/41/David_Warner_2015.jpg",
      highestScore: 100,
      formattedScore: "100*",
    },
  },
  {
    id: "jos-buttler",
    name: "Jos Buttler",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170828/jos-buttler.jpg",
      highestScore: 124,
      formattedScore: "124",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170828/jos-buttler.jpg",
      highestScore: 101,
      formattedScore: "101*",
    },
  },
  {
    id: "glenn-maxwell",
    name: "Glenn Maxwell",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170631/glenn-maxwell.jpg",
      highestScore: 95,
      formattedScore: "95",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170631/glenn-maxwell.jpg",
      highestScore: 145,
      formattedScore: "145*",
    },
  },
  {
    id: "andre-russell",
    name: "Andre Russell",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170825/andre-russell.jpg",
      highestScore: 88,
      formattedScore: "88*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170825/andre-russell.jpg",
      highestScore: 71,
      formattedScore: "71",
    },
  },
  {
    id: "faf-du-plessis",
    name: "Faf du Plessis",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170639/faf-du-plessis.jpg",
      highestScore: 96,
      formattedScore: "96",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170639/faf-du-plessis.jpg",
      highestScore: 119,
      formattedScore: "119",
    },
  },
  {
    id: "quinton-de-kock",
    name: "Quinton de Kock",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170640/quinton-de-kock.jpg",
      highestScore: 140,
      formattedScore: "140*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170640/quinton-de-kock.jpg",
      highestScore: 100,
      formattedScore: "100",
    },
  },
  {
    id: "babar-azam",
    name: "Babar Azam",
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170642/babar-azam.jpg",
      highestScore: 122,
      formattedScore: "122",
    },
  },
  {
    id: "mohammad-rizwan",
    name: "Mohammad Rizwan",
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170947/mohammad-rizwan.jpg",
      highestScore: 104,
      formattedScore: "104*",
    },
  },
  {
    id: "kane-williamson",
    name: "Kane Williamson",
    ipl: {
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Kane_Williamson_IPL_2015.jpg",
      highestScore: 89,
      formattedScore: "89",
    },
    t20i: {
      image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Kane_Williamson_2015.jpg",
      highestScore: 95,
      formattedScore: "95",
    },
  },
  {
    id: "martin-guptill",
    name: "Martin Guptill",
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170757/martin-guptill.jpg",
      highestScore: 105,
      formattedScore: "105*",
    },
  },
  {
    id: "steve-smith",
    name: "Steve Smith",
    ipl: {
      image: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Steve_Smith_IPL_2015.jpg",
      highestScore: 101,
      formattedScore: "101",
    },
    t20i: {
      image: "https://upload.wikimedia.org/wikipedia/commons/2/23/Steve_Smith_2015.jpg",
      highestScore: 90,
      formattedScore: "90",
    },
  },
  {
    id: "travis-head",
    name: "Travis Head",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170625/travis-head.jpg",
      highestScore: 102,
      formattedScore: "102",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170625/travis-head.jpg",
      highestScore: 91,
      formattedScore: "91",
    },
  },
  {
    id: "nicholas-pooran",
    name: "Nicholas Pooran",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171018/nicholas-pooran.jpg",
      highestScore: 89,
      formattedScore: "89",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171018/nicholas-pooran.jpg",
      highestScore: 98,
      formattedScore: "98",
    },
  },
  {
    id: "alex-hales",
    name: "Alex Hales",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170829/alex-hales.jpg",
      highestScore: 45,
      formattedScore: "45",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170829/alex-hales.jpg",
      highestScore: 116,
      formattedScore: "116*",
    },
  },
  {
    id: "rinku-singh",
    name: "Rinku Singh",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183570/rinku-singh.jpg",
      highestScore: 67,
      formattedScore: "67*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183570/rinku-singh.jpg",
      highestScore: 69,
      formattedScore: "69*",
    },
  },
  {
    id: "tilak-varma",
    name: "Tilak Varma",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289570/tilak-varma.jpg",
      highestScore: 101,
      formattedScore: "101*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289570/tilak-varma.jpg",
      highestScore: 120,
      formattedScore: "120*",
    },
  },
  {
    id: "abhishek-sharma",
    name: "Abhishek Sharma",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226468/abhishek-sharma.jpg",
      highestScore: 141,
      formattedScore: "141",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226468/abhishek-sharma.jpg",
      highestScore: 135,
      formattedScore: "135",
    },
  },
  {
    id: "rajat-patidar",
    name: "Rajat Patidar",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226569/rajat-patidar.jpg",
      highestScore: 112,
      formattedScore: "112*",
    },
  },
  {
    id: "ayush-badoni",
    name: "Ayush Badoni",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289571/ayush-badoni.jpg",
      highestScore: 59,
      formattedScore: "59*",
    },
  },
  {
    id: "jitesh-sharma",
    name: "Jitesh Sharma",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226487/jitesh-sharma.jpg",
      highestScore: 85,
      formattedScore: "85*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226487/jitesh-sharma.jpg",
      highestScore: 35,
      formattedScore: "35",
    },
  },
  {
    id: "dinesh-karthik",
    name: "Dinesh Karthik",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171092/dinesh-karthik.jpg",
      highestScore: 97,
      formattedScore: "97*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171092/dinesh-karthik.jpg",
      highestScore: 55,
      formattedScore: "55",
    },
  },
  {
    id: "shikhar-dhawan",
    name: "Shikhar Dhawan",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170660/shikhar-dhawan.jpg",
      highestScore: 106,
      formattedScore: "106*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170660/shikhar-dhawan.jpg",
      highestScore: 92,
      formattedScore: "92",
    },
  },
  {
    id: "ajinkya-rahane",
    name: "Ajinkya Rahane",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171082/ajinkya-rahane.jpg",
      highestScore: 105,
      formattedScore: "105*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171082/ajinkya-rahane.jpg",
      highestScore: 61,
      formattedScore: "61",
    },
  },
  {
    id: "manish-pandey",
    name: "Manish Pandey",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171029/manish-pandey.jpg",
      highestScore: 114,
      formattedScore: "114*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171029/manish-pandey.jpg",
      highestScore: 79,
      formattedScore: "79*",
    },
  },
  {
    id: "robin-uthappa",
    name: "Robin Uthappa",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170682/robin-uthappa.jpg",
      highestScore: 88,
      formattedScore: "88",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170682/robin-uthappa.jpg",
      highestScore: 50,
      formattedScore: "50",
    },
  },
  {
    id: "gautam-gambhir",
    name: "Gautam Gambhir",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170678/gautam-gambhir.jpg",
      highestScore: 93,
      formattedScore: "93",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170678/gautam-gambhir.jpg",
      highestScore: 75,
      formattedScore: "75",
    },
  },
  {
    id: "virender-sehwag",
    name: "Virender Sehwag",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170659/virender-sehwag.jpg",
      highestScore: 122,
      formattedScore: "122",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170659/virender-sehwag.jpg",
      highestScore: 68,
      formattedScore: "68",
    },
  },
  {
    id: "sachin-tendulkar",
    name: "Sachin Tendulkar",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171091/sachin-tendulkar.jpg",
      highestScore: 100,
      formattedScore: "100*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171091/sachin-tendulkar.jpg",
      highestScore: 10,
      formattedScore: "10",
    },
  },
  {
    id: "yusuf-pathan",
    name: "Yusuf Pathan",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171089/yusuf-pathan.jpg",
      highestScore: 100,
      formattedScore: "100",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171089/yusuf-pathan.jpg",
      highestScore: 37,
      formattedScore: "37*",
    },
  },
  {
    id: "axar-patel",
    name: "Axar Patel",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171077/axar-patel.jpg",
      highestScore: 66,
      formattedScore: "66",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171077/axar-patel.jpg",
      highestScore: 65,
      formattedScore: "65",
    },
  },
  {
    id: "marcus-stoinis",
    name: "Marcus Stoinis",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170635/marcus-stoinis.jpg",
      highestScore: 124,
      formattedScore: "124*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170635/marcus-stoinis.jpg",
      highestScore: 78,
      formattedScore: "78",
    },
  },
  {
    id: "mitchell-marsh",
    name: "Mitchell Marsh",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170634/mitchell-marsh.jpg",
      highestScore: 117,
      formattedScore: "117",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170634/mitchell-marsh.jpg",
      highestScore: 103,
      formattedScore: "103*",
    },
  },
  {
    id: "tim-david",
    name: "Tim David",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241774/tim-david.jpg",
      highestScore: 70,
      formattedScore: "70*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241774/tim-david.jpg",
      highestScore: 102,
      formattedScore: "102*",
    },
  },
  {
    id: "cameron-green",
    name: "Cameron Green",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241743/cameron-green.jpg",
      highestScore: 79,
      formattedScore: "79*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241743/cameron-green.jpg",
      highestScore: 100,
      formattedScore: "100*",
    },
  },
  {
    id: "aaron-finch",
    name: "Aaron Finch",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170632/aaron-finch.jpg",
      highestScore: 88,
      formattedScore: "88*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170632/aaron-finch.jpg",
      highestScore: 172,
      formattedScore: "172",
    },
  },
  {
    id: "shane-watson",
    name: "Shane Watson",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171124/shane-watson.jpg",
      highestScore: 117,
      formattedScore: "117*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171124/shane-watson.jpg",
      highestScore: 124,
      formattedScore: "124*",
    },
  },
  {
    id: "shaun-marsh",
    name: "Shaun Marsh",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170624/shaun-marsh.jpg",
      highestScore: 115,
      formattedScore: "115",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170624/shaun-marsh.jpg",
      highestScore: 47,
      formattedScore: "47*",
    },
  },
  {
    id: "pat-cummins",
    name: "Pat Cummins",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170637/pat-cummins.jpg",
      highestScore: 66,
      formattedScore: "66*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170637/pat-cummins.jpg",
      highestScore: 33,
      formattedScore: "33",
    },
  },
  {
    id: "sunil-narine",
    name: "Sunil Narine",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171052/sunil-narine.jpg",
      highestScore: 109,
      formattedScore: "109",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171052/sunil-narine.jpg",
      highestScore: 30,
      formattedScore: "30",
    },
  },
  {
    id: "shakib-al-hasan",
    name: "Shakib Al Hasan",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170912/shakib-al-hasan.jpg",
      highestScore: 66,
      formattedScore: "66*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170912/shakib-al-hasan.jpg",
      highestScore: 84,
      formattedScore: "84",
    },
  },
  {
    id: "litton-das",
    name: "Litton Das",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170914/litton-das.jpg",
      highestScore: 4,
      formattedScore: "4",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170914/litton-das.jpg",
      highestScore: 83,
      formattedScore: "83",
    },
  },
  {
    id: "rashid-khan",
    name: "Rashid Khan",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170966/rashid-khan.jpg",
      highestScore: 79,
      formattedScore: "79*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170966/rashid-khan.jpg",
      highestScore: 48,
      formattedScore: "48",
    },
  },
  {
    id: "rahmanullah-gurbaz",
    name: "Rahmanullah Gurbaz",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226499/rahmanullah-gurbaz.jpg",
      highestScore: 81,
      formattedScore: "81",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226499/rahmanullah-gurbaz.jpg",
      highestScore: 121,
      formattedScore: "121*",
    },
  },
  {
    id: "mohammad-nabi",
    name: "Mohammad Nabi",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170965/mohammad-nabi.jpg",
      highestScore: 31,
      formattedScore: "31",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170965/mohammad-nabi.jpg",
      highestScore: 89,
      formattedScore: "89",
    },
  },
  {
    id: "hazratullah-zazai",
    name: "Hazratullah Zazai",
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170968/hazratullah-zazai.jpg",
      highestScore: 162,
      formattedScore: "162*",
    },
  },
  {
    id: "wanindu-hasaranga",
    name: "Wanindu Hasaranga",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183569/wanindu-hasaranga.jpg",
      highestScore: 18,
      formattedScore: "18",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183569/wanindu-hasaranga.jpg",
      highestScore: 71,
      formattedScore: "71",
    },
  },
  {
    id: "kusal-mendis",
    name: "Kusal Mendis",
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170977/kusal-mendis.jpg",
      highestScore: 86,
      formattedScore: "86",
    },
  },
  {
    id: "pathum-nissanka",
    name: "Pathum Nissanka",
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226466/pathum-nissanka.jpg",
      highestScore: 102,
      formattedScore: "102*",
    },
  },
  {
    id: "charith-asalanka",
    name: "Charith Asalanka",
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226456/charith-asalanka.jpg",
      highestScore: 80,
      formattedScore: "80*",
    },
  },
  {
    id: "dasun-shanaka",
    name: "Dasun Shanaka",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170976/dasun-shanaka.jpg",
      highestScore: 34,
      formattedScore: "34",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170976/dasun-shanaka.jpg",
      highestScore: 74,
      formattedScore: "74*",
    },
  },
  {
    id: "devon-conway",
    name: "Devon Conway",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183428/devon-conway.jpg",
      highestScore: 92,
      formattedScore: "92*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183428/devon-conway.jpg",
      highestScore: 99,
      formattedScore: "99*",
    },
  },
  {
    id: "daryl-mitchell",
    name: "Daryl Mitchell",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226463/daryl-mitchell.jpg",
      highestScore: 72,
      formattedScore: "72*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226463/daryl-mitchell.jpg",
      highestScore: 72,
      formattedScore: "72*",
    },
  },
  {
    id: "rachin-ravindra",
    name: "Rachin Ravindra",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289568/rachin-ravindra.jpg",
      highestScore: 61,
      formattedScore: "61",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289568/rachin-ravindra.jpg",
      highestScore: 68,
      formattedScore: "68",
    },
  },
  {
    id: "glenn-phillips",
    name: "Glenn Phillips",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170759/glenn-phillips.jpg",
      highestScore: 37,
      formattedScore: "37",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170759/glenn-phillips.jpg",
      highestScore: 108,
      formattedScore: "108",
    },
  },
  {
    id: "colin-munro",
    name: "Colin Munro",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170758/colin-munro.jpg",
      highestScore: 49,
      formattedScore: "49*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170758/colin-munro.jpg",
      highestScore: 104,
      formattedScore: "104",
    },
  },
  {
    id: "james-neesham",
    name: "James Neesham",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170760/james-neesham.jpg",
      highestScore: 44,
      formattedScore: "44",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170760/james-neesham.jpg",
      highestScore: 48,
      formattedScore: "48*",
    },
  },
  {
    id: "mitchell-santner",
    name: "Mitchell Santner",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170756/mitchell-santner.jpg",
      highestScore: 29,
      formattedScore: "29",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170756/mitchell-santner.jpg",
      highestScore: 77,
      formattedScore: "77*",
    },
  },
  {
    id: "liam-livingstone",
    name: "Liam Livingstone",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170827/liam-livingstone.jpg",
      highestScore: 94,
      formattedScore: "94",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170827/liam-livingstone.jpg",
      highestScore: 103,
      formattedScore: "103",
    },
  },
  {
    id: "jonny-bairstow",
    name: "Jonny Bairstow",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170830/jonny-bairstow.jpg",
      highestScore: 114,
      formattedScore: "114",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170830/jonny-bairstow.jpg",
      highestScore: 86,
      formattedScore: "86*",
    },
  },
  {
    id: "moeen-ali",
    name: "Moeen Ali",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170833/moeen-ali.jpg",
      highestScore: 93,
      formattedScore: "93",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170833/moeen-ali.jpg",
      highestScore: 72,
      formattedScore: "72*",
    },
  },
  {
    id: "harry-brook",
    name: "Harry Brook",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241838/harry-brook.jpg",
      highestScore: 100,
      formattedScore: "100*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241838/harry-brook.jpg",
      highestScore: 85,
      formattedScore: "85",
    },
  },
  {
    id: "phil-salt",
    name: "Phil Salt",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241829/phil-salt.jpg",
      highestScore: 89,
      formattedScore: "89*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241829/phil-salt.jpg",
      highestScore: 119,
      formattedScore: "119",
    },
  },
  {
    id: "will-jacks",
    name: "Will Jacks",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241830/will-jacks.jpg",
      highestScore: 100,
      formattedScore: "100*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241830/will-jacks.jpg",
      highestScore: 40,
      formattedScore: "40",
    },
  },
  {
    id: "ben-stokes",
    name: "Ben Stokes",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170832/ben-stokes.jpg",
      highestScore: 107,
      formattedScore: "107*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170832/ben-stokes.jpg",
      highestScore: 52,
      formattedScore: "52",
    },
  },
  {
    id: "eoin-morgan",
    name: "Eoin Morgan",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170831/eoin-morgan.jpg",
      highestScore: 68,
      formattedScore: "68*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170831/eoin-morgan.jpg",
      highestScore: 91,
      formattedScore: "91",
    },
  },
  {
    id: "jason-roy",
    name: "Jason Roy",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170834/jason-roy.jpg",
      highestScore: 91,
      formattedScore: "91*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170834/jason-roy.jpg",
      highestScore: 73,
      formattedScore: "73",
    },
  },
  {
    id: "dawid-malan",
    name: "Dawid Malan",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183573/dawid-malan.jpg",
      highestScore: 28,
      formattedScore: "28",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183573/dawid-malan.jpg",
      highestScore: 103,
      formattedScore: "103*",
    },
  },
  {
    id: "heinrich-klaasen",
    name: "Heinrich Klaasen",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170641/heinrich-klaasen.jpg",
      highestScore: 104,
      formattedScore: "104",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170641/heinrich-klaasen.jpg",
      highestScore: 81,
      formattedScore: "81",
    },
  },
  {
    id: "aiden-markram",
    name: "Aiden Markram",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170643/aiden-markram.jpg",
      highestScore: 68,
      formattedScore: "68*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170643/aiden-markram.jpg",
      highestScore: 52,
      formattedScore: "52*",
    },
  },
  {
    id: "david-miller",
    name: "David Miller",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170644/david-miller.jpg",
      highestScore: 101,
      formattedScore: "101*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170644/david-miller.jpg",
      highestScore: 106,
      formattedScore: "106*",
    },
  },
  {
    id: "tristan-stubbs",
    name: "Tristan Stubbs",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241772/tristan-stubbs.jpg",
      highestScore: 71,
      formattedScore: "71*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241772/tristan-stubbs.jpg",
      highestScore: 76,
      formattedScore: "76",
    },
  },
  {
    id: "rilee-rossouw",
    name: "Rilee Rossouw",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170647/rilee-rossouw.jpg",
      highestScore: 109,
      formattedScore: "109*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170647/rilee-rossouw.jpg",
      highestScore: 100,
      formattedScore: "100*",
    },
  },
  {
    id: "shimron-hetmyer",
    name: "Shimron Hetmyer",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171017/shimron-hetmyer.jpg",
      highestScore: 59,
      formattedScore: "59*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171017/shimron-hetmyer.jpg",
      highestScore: 81,
      formattedScore: "81*",
    },
  },
  {
    id: "rovman-powell",
    name: "Rovman Powell",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171019/rovman-powell.jpg",
      highestScore: 33,
      formattedScore: "33*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171019/rovman-powell.jpg",
      highestScore: 107,
      formattedScore: "107",
    },
  },
  {
    id: "kieron-pollard",
    name: "Kieron Pollard",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170822/kieron-pollard.jpg",
      highestScore: 87,
      formattedScore: "87*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170822/kieron-pollard.jpg",
      highestScore: 75,
      formattedScore: "75*",
    },
  },
  {
    id: "dwayne-bravo",
    name: "Dwayne Bravo",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170821/dwayne-bravo.jpg",
      highestScore: 70,
      formattedScore: "70*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170821/dwayne-bravo.jpg",
      highestScore: 43,
      formattedScore: "43*",
    },
  },
  {
    id: "lendl-simmons",
    name: "Lendl Simmons",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170823/lendl-simmons.jpg",
      highestScore: 100,
      formattedScore: "100*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170823/lendl-simmons.jpg",
      highestScore: 91,
      formattedScore: "91*",
    },
  },
  {
    id: "marlon-samuels",
    name: "Marlon Samuels",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170824/marlon-samuels.jpg",
      highestScore: 63,
      formattedScore: "63*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170824/marlon-samuels.jpg",
      highestScore: 89,
      formattedScore: "89*",
    },
  },
  {
    id: "devdutt-padikkal",
    name: "Devdutt Padikkal",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183427/devdutt-padikkal.jpg",
      highestScore: 101,
      formattedScore: "101*",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183427/devdutt-padikkal.jpg",
      highestScore: 9,
      formattedScore: "9",
    },
  },
  {
    id: "nitish-rana",
    name: "Nitish Rana",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183421/nitish-rana.jpg",
      highestScore: 91,
      formattedScore: "91",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183421/nitish-rana.jpg",
      highestScore: 9,
      formattedScore: "9",
    },
  },
  {
    id: "venkatesh-iyer",
    name: "Venkatesh Iyer",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241753/venkatesh-iyer.jpg",
      highestScore: 104,
      formattedScore: "104",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241753/venkatesh-iyer.jpg",
      highestScore: 35,
      formattedScore: "35",
    },
  },
  {
    id: "sai-kishore",
    name: "Sai Kishore",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226490/sai-kishore.jpg",
      highestScore: 6,
      formattedScore: "6",
    },
  },
  {
    id: "krunal-pandya",
    name: "Krunal Pandya",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170667/krunal-pandya.jpg",
      highestScore: 86,
      formattedScore: "86",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c170667/krunal-pandya.jpg",
      highestScore: 26,
      formattedScore: "26*",
    },
  },
  {
    id: "deepak-hooda",
    name: "Deepak Hooda",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171026/deepak-hooda.jpg",
      highestScore: 64,
      formattedScore: "64",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171026/deepak-hooda.jpg",
      highestScore: 104,
      formattedScore: "104",
    },
  },
  {
    id: "rahul-tewatia",
    name: "Rahul Tewatia",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c183423/rahul-tewatia.jpg",
      highestScore: 53,
      formattedScore: "53*",
    },
  },
  {
    id: "vijay-shankar",
    name: "Vijay Shankar",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171000/vijay-shankar.jpg",
      highestScore: 63,
      formattedScore: "63",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c171000/vijay-shankar.jpg",
      highestScore: 43,
      formattedScore: "43",
    },
  },
  {
    id: "shahrukh-khan",
    name: "Shahrukh Khan",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c241779/shahrukh-khan.jpg",
      highestScore: 47,
      formattedScore: "47",
    },
  },
  {
    id: "dhruv-jurel",
    name: "Dhruv Jurel",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289567/dhruv-jurel.jpg",
      highestScore: 56,
      formattedScore: "56",
    },
  },
  {
    id: "shashank-singh",
    name: "Shashank Singh",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c226488/shashank-singh.jpg",
      highestScore: 68,
      formattedScore: "68*",
    },
  },
  {
    id: "ashutosh-sharma",
    name: "Ashutosh Sharma",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c291242/ashutosh-sharma.jpg",
      highestScore: 33,
      formattedScore: "33",
    },
  },
  {
    id: "ramandeep-singh",
    name: "Ramandeep Singh",
    ipl: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289574/ramandeep-singh.jpg",
      highestScore: 35,
      formattedScore: "35",
    },
    t20i: {
      image: "https://www.cricbuzz.com/a/img/v1/290x290/i1/c289574/ramandeep-singh.jpg",
      highestScore: 15,
      formattedScore: "15",
    },
  },
];

// Helper to determine team/jersey colors dynamically for rich aesthetics
const getTeamColor = (playerId: string, format: "IPL" | "T20I"): string => {
  if (format === "T20I") {
    switch (playerId) {
      case "virat-kohli":
      case "rohit-sharma":
      case "ms-dhoni":
      case "suryakumar-yadav":
      case "hardik-pandya":
      case "yashasvi-jaiswal":
      case "kl-rahul":
      case "rishabh-pant":
      case "sanju-samson":
      case "shubman-gill":
      case "ruturaj-gaikwad":
      case "shreyas-iyer":
      case "jasprit-bumrah":
      case "ravindra-jadeja":
      case "yuvraj-singh":
      case "suresh-raina":
      case "ishan-kishan":
      case "rinku-singh":
      case "tilak-varma":
      case "abhishek-sharma":
      case "jitesh-sharma":
      case "dinesh-karthik":
      case "shikhar-dhawan":
      case "ajinkya-rahane":
      case "manish-pandey":
      case "robin-uthappa":
      case "gautam-gambhir":
      case "virender-sehwag":
      case "sachin-tendulkar":
      case "yusuf-pathan":
      case "axar-patel":
      case "devdutt-padikkal":
      case "nitish-rana":
      case "venkatesh-iyer":
      case "krunal-pandya":
      case "deepak-hooda":
      case "vijay-shankar":
      case "ramandeep-singh":
        return "#1e40af"; // Navy/Blue for India
      case "ab-de-villiers":
      case "faf-du-plessis":
      case "quinton-de-kock":
      case "heinrich-klaasen":
      case "aiden-markram":
      case "david-miller":
      case "tristan-stubbs":
      case "rilee-rossouw":
        return "#047857"; // Green/Gold for South Africa
      case "chris-gayle":
      case "andre-russell":
      case "nicholas-pooran":
      case "shimron-hetmyer":
      case "rovman-powell":
      case "kieron-pollard":
      case "dwayne-bravo":
      case "lendl-simmons":
      case "marlon-samuels":
        return "#881337"; // Maroon for West Indies
      case "david-warner":
      case "glenn-maxwell":
      case "steve-smith":
      case "travis-head":
      case "marcus-stoinis":
      case "mitchell-marsh":
      case "tim-david":
      case "cameron-green":
      case "aaron-finch":
      case "shane-watson":
      case "shaun-marsh":
      case "pat-cummins":
        return "#eab308"; // Gold for Australia
      case "jos-buttler":
      case "alex-hales":
      case "liam-livingstone":
      case "jonny-bairstow":
      case "moeen-ali":
      case "harry-brook":
      case "phil-salt":
      case "will-jacks":
      case "ben-stokes":
      case "eoin-morgan":
      case "jason-roy":
      case "dawid-malan":
        return "#be123c"; // Red/Blue for England
      case "babar-azam":
      case "mohammad-rizwan":
        return "#065f46"; // Green for Pakistan
      case "kane-williamson":
      case "martin-guptill":
      case "devon-conway":
      case "daryl-mitchell":
      case "rachin-ravindra":
      case "glenn-phillips":
      case "colin-munro":
      case "james-neesham":
      case "mitchell-santner":
        return "#111827"; // Black for New Zealand
      case "rashid-khan":
      case "rahmanullah-gurbaz":
      case "mohammad-nabi":
      case "hazratullah-zazai":
        return "#0284c7"; // Blue for Afghanistan
      case "shakib-al-hasan":
      case "litton-das":
        return "#0f766e"; // Green for Bangladesh
      case "wanindu-hasaranga":
      case "kusal-mendis":
      case "pathum-nissanka":
      case "charith-asalanka":
      case "dasun-shanaka":
        return "#032b53"; // Dark blue for Sri Lanka
      case "priyansh-arya":
        return "#b45309"; // Delhi colors
      default:
        return "#374151";
    }
  } else {
    // IPL Team Colors
    switch (playerId) {
      case "virat-kohli":
      case "ab-de-villiers":
      case "faf-du-plessis":
      case "glenn-maxwell":
      case "dinesh-karthik":
      case "cameron-green":
      case "will-jacks":
      case "rajat-patidar":
        return "#dc2626"; // RCB Red
      case "rohit-sharma":
      case "jasprit-bumrah":
      case "ishan-kishan":
      case "hardik-pandya":
      case "suryakumar-yadav":
      case "tilak-varma":
      case "nehal-wadera":
      case "robin-uthappa":
      case "tim-david":
      case "kieron-pollard":
        return "#1d4ed8"; // MI Blue
      case "ms-dhoni":
      case "ruturaj-gaikwad":
      case "suresh-raina":
      case "ravindra-jadeja":
      case "shikhar-dhawan":
      case "ajinkya-rahane":
      case "devon-conway":
      case "rachin-ravindra":
      case "moeen-ali":
      case "dwayne-bravo":
      case "sameer-rizvi":
      case "shivam-dube":
      case "mitchell-santner":
      case "maheesh-theekshana":
      case "matheesha-pathirana":
        return "#eab308"; // CSK Yellow
      case "yashasvi-jaiswal":
      case "sanju-samson":
      case "jos-buttler":
      case "dhruv-jurel":
      case "yuzvendra-chahal":
      case "ashwin":
      case "boult":
      case "shimron-hetmyer":
      case "rovman-powell":
        return "#db2777"; // RR Pink
      case "shubman-gill":
      case "kane-williamson":
      case "sai-sudharsan":
      case "david-miller":
      case "rashid-khan":
      case "vijay-shankar":
      case "rahul-tewatia":
      case "mohammad-shami":
        return "#0f172a"; // GT Dark Blue
      case "rishabh-pant":
      case "prithvi-shaw":
      case "david-warner":
      case "axar-patel":
      case "tristan-stubbs":
      case "priyansh-arya":
      case "shai-hope":
      case "jake-fraser-mcgurk":
      case "anrich-nortje":
      case "kuldeep-yadav":
      case "khaleel-ahmed":
        return "#2563eb"; // DC Blue
      case "shreyas-iyer":
      case "andre-russell":
      case "chris-gayle":
      case "alex-hales":
      case "rinku-singh":
      case "sunil-narine":
      case "nitish-rana":
      case "venkatesh-iyer":
      case "rahmanullah-gurbaz":
      case "ramandeep-singh":
      case "phil-salt":
      case "mitchell-starc":
      case "varun-chakaravarthy":
      case "harshit-rana":
        return "#581c87"; // KKR Purple
      case "kl-rahul":
      case "quinton-de-kock":
      case "nicholas-pooran":
      case "marcus-stoinis":
      case "krunal-pandya":
      case "deepak-hooda":
      case "ayush-badoni":
      case "naveen-ul-haq":
      case "ravi-bishnoi":
        return "#06b6d4"; // LSG Turquoise
      case "yuvraj-singh":
      case "prabhsimran-singh":
      case "shashank-singh":
      case "ashutosh-sharma":
      case "sam-curran":
      case "jitesh-sharma":
      case "arshdeep-singh":
      case "harshal-patel":
      case "liam-livingstone":
      case "jonny-bairstow":
      case "sachin-raza":
        return "#ea580c"; // PBKS Red/Orange
      case "travis-head":
      case "abhishek-sharma":
      case "heinrich-klaasen":
      case "aiden-markram":
      case "pat-cummins":
      case "shahbaz-ahmed":
      case "bhuvneshwar-kumar":
      case "t-natarajan":
      case "nitish-reddy":
        return "#f97316"; // SRH Orange
      default:
        return "#4b5563";
    }
  }
};

export const gameItems: GameItem[] = rawPlayers.flatMap((player) => {
  const items: GameItem[] = [];

  if (player.ipl) {
    items.push({
      id: `${player.id}-ipl`,
      playerId: `${player.id}-ipl`,
      playerName: player.name,
      format: "IPL",
      statistic: "Highest IPL Score",
      value: player.ipl.highestScore,
      formattedValue: player.ipl.formattedScore,
      team: player.team || "Unknown",
      funFact: player.funFact || "A verified cricket record holder.",
    });
  }

  if (player.t20i) {
    items.push({
      id: `${player.id}-t20i`,
      playerId: `${player.id}-t20i`,
      playerName: player.name,
      format: "T20I",
      statistic: "Highest T20I Score",
      value: player.t20i.highestScore,
      formattedValue: player.t20i.formattedScore,
      team: player.team || "Unknown",
      funFact: player.funFact || "A verified cricket record holder.",
    });
  }

  return items;
});



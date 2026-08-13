const QUIZ_REPOSITORY = [
  {
    week: "are-you-smarter",
    title: "Are You Smarter Than a 5th Grader?",
    date: "August 12, 2026",
    scored: true,
    rounds: [
      {
        round: 1,
        title: "1st Grade",
        difficulty: 1,
        questions: [
          {
            q: "What's the only food that never goes bad?",
            options: ["Honey", "Salt", "Sugar", "Olive oil"],
            a: "Salt",
            source: "Chemistry/Food Science",
            spark: "Salt is chemically stable—it literally never spoils. Used to preserve food for centuries!"
          },
          {
            q: "A McDonald's hamburger has 45 ingredients. How many in a homemade hamburger?",
            options: ["2–3", "2", "15–20", "100+"],
            a: "2",
            source: "Food/Nutrition",
            spark: "Real homemade: beef + bun. Industrial: beef, bun, preservatives, stabilizers, anti-caking agents... the list goes on."
          },
          {
            q: "What major social media platform is under threat of ban in the U.S.?",
            options: ["Instagram", "TikTok", "Snapchat", "X"],
            a: "TikTok",
            source: "Current Events 2024-2026",
            spark: "TikTok faced ban threats due to national security and data privacy concerns. Still debated."
          },
          {
            q: "Most spoken language by native speakers?",
            options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
            a: "Mandarin Chinese",
            source: "World/Linguistics",
            spark: "Over 900 million native speakers. English is #2 but dominates as a *second* language globally."
          },
          {
            q: "First social media platform to hit 1 billion users?",
            options: ["Twitter", "TikTok", "Facebook", "Instagram"],
            a: "Facebook",
            source: "Tech/Culture",
            spark: "Facebook hit 1 billion users in 2012. Instagram didn't reach that until much later."
          },
          {
            q: "Women's right to vote in the U.S.—what year?",
            options: ["1865", "1920", "1960", "1971"],
            a: "1920",
            source: "U.S. History",
            spark: "The 19th Amendment (1920) guaranteed voting rights regardless of gender. Took 50 years after men got it!"
          },
          {
            q: "Most-watched sport in the world?",
            options: ["American Football", "Basketball", "Soccer/Football", "Cricket"],
            a: "Soccer/Football",
            source: "Global Culture",
            spark: "Over 4 billion people watch soccer. It's truly the world's game."
          }
        ]
      },
      {
        round: 2,
        title: "2nd Grade",
        difficulty: 2,
        questions: [
          {
            q: "Sriracha sauce comes from this Southeast Asian country—NOT Thailand.",
            options: ["Vietnam", "Cambodia", "Laos", "Thailand"],
            a: "Cambodia",
            source: "Food/Geography",
            spark: "Sriracha originated in Cambodia. Thailand produces it now, but the original is Cambodian."
          },
          {
            q: "In Japan, there's a fruit that looks like a strawberry but is actually…?",
            options: ["A type of berry", "Genetically modified", "Not a fruit—it's a vegetable", "Strawberry crossed with kiwi"],
            a: "Genetically modified",
            source: "Food/Science",
            spark: "The Ōmori Strawberry was genetically modified to look like a strawberry. Beautiful food tech!"
          },
          {
            q: "Taylor Swift's Eras Tour—first concert to gross over…?",
            options: ["$1 billion", "$1.5 billion", "$2 billion", "$5 billion"],
            a: "$2 billion",
            source: "Current Events 2024",
            spark: "The Eras Tour crossed $2 billion in 2024—the highest-grossing concert tour ever."
          },
          {
            q: "What Atlanta restaurant chain started with a hot dog cart in 1928?",
            options: ["Mary Mac's", "The Varsity", "Busy Bee Cafe", "Bone Lick Park"],
            a: "The Varsity",
            source: "Atlanta/History",
            spark: "The Varsity started as a hot dog stand in 1928 and is still operating—nearly 100 years later!"
          },
          {
            q: "African country never colonized?",
            options: ["Ghana", "Kenya", "Ethiopia", "South Africa"],
            a: "Ethiopia",
            source: "World/History",
            spark: "Ethiopia maintained its independence throughout the colonial era. It's a point of immense pride."
          },
          {
            q: "Smallest country in the world?",
            options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
            a: "Vatican City",
            source: "World/Geography",
            spark: "Vatican City is only 0.17 square miles and is an independent city-state!"
          },
          {
            q: "Music genre from New Orleans—'America's Classical Music'?",
            options: ["Blues", "Jazz", "Rock and Roll", "Country"],
            a: "Jazz",
            source: "American Culture",
            spark: "Jazz was born in New Orleans in the early 1900s—a uniquely American art form."
          }
        ]
      },
      {
        round: 3,
        title: "3rd Grade",
        difficulty: 3,
        questions: [
          {
            q: "In what country do they eat spaghetti as their national dish, BUT the tomato wasn't introduced there until the 1600s?",
            options: ["France", "Spain", "Italy", "Greece"],
            a: "Italy",
            source: "Food/History",
            spark: "Italy is famous for spaghetti, but tomatoes came from the Americas in the 1600s. Before that, Italian pasta was served with oil, cheese, and herbs!"
          },
          {
            q: "What food was invented by accident when someone forgot salt in dough?",
            options: ["Bread", "Pretzels", "Crackers", "Donuts"],
            a: "Pretzels",
            source: "Food/History",
            spark: "Pretzels were created by accident in medieval Europe. Some happy accidents!"
          },
          {
            q: "OpenAI's 'o1' model was designed to do what differently?",
            options: ["Understand images better", "Reason through problems step-by-step", "Speak in more languages", "Generate longer documents"],
            a: "Reason through problems step-by-step",
            source: "Current Events/AI",
            spark: "The o1 model was built to show its reasoning—a major shift in AI capability!"
          },
          {
            q: "The Titanic (1912)—what nearby ship could have saved them?",
            options: ["Carpathia", "Californian", "Lusitania", "Britannic"],
            a: "Californian",
            source: "History/Tragedy",
            spark: "The Californian was nearby but didn't respond to distress signals. A tragic missed opportunity."
          },
          {
            q: "The underground railroad was…?",
            options: ["Safe houses", "Network of abolitionists", "Both A and B", "Tunnel system"],
            a: "Both A and B",
            source: "U.S. History",
            spark: "The underground railroad was a secret network of safe houses and abolitionists helping enslaved people escape."
          },
          {
            q: "Georgia Aquarium (2005)—known for what?",
            options: ["Most fish species", "Whale sharks", "Deepest tank", "Most dolphins"],
            a: "Whale sharks",
            source: "Atlanta/Nature",
            spark: "The Georgia Aquarium was home to whale sharks—the largest fish in the world!"
          },
          {
            q: "Country with most time zones?",
            options: ["Australia", "Russia", "France", "United States"],
            a: "France",
            source: "World/Geography",
            spark: "France has 12 time zones due to its overseas territories! Russia has 11."
          }
        ]
      },
      {
        round: 4,
        title: "4th Grade",
        difficulty: 4,
        questions: [
          {
            q: "What makes honey basically immortal?",
            options: ["Salt content", "Lack of water (too dry for bacteria)", "Sugar creates a time-force field", "Bees add a magic ingredient"],
            a: "Lack of water (too dry for bacteria)",
            source: "Food/Science",
            spark: "Honey has such low water content that bacteria can't grow. It stays fresh for centuries!"
          },
          {
            q: "Which of these is NOT in Coca-Cola (as of 2024)?",
            options: ["Carbonated water", "High fructose corn syrup", "Cocaine", "Caramel color"],
            a: "Cocaine",
            source: "Food/History",
            spark: "Coca-Cola actually HAD cocaine in it in the 1800s! They removed it decades ago."
          },
          {
            q: "What 2024 election shocked the world?",
            options: ["U.S. Presidential", "U.K. (Labour won)", "France (Right-wing)", "All had surprises"],
            a: "U.K. (Labour won)",
            source: "Current Events 2024",
            spark: "The UK Labour Party won after 14 years of Conservative rule—a major political shift."
          },
          {
            q: "Apollo 11 (1969)—how many walked on the moon?",
            options: ["1", "2", "3", "5"],
            a: "2",
            source: "Space/History",
            spark: "Neil Armstrong and Buzz Aldrin walked on the moon. Michael Collins orbited above."
          },
          {
            q: "The Berlin Wall (1989)—what was it supposed to prevent?",
            options: ["Communicating", "Escaping to the West", "Building businesses", "Getting educated"],
            a: "Escaping to the West",
            source: "World/History",
            spark: "The Berlin Wall was built to prevent East Germans from fleeing to the West. It symbolized the Cold War."
          },
          {
            q: "'Sweet Auburn'—what thriving Black business district?",
            options: ["Vine City", "Auburn Avenue", "Summerhill", "Mechanicsville"],
            a: "Auburn Avenue",
            source: "Atlanta/History",
            spark: "Auburn Avenue was a flourishing Black-owned business district—the heart of Atlanta's Black community."
          },
          {
            q: "Amazon Rainforest produces what % of world's oxygen?",
            options: ["5%", "10%", "6-9%", "25%"],
            a: "6-9%",
            source: "World/Environment",
            spark: "The Amazon produces 6-9% of global oxygen. It's critical, but not as much as oceans!"
          }
        ]
      },
      {
        round: 5,
        title: "5th Grade",
        difficulty: 5,
        questions: [
          {
            q: "SpaceX's Starship in 2024 brought us closer to…?",
            options: ["Mars", "Space tourism", "Both", "Moon colony"],
            a: "Both",
            source: "Current Events/Space",
            spark: "Successful Starship landings are crucial for Mars exploration AND commercial space tourism!"
          },
          {
            q: "The 2024 Paris Olympics—which country won the most medals?",
            options: ["France", "China", "United States", "Great Britain"],
            a: "United States",
            source: "Current Events 2024",
            spark: "The U.S. dominated the Paris 2024 Olympics with a strong medal count!"
          },
          {
            q: "Atlantic slave trade—approximately how many Africans transported?",
            options: ["5 million", "10 million", "12-15 million", "30 million"],
            a: "12-15 million",
            source: "U.S. History/Tragedy",
            spark: "Roughly 12-15 million Africans were enslaved and transported across the Atlantic. A devastating chapter."
          },
          {
            q: "Trail of Tears—when did it happen?",
            options: ["1776", "1838", "1865", "1920"],
            a: "1838",
            source: "U.S. History",
            spark: "The Trail of Tears (1838-1839) forced thousands of Cherokee from their homeland. A tragic forced march."
          },
          {
            q: "Dr. MLK Jr. born in Atlanta—what year assassinated?",
            options: ["1964", "1965", "1968", "1970"],
            a: "1968",
            source: "Atlanta/Civil Rights",
            spark: "Dr. King was assassinated on April 4, 1968. His legacy continues to inspire change."
          },
          {
            q: "BeltLine (22-mile)—Eastside Trail neighborhood?",
            options: ["East Point", "Inman Park", "Druid Hills", "Poncey-Highland"],
            a: "Inman Park",
            source: "Atlanta",
            spark: "The Eastside Trail opened in 2012, launching the BeltLine project—transforming Atlanta's neighborhoods!"
          },
          {
            q: "Great Wall of China built primarily to…?",
            options: ["Protect against invasions", "Keep out invasions AND regulate trade", "Show off power", "Create a border"],
            a: "Keep out invasions AND regulate trade",
            source: "World/History",
            spark: "The Great Wall served dual purposes: defense AND controlling trade routes!"
          }
        ]
      },
      {
        round: 6,
        title: "6th Grade",
        difficulty: 6,
        questions: [
          {
            q: "Which AI company released a model outperforming ChatGPT?",
            options: ["Google", "Microsoft", "OpenAI", "Meta"],
            a: "OpenAI",
            source: "Current Events/AI",
            spark: "OpenAI's o1 model represented a major leap in AI reasoning and problem-solving."
          },
          {
            q: "In 2024, which country banned phones in schools?",
            options: ["France", "Australia", "The Netherlands", "Japan"],
            a: "The Netherlands",
            source: "Current Events 2024",
            spark: "The Netherlands implemented phone bans to improve student focus and mental health."
          },
          {
            q: "Reconstruction Era (1865–1877)—main goal?",
            options: ["Rebuild economy", "Punish Confederacy", "Rebuild AND integrate freed people", "Relocate freed slaves"],
            a: "Rebuild AND integrate freed people",
            source: "U.S. History",
            spark: "Reconstruction aimed to rebuild the South while integrating newly freed people into society."
          },
          {
            q: "The Civil Rights Act of 1964—who signed it?",
            options: ["JFK", "Lyndon B. Johnson", "Harry Truman", "Dwight Eisenhower"],
            a: "Lyndon B. Johnson",
            source: "U.S. History/Civil Rights",
            spark: "LBJ signed the Civil Rights Act, one of the most important pieces of legislation in American history."
          },
          {
            q: "Atlanta rapper—first hip-hop billionaire?",
            options: ["Outkast", "T.I.", "Jay-Z", "Ludacris"],
            a: "Jay-Z",
            source: "Atlanta/Culture",
            spark: "Jay-Z became hip-hop's first billionaire—proving rap could build empires."
          },
          {
            q: "Major streaming series filmed in Atlanta?",
            options: ["Stranger Things", "The Crown", "The Handmaid's Tale", "Succession"],
            a: "The Handmaid's Tale",
            source: "Atlanta/Entertainment",
            spark: "The Handmaid's Tale was primarily shot in Atlanta—making Georgia a hub for film & TV!"
          },
          {
            q: "Produces most chocolate?",
            options: ["Belgium", "Switzerland", "Ivory Coast", "Germany"],
            a: "Ivory Coast",
            source: "World/Food",
            spark: "Ivory Coast grows the most cacao beans—the raw ingredient for chocolate!"
          }
        ]
      },
      {
        round: 7,
        title: "7th Grade",
        difficulty: 7,
        questions: [
          {
            q: "Hartsfield-Jackson—passengers per year?",
            options: ["50 million", "75 million", "100+ million", "150 million"],
            a: "100+ million",
            source: "Atlanta/Transport",
            spark: "Hartsfield-Jackson handles over 100 million passengers annually—one of the world's busiest!"
          },
          {
            q: "Atlanta got major AI facility in 2023—which company?",
            options: ["Google", "Microsoft", "Amazon", "Meta"],
            a: "Microsoft",
            source: "Atlanta/Tech",
            spark: "Microsoft opened a major AI research hub in Atlanta—putting Georgia on the AI map!"
          },
          {
            q: "Chick-fil-A started in Atlanta—what year?",
            options: ["1940", "1946", "1952", "1960"],
            a: "1946",
            source: "Atlanta/Business",
            spark: "Chick-fil-A started in Atlanta in 1946—now a national restaurant empire!"
          },
          {
            q: "Capital of Egypt and largest city in Africa?",
            options: ["Alexandria", "Cairo", "Giza", "Memphis"],
            a: "Cairo",
            source: "World/Geography",
            spark: "Cairo is home to over 20 million people—one of the world's most populous cities!"
          },
          {
            q: "Viral trend—people walking into traffic staring at phones?",
            options: ["Skull Breaker", "Phone Zombies", "Red Light Green Light", "Distracted Driver"],
            a: "Phone Zombies",
            source: "Culture/Social Media",
            spark: "The 'Phone Zombie' trend highlighted the dangers of phone distraction—a warning about tech use."
          },
          {
            q: "Best Picture at 2024 Oscars?",
            options: ["Barbie", "Killers of Flower Moon", "Oppenheimer", "American Fiction"],
            a: "Oppenheimer",
            source: "Culture/Film",
            spark: "Oppenheimer won Best Picture—a sweeping epic about the atomic age!"
          },
          {
            q: "AI company released o1 in late 2024?",
            options: ["Google", "Microsoft", "OpenAI", "Meta"],
            a: "OpenAI",
            source: "Current Events/AI",
            spark: "OpenAI's o1 model represents a breakthrough in AI reasoning and step-by-step problem solving!"
          }
        ]
      }
    ]
  }
];

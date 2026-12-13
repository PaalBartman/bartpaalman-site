// Kaartjes voor "Echt of verzonnen?". Elk kaartje: id, animal (hetzelfde dier = zelfde sleutel), status ("echt" of "verzonnen"),
// name, fact, explain en alt in NL en EN, source (bewijs voor het ware feit) en photo (bestandsnaam op Wikimedia Commons, maker, licentie).
// De foto's worden als verkleinde versie van Commons geladen; zie dierenfeiten.js.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DIERENFEITEN_CARDS = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  return [
    {
      id: "octopus", animal: "octopus", status: "echt",
      name: { nl: "Octopus", en: "Octopus" },
      fact: { nl: "Een octopus heeft drie harten: twee pompen bloed langs de kieuwen, één door de rest van het lichaam.", en: "An octopus has three hearts: two pump blood past the gills, one pumps it around the rest of the body." },
      explain: { nl: "Dat klopt. Het derde hart stopt zelfs met kloppen als de octopus zwemt, daarom kruipt hij liever.", en: "That is true. The third heart even stops beating while the octopus swims, which is why it prefers to crawl." },
      alt: { nl: "Een gewone octopus op de zeebodem.", en: "A common octopus on the sea floor." },
      source: "https://www.smithsonianmag.com/science-nature/ten-wild-facts-about-octopuses-they-have-three-hearts-big-brains-and-blue-blood-7625828/",
      photo: { file: "Pulpo (Octopus vulgaris), isla de Mouro, Santander, España, 2019-08-14, DD 30.jpg", creator: "Diego Delso", license: "CC BY-SA 4.0" }
    },
    {
      id: "wombat", animal: "wombat", status: "echt",
      name: { nl: "Wombat", en: "Wombat" },
      fact: { nl: "Een wombat poept kubusvormige keutels, en dat komt door de bouw van zijn darmen.", en: "A wombat produces cube-shaped droppings, and this comes from the way its intestines are built." },
      explain: { nl: "Onderzoekers ontdekten dat stijve en elastische delen van de darm verschillend samentrekken, waardoor hoeken ontstaan.", en: "Researchers found that stiff and elastic parts of the intestine contract differently, which creates the corners." },
      alt: { nl: "Een wombat met haar jong op Maria Island.", en: "A wombat with her young on Maria Island." },
      source: "https://www.smithsonianmag.com/smart-news/scientists-have-solved-mystery-how-wombats-poop-cubes-180976898/",
      photo: { file: "Common wombat (Vombatus ursinus tasmaniensis) female with juvenile Maria Island.jpg", creator: "Charles J. Sharp", license: "CC BY-SA 4.0" }
    },
    {
      id: "bidsprinkhaankreeft", animal: "bidsprinkhaankreeft", status: "echt",
      name: { nl: "Bidsprinkhaankreeft", en: "Mantis shrimp" },
      fact: { nl: "De knots van een bidsprinkhaankreeft slaat zo snel toe dat het water ervoor even gaat koken.", en: "A mantis shrimp's club strikes so fast that the water in front of it briefly boils." },
      explain: { nl: "De knots haalt ongeveer 80 km/u. Daarbij ontstaan bellen die met veel energie imploderen.", en: "The club reaches about 50 mph. This creates bubbles that collapse with a lot of energy." },
      alt: { nl: "Een kleurrijke bidsprinkhaankreeft op een rif.", en: "A colourful mantis shrimp on a reef." },
      source: "https://www.nationalgeographic.com/science/article/the-mantis-shrimp-has-the-worlds-fastest-punch",
      photo: { file: "Curious mantis shrimp from Gilli Banta reef.JPG", creator: "Alexander Vasenin", license: "CC BY-SA 3.0" }
    },
    {
      id: "flamingo", animal: "flamingo", status: "echt",
      name: { nl: "Flamingo", en: "Flamingo" },
      fact: { nl: "Jonge flamingo's zijn grijswit; hun roze kleur komt pas later, door wat ze eten.", en: "Young flamingos are grey-white; they only turn pink later, because of what they eat." },
      explain: { nl: "Pigmenten uit algen en pekelkreeftjes worden in het lichaam verwerkt tot roze veren. Het duurt enkele jaren voor de kuikens roze zijn.", en: "Pigments from algae and brine shrimp are processed by the body into pink feathers. It takes several years before chicks turn pink." },
      alt: { nl: "Een groep flamingo's in ondiep water.", en: "A group of flamingos in shallow water." },
      source: "https://nationalzoo.si.edu/animals/news/why-are-flamingos-pink-and-other-flamingo-facts",
      photo: { file: "Greater flamingos (Phoenicopterus roseus).jpg", creator: "Charles J. Sharp", license: "CC BY-SA 4.0" }
    },
    {
      id: "kraai", animal: "kraai", status: "echt",
      name: { nl: "Kraai", en: "Crow" },
      fact: { nl: "Kraaien herkennen individuele mensen aan hun gezicht en onthouden jarenlang wie hen kwaad deed.", en: "Crows recognise individual people by their face and remember for years who wronged them." },
      explain: { nl: "In een onderzoek van de University of Washington koppelden kraaien maskers aan een bedreigende of juist vriendelijke ervaring.", en: "In a University of Washington study, crows linked masks to either a threatening or a friendly experience." },
      alt: { nl: "Een bonte kraai aan de waterkant.", en: "A hooded crow at the water's edge." },
      source: "https://www.washington.edu/news/2012/09/10/crows-react-to-threats-in-human-like-way/",
      photo: { file: "2017.07.04.-17-Scharmuetzelsee-Bad Saarow--Nebelkraehe.jpg", creator: "Andreas Eichler", license: "CC BY-SA 4.0" }
    },
    {
      id: "narwal", animal: "narwal", status: "echt",
      name: { nl: "Narwal", en: "Narwhal" },
      fact: { nl: "De 'hoorn' van een narwal is eigenlijk een tand vol zenuwuiteinden.", en: "A narwhal's 'horn' is actually a tooth full of nerve endings." },
      explain: { nl: "Onderzoekers vonden zenuwrijk weefsel in de slagtand. Hij werkt waarschijnlijk als zintuig om de omgeving waar te nemen.", en: "Researchers found nerve-rich tissue inside the tusk. It likely works as a sense organ for perceiving the surroundings." },
      alt: { nl: "Een groep narwallen met lange slagtanden in het water.", en: "A pod of narwhals with long tusks in the water." },
      source: "https://www.pbs.org/wgbh/nova/article/narwhal-tusks-are-actually-nerve-rich-teeth/",
      photo: { file: "Pod Monodon monoceros.jpg", creator: "Kristin Laidre, NOAA", license: "Public domain" }
    },
    {
      id: "giraf", animal: "giraf", status: "verzonnen",
      name: { nl: "Giraf", en: "Giraffe" },
      fact: { nl: "Een giraf heeft veel meer nekwervels dan andere zoogdieren, ongeveer twintig.", en: "A giraffe has far more neck vertebrae than other mammals, around twenty." },
      explain: { nl: "Onjuist: een giraf heeft zeven nekwervels, net als de mens. Zijn wervels zijn gewoon enorm lang.", en: "False: a giraffe has seven neck vertebrae, just like humans. Its vertebrae are simply extremely long." },
      alt: { nl: "Angolese giraffen met jongen.", en: "Angolan giraffes with young." },
      source: "https://www.snopes.com/fact-check/giraffes-neck-bones-humans/",
      photo: { file: "Angolan giraffe (Giraffa camelopardalis angolensis) with juveniles.jpg", creator: "Charles J. Sharp", license: "CC BY-SA 4.0" }
    },
    {
      id: "luiaard", animal: "luiaard", status: "verzonnen",
      name: { nl: "Luiaard", en: "Sloth" },
      fact: { nl: "Luiaards in het wild slapen ongeveer twintig uur per dag.", en: "Wild sloths sleep about twenty hours a day." },
      explain: { nl: "Onjuist: wilde drieteenluiaards slapen gemiddeld zo'n 9,6 uur per dag. Dieren in gevangenschap slapen langer, rond 16 uur.", en: "False: wild three-toed sloths sleep about 9.6 hours a day on average. Captive animals sleep longer, around 16 hours." },
      alt: { nl: "Een drievingerige luiaard in een boom.", en: "A three-toed sloth in a tree." },
      source: "https://www.nationalgeographic.com/science/article/portable-brain-activity-recorder-shows-that-sloths-arent-all-that-sleepy",
      photo: { file: "Bradypus variegatus.jpg", creator: "Christian Mehlführer", license: "CC BY 2.5" }
    },
    {
      id: "olifant", animal: "olifant", status: "verzonnen",
      name: { nl: "Olifant", en: "Elephant" },
      fact: { nl: "Een olifant drinkt door zijn slurf, zoals wij door een rietje.", en: "An elephant drinks through its trunk, the way we drink through a straw." },
      explain: { nl: "Onjuist: een olifant zuigt water in zijn slurf en bewaart het daar. Het drinken gebeurt met de mond.", en: "False: an elephant sucks water into its trunk and stores it there. The actual drinking is done with the mouth." },
      alt: { nl: "Een Afrikaanse olifant in Etosha.", en: "An African elephant in Etosha." },
      source: "https://www.smithsonianmag.com/smart-news/elephant-trunks-can-suck-water-330-miles-hour-180977888/",
      photo: { file: "African bush elephant (Loxodonta africana) Etosha.jpg", creator: "Charles J. Sharp", license: "CC BY-SA 4.0" }
    },
    {
      id: "pinguin", animal: "pinguin", status: "verzonnen",
      name: { nl: "Pinguïn", en: "Penguin" },
      fact: { nl: "Pinguïns leven zowel op de Noordpool als op de Zuidpool.", en: "Penguins live at both the North Pole and the South Pole." },
      explain: { nl: "Onjuist: in het Noordpoolgebied leven geen pinguïns. Daar leeft de papegaaiduiker; pinguïns leven vooral op het zuidelijk halfrond.", en: "False: there are no penguins in the Arctic. Puffins live there; penguins live mostly in the southern hemisphere." },
      alt: { nl: "Een keizerspinguïn op het ijs.", en: "An emperor penguin on the ice." },
      source: "https://www.nationalgeographic.com/animals/reference/arctic-antarctica-wildlife-myths-explained/",
      photo: { file: "EmperorPenguin 2005 2592.JPG", creator: "Dbush", license: "CC BY-SA 3.0" }
    },
    {
      id: "axolotl-verspreiding", animal: "axolotl", status: "verzonnen",
      name: { nl: "Axolotl", en: "Axolotl" },
      fact: { nl: "Wilde axolotls leven in rivieren verspreid over heel Midden-Amerika.", en: "Wild axolotls live in rivers spread across all of Central America." },
      explain: { nl: "Onjuist: wilde axolotls leven vrijwel alleen in de kanalen van het Xochimilcomeer bij Mexico-Stad.", en: "False: wild axolotls are almost entirely confined to the canals of Lake Xochimilco near Mexico City." },
      alt: { nl: "Een axolotl in een aquarium.", en: "An axolotl in an aquarium." },
      source: "https://www.worldwildlife.org/resources/facts/where-do-axolotls-live-and-6-other-axolotl-facts/",
      photo: { file: "Axolotl Ambystoma mexicanum Aquarium Liège 30012016 1.jpg", creator: "Vassil", license: "CC0" }
    },
    {
      id: "honingbij-darren", animal: "honingbij", status: "verzonnen",
      name: { nl: "Honingbij", en: "Honey bee" },
      fact: { nl: "Het verzamelen van nectar wordt in een bijenvolk gedaan door de mannetjes, de darren.", en: "In a bee colony, nectar is collected by the males, called drones." },
      explain: { nl: "Onjuist: de werksters zijn vrouwtjes en doen het werk. Darren doen geen werk en wachten op paring met een koningin.", en: "False: the workers are females and do the work. Drones do no work and wait to mate with a queen." },
      alt: { nl: "Een honingbij op een bloem.", en: "A honey bee on a flower." },
      source: "https://www.nationalgeographic.com/animals/article/honey-bee-job-queen-hive-animals",
      photo: { file: "20210616 Apis mellifera 01.jpg", creator: "Flocci Nivis", license: "CC BY 4.0" }
    },
    {
      id: "beerdiertje", animal: "beerdiertje", status: "echt",
      name: { nl: "Beerdiertje", en: "Tardigrade" },
      fact: { nl: "Beerdiertjes zijn de eerste dieren waarvan bewezen is dat ze blootstelling aan open ruimte, zonder bescherming, overleven.", en: "Tardigrades were the first animals proven to survive unprotected exposure to outer space." },
      explain: { nl: "In 2007 gingen ongeveer 3000 beerdiertjes 12 dagen mee met de ESA-missie Foton-M3. Vacuüm en kosmische straling bleken geen groot probleem.", en: "In 2007 about 3,000 tardigrades spent 12 days in orbit on ESA's Foton-M3 mission. The vacuum and cosmic radiation were not a major problem for them." },
      alt: { nl: "Elektronenmicroscoopbeeld van een beerdiertje.", en: "Electron microscope image of a tardigrade." },
      source: "https://www.esa.int/Our_Activities/Human_and_Robotic_Exploration/Research/Tiny_animals_survive_exposure_to_space",
      photo: { file: "SEM image of Milnesium tardigradum in active state - journal.pone.0045682.g001-2.png", creator: "Schokraie et al.", license: "CC BY 2.5" }
    },
    {
      id: "ijsbeer", animal: "ijsbeer", status: "echt",
      name: { nl: "IJsbeer", en: "Polar bear" },
      fact: { nl: "De vacht van een ijsbeer is eigenlijk doorzichtig, en onder die vacht zit zwarte huid.", en: "A polar bear's fur is actually transparent, and the skin underneath is black." },
      explain: { nl: "De haren zijn hol en weerkaatsen licht, waardoor de vacht wit lijkt. De zwarte huid helpt waarschijnlijk warmte op te nemen.", en: "The hairs are hollow and scatter light, so the coat looks white. The black skin probably helps absorb heat." },
      alt: { nl: "Een ijsbeer loopt over drijfijs.", en: "A polar bear walks across drifting ice." },
      source: "https://oceanconservancy.org/blog/2020/02/20/polar-bears-white-fur/",
      photo: { file: "Polar bear (Ursus maritimus) in the drift ice region north of Svalbard.jpg", creator: "Andreas Weith", license: "CC BY-SA 4.0" }
    },
    {
      id: "koe", animal: "koe", status: "echt",
      name: { nl: "Koe", en: "Cow" },
      fact: { nl: "Koeien met een eigen naam geven gemiddeld meer melk dan koeien zonder naam.", en: "Cows that are called by name give more milk on average than cows that are not." },
      explain: { nl: "Onderzoekers van Newcastle University vonden op boerderijen waar koeien een naam kregen een hogere melkopbrengst. Het was een enquête, dus het bewijst geen oorzaak.", en: "Newcastle University researchers found higher milk yields on farms that name their cows. It was a survey, so it does not prove cause and effect." },
      alt: { nl: "Zwartbonte koeien op een weiland.", en: "Black-and-white Holstein cows in a meadow." },
      source: "https://ncl.ac.uk/press/articles/archive/2012/01/namesgivecowsalottabottle.html",
      photo: { file: "Holstein dairy cows.jpg", creator: "Scott Bauer, USDA ARS", license: "Public domain" }
    },
    {
      id: "snuitkever", animal: "snuitkever", status: "echt",
      name: { nl: "Snuitkever", en: "Weevil" },
      fact: { nl: "Een vrouwelijke snuitkever knaagt een gat in een noot of vrucht en legt daar haar ei in.", en: "A female weevil chews a hole into a nut or fruit and lays her egg inside." },
      explain: { nl: "De larve eet het inwendige op, verpopt en knaagt zich als volwassen kever naar buiten.", en: "The larva eats the inside, pupates, and chews its way out as an adult beetle." },
      alt: { nl: "Close-up van een snuitkever met zijn lange snuit.", en: "Close-up of a weevil with its long snout." },
      source: "https://mdc.mo.gov/node/219210",
      photo: { file: "Kaldari Curculio occidentis 01.jpg", creator: "Ryan Kaldari", license: "CC0" }
    },
    {
      id: "ringstaartmaki", animal: "ringstaartmaki", status: "echt",
      name: { nl: "Ringstaartmaki", en: "Ring-tailed lemur" },
      fact: { nl: "Mannelijke ringstaartmaki's vechten met geur: ze zwiepen hun stinkende staart naar de rivaal tot een van beiden vlucht.", en: "Male ring-tailed lemurs fight with smell: they wave scented tails at a rival until one of them runs off." },
      explain: { nl: "Ze halen hun staart langs de geurklieren op hun polsen en zwaaien die boven hun hoofd. Zo'n stinkgevecht eindigt als één mannetje opgeeft.", en: "They pull the tail through the scent glands on their wrists and wave it overhead. This stink fight ends when one male gives up." },
      alt: { nl: "Een ringstaartmaki zit rechtop met zijn gestreepte staart.", en: "A ring-tailed lemur sits upright with its striped tail." },
      source: "https://lemur.duke.edu/discover/meet-the-lemurs/ring-tailed-lemur",
      photo: { file: "Ring-tailed lemur (Lemur catta).jpg", creator: "Charles J. Sharp", license: "CC BY-SA 4.0" }
    },
    {
      id: "tapir", animal: "tapir", status: "echt",
      name: { nl: "Tapir", en: "Tapir" },
      fact: { nl: "Jonge tapirs hebben een gestreept jasje en kunnen al na een paar dagen zwemmen.", en: "Baby tapirs have a striped coat and can swim when only a few days old." },
      explain: { nl: "De strepen camoufleren het jong in het bos en verdwijnen na enkele maanden. Op ongeveer zes maanden lijkt het jong op een kleine volwassene.", en: "The stripes camouflage the calf in the forest and fade after a few months. By about six months it looks like a small adult." },
      alt: { nl: "Een Zuid-Amerikaanse tapir.", en: "A South American tapir." },
      source: "https://animals.sandiegozoo.org/node/222",
      photo: { file: "Tapirus terrestris 1.jpg", creator: "Geoff Gallice", license: "CC BY 2.0" }
    },
    {
      id: "zeeotter", animal: "zeeotter", status: "echt",
      name: { nl: "Zeeotter", en: "Sea otter" },
      fact: { nl: "Een zeeotter heeft de dichtste vacht van alle dieren: tot een miljoen haren per vierkante inch.", en: "Sea otters have the densest fur of any animal: up to one million hairs per square inch." },
      explain: { nl: "Ze hebben geen isolerend vet, dus de vacht houdt ze warm. Ze verbranden ook ongeveer drie keer zoveel calorieën als je voor hun grootte verwacht.", en: "They have no insulating blubber, so the fur keeps them warm. They also burn about three times the calories expected for their size." },
      alt: { nl: "Een zeeotter van dichtbij.", en: "A sea otter up close." },
      source: "https://www.smithsonianmag.com/science-nature/sea-otters-may-small-marine-mammals-but-their-effect-on-ecosystem-huge-180987457/",
      photo: { file: "Enhydra lutris sea otter close photo.jpg", creator: "Sowl, U.S. Fish and Wildlife Service", license: "Public domain" }
    },
    {
      id: "axolotl-regeneratie", animal: "axolotl", status: "echt",
      name: { nl: "Axolotl", en: "Axolotl" },
      fact: { nl: "Een axolotl kan een verloren poot, een stuk hart, delen van het ruggenmerg en zelfs hersendelen laten aangroeien.", en: "An axolotl can regrow a lost leg, part of its heart, parts of its spinal cord and even brain sections." },
      explain: { nl: "Dit gebeurt volgens het Marine Biological Laboratory zonder littekens. Onderzoekers bestuderen dit om te leren hoe regeneratie werkt.", en: "According to the Marine Biological Laboratory this happens without scarring. Researchers study it to learn how regeneration works." },
      alt: { nl: "Een axolotl in een aquarium.", en: "An axolotl in an aquarium." },
      source: "https://www.mbl.edu/news/axolotl-can-regrow-lost-leg-piece-its-heart-parts-its-spinal-cord-and-even-sections-its-brain-no-scarring-space-daily",
      photo: { file: "Axolotl Ambystoma mexicanum Aquarium Liège 30012016 2.jpg", creator: "Vassil", license: "CC0" }
    },
    {
      id: "hond", animal: "hond", status: "verzonnen",
      name: { nl: "Hond", en: "Dog" },
      fact: { nl: "Honden zien de wereld alleen in zwart-wit en grijstinten.", en: "Dogs see the world only in black, white and shades of grey." },
      explain: { nl: "Onjuist: honden zien wel kleur, vooral geel en blauw. Rood, oranje en groen zien ze als dofgrijsbruin, zoals bij rood-groenkleurenblindheid.", en: "False: dogs do see colour, mainly yellow and blue. Reds, oranges and greens look dull greyish-brown, similar to red-green colour blindness." },
      alt: { nl: "Een labrador retriever kijkt in de camera.", en: "A Labrador retriever looks into the camera." },
      source: "https://www.akc.org/expert-advice/lifestyle/can-dogs-see-color/",
      photo: { file: "Labrador Retriever (1210559).jpg", creator: "chiemsee2016 (Pixabay)", license: "CC0" }
    },
    {
      id: "panda", animal: "panda", status: "verzonnen",
      name: { nl: "Reuzenpanda", en: "Giant panda" },
      fact: { nl: "Een reuzenpanda eet ongeveer de helft bamboe en voor de rest vooral vlees.", en: "A giant panda eats roughly half bamboo and mostly meat for the rest." },
      explain: { nl: "Onjuist: bamboe is ongeveer 99% van het dieet. Ze eten af en toe knaagdieren, aas of insecten, maar vlees is bijzaak.", en: "False: bamboo is about 99% of the diet. They occasionally eat rodents, carrion or insects, but meat is a minor extra." },
      alt: { nl: "Een reuzenpanda in een dierentuin.", en: "A giant panda in a zoo." },
      source: "https://animals.sandiegozoo.org/animals/giant-panda",
      photo: { file: "Giant Panda Washington DC.JPG", creator: "Aaron Siirila (Asiir)", license: "CC BY-SA 3.0" }
    },
    {
      id: "hamster", animal: "hamster", status: "verzonnen",
      name: { nl: "Goudhamster", en: "Golden hamster" },
      fact: { nl: "Goudhamsters zijn echte groepsdieren: in het wild leven ze met tientallen soortgenoten samen in één gezamenlijk hol.", en: "Golden hamsters are true social animals: in the wild they live together with dozens of others in one shared burrow." },
      explain: { nl: "Onjuist: volwassen goudhamsters leven in het wild alleen, elk in een eigen hol. Ze zijn niet sociaal en kun je het best apart houden.", en: "False: adult golden hamsters live alone in the wild, each in its own burrow. They are not sociable and are best kept on their own." },
      alt: { nl: "Een goudhamster in het gras.", en: "A golden hamster in the grass." },
      source: "https://www.rspca.org.uk/adviceandwelfare/pets/rodents/hamsters",
      photo: { file: "Hamster im Gras.jpg", creator: "Tux", license: "Public domain" }
    },
    {
      id: "bever", animal: "bever", status: "verzonnen",
      name: { nl: "Bever", en: "Beaver" },
      fact: { nl: "Bevers eten vooral vis, die ze vangen in de vijver achter hun dam.", en: "Beavers mostly eat fish, which they catch in the pond behind their dam." },
      explain: { nl: "Onjuist: bevers zijn planteneters en eten blad, bast, twijgen, wortels en waterplanten. Bomen gebruiken ze vooral als bouwmateriaal voor dammen en burchten.", en: "False: beavers are herbivores that eat leaves, bark, twigs, roots and aquatic plants. They mainly use trees as building material for dams and lodges." },
      alt: { nl: "Een Amerikaanse bever bij het water.", en: "An American beaver by the water." },
      source: "https://www.nationalgeographic.com/animals/mammals/facts/beaver",
      photo: { file: "Castor canadensis.jpg", creator: "Laszlo Ilyes", license: "CC BY 2.0" }
    },
    {
      id: "geit", animal: "geit", status: "verzonnen",
      name: { nl: "Geit", en: "Goat" },
      fact: { nl: "Geiten kunnen blikjes opeten, omdat ze bijna alles kunnen verteren.", en: "Goats can eat tin cans because they can digest almost anything." },
      explain: { nl: "Onjuist: geiten eten geen blik. Het zijn kieskeurige grazers die de voedzaamste planten uitzoeken; ze proeven wel aan voorwerpen uit nieuwsgierigheid.", en: "False: goats do not eat tin cans. They are picky browsers that select the most nutritious plants; they mouth objects out of curiosity." },
      alt: { nl: "Een huisgeit.", en: "A domestic goat." },
      source: "https://modernfarmer.com/2013/09/goats-eat-tin-cans/",
      photo: { file: "Capra aegagrus hircus in isla Margarita.jpg", creator: "Wilfredo Rodríguez", license: "CC0" }
    },
    {
      id: "honingbij-koningin", animal: "honingbij", status: "verzonnen",
      name: { nl: "Honingbij", en: "Honey bee" },
      fact: { nl: "Een bijenkoningin leeft net als een werkster maar ongeveer zes weken.", en: "A honeybee queen lives only about six weeks, just like a worker." },
      explain: { nl: "Onjuist: een koningin leeft meestal 2 tot 3 jaar, soms tot 5. Zomerwerksters leven ongeveer 6 weken.", en: "False: a queen usually lives 2 to 3 years, sometimes up to 5. Summer workers live about 6 weeks." },
      alt: { nl: "Een honingbij haalt nectar uit een bloem.", en: "A honey bee collects nectar from a flower." },
      source: "https://canr.udel.edu/maarec/honey-bee-biology/the-colony-and-its-organization/",
      photo: { file: "European honey bee extracts nectar.jpg", creator: "John Severns", license: "Public domain" }
    }
  ];
});

// Measurements digitized from the two supplied architectural brochures.
// Coordinates below are in pixels of the registered plan crops, before conversion to metres.
const APARTMENT_CEILING_HEIGHT_M = 2.5;
const UNDERGROUND_PARKING_CEILING_HEIGHT_M = 2.6;
const residentialPlans = (() => {
  const rectangle = (left, top, right, bottom) => [
    [left, top], [right, top], [right, bottom], [left, bottom],
  ];
  const room = (key, name, outline, role = "room", details = {}) =>
    ({ key, name, outline, role, ...details });
  const box = (key, name, left, top, right, bottom, role, details) =>
    room(key, name, rectangle(left, top, right, bottom), role, details);
  const door = (key, name, roomA, roomB, x, y, width = 25, details = {}) =>
    ({ key, name, roomA, roomB, x, y, width, kind: "door", ...details });
  const liftDoor = (key, name, roomA, roomB, x, y, width, details = {}) =>
    door(key, name, roomA, roomB, x, y, width, { sliding: true, ...details });
  const window = (key, roomA, x, y, width = 35) =>
    ({ key, name: "Fenêtre", roomA, roomB: null, x, y, width, kind: "window" });
  const roomDoor = (key, from, to, x, y, width) =>
    door(key, "Porte intérieure", from, to, x, y, width);
  const lineY = (a, b, x) => a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
  const lineX = (a, b, y) => a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]);

  function ferrajoUpper(floor) {
    const north = floor === 2 ? 260 : 190;
    const bedTop = floor === 2 ? 422 : 337;
    const leftBedSplit = floor === 2 ? 538 : 422;
    const leftBedEnd = floor === 2 ? 650 : 540;
    const rightBedroomEnd = floor === 2 ? 650 : floor === 1 ? 540 : 600;
    const leftHallEnd = floor === 2 ? 570 : floor === 1 ? 480 : 540;
    const rightHallEnd = floor === 2 ? 570 : floor === 1 ? 480 : 523;
    const leftNorth = floor === 2 ? [[260, north], [486, north]] : [[375, north], [486, north]];
    const rightNorth = floor === 2 ? [[486, north], [711, north]]
      : [[486, north], [590, north], [590, 218], [711, 218]];
    const stair = [[475,354],[555,354],[555,480],[418,480],[418,439],[475,439]];
    const rooms = [
      room("stair", "Cage et palier", stair, "stair", { anchor: [515, 409] }),
      box("lift", "Gaine d’ascenseur", 418,385,475,439, "shaft"),
      room("left-day", "Séjour et distribution", [
        ...leftNorth,[486,354],[475,354],[475,385],[418,385],[418,leftHallEnd],
        [367,leftHallEnd],[367,bedTop],[260,bedTop],
        ...(floor === 2 ? [] : [[260,218],[375,218]]),
      ]),
      box("left-bed1", "Chambre 1", 260,bedTop,367,leftBedSplit),
      box("left-bed2", "Chambre 2", 260,leftBedSplit,367,leftBedEnd),
      room("right-day", "Séjour et distribution", [
        ...rightNorth,[711,bedTop],[600,bedTop],[600,rightHallEnd],[555,rightHallEnd],
        [555,354],[486,354],
      ]),
      box("right-bed1", "Chambre 1", 600,bedTop,711,leftBedSplit),
      box("right-bed2", "Chambre 2", 600,leftBedSplit,711,rightBedroomEnd),
    ];
    const openings = [
      liftDoor("lift-door","Porte de l’ascenseur","stair","lift",446,439,28),
      door("left-entry","Porte palière gauche","stair","left-day",418,461,26),
      door("right-entry","Porte palière droite","stair","right-day",555,463,26),
      roomDoor("left-bed-door1","left-day","left-bed1",367,floor === 2 ? 493 : 389,24),
      roomDoor("left-bed-door2","left-day","left-bed2",367,floor === 2 ? 551 : 457,24),
      roomDoor("right-bed-door1","right-day","right-bed1",600,floor === 2 ? 493 : 391,24),
      roomDoor("right-bed-door2","right-day","right-bed2",600,floor === 2 ? 550 : 456,24),
      window("left-day-north","left-day",floor === 2 ? 382 : 427,north,57),
      window("right-day-north","right-day",floor === 2 ? 570 : 547,north,57),
      window("left-day-west","left-day",260,floor === 2 ? 383 : 296,29),
      window("right-day-east","right-day",711,floor === 2 ? 383 : 295,29),
      window("left-bed-window1","left-bed1",260,floor === 2 ? 478 : 382,31),
      window("left-bed-window2","left-bed2",260,floor === 2 ? 598 : 475,39),
      window("right-bed-window1","right-bed1",711,floor === 2 ? 478 : 382,31),
      window("right-bed-window2","right-bed2",711,floor === 2 ? 598 : 475,39),
    ];
    if (floor === 0) {
      rooms.push(
        box("left-bath","Salle d’eau",418,480,496,540),
        room("left-suite","Chambre 3",[[292,540],[496,540],[496,594],[418,594],[418,650],[292,650]]),
        box("left-suite-bath","Salle de bains",418,594,496,650),
        box("right-bath","Salle d’eau",555,523,600,600),
      );
      openings.push(
        door("outside","Entrée du bâtiment",null,"stair",522,480,33),
        roomDoor("left-bath-door","left-day","left-bath",418,507,24),
        roomDoor("left-suite-door","left-day","left-suite",396,540,25),
        roomDoor("left-suite-bath-door","left-suite","left-suite-bath",418,615,24),
        roomDoor("right-bath-door","right-day","right-bath",573,523,24),
        window("left-suite-window","left-suite",292,590,72),
        window("left-suite-bath-window","left-suite-bath",470,650,25),
      );
    } else if (floor === 1) {
      rooms.push(
        box("left-bath","Salle d’eau",367,480,460,540),
        box("right-bath","Salle d’eau",514,480,600,540),
        room("south","Appartement",[[460,480],[514,480],[514,540],[711,540],[711,650],[292,650],[292,540],[460,540]]),
      );
      openings.push(
        roomDoor("left-bath-door","left-day","left-bath",393,480,24),
        roomDoor("right-bath-door","right-day","right-bath",573,480,24),
        door("south-entry","Porte palière sud","stair","south",483,480,25),
        window("south-west","south",292,594,76),
        window("south-south1","south",471,650,29),
        window("south-south2","south",654,650,51),
      );
    } else {
      rooms.push(
        box("left-bath","Salle de bains",418,480,486,570),
        box("right-bath","Salle de bains",486,480,555,570),
        box("left-bed3","Chambre 3",367,570,486,650),
        box("right-bed3","Chambre 3",486,570,600,650),
      );
      openings.push(
        roomDoor("left-bath-door","left-day","left-bath",418,523,24),
        roomDoor("right-bath-door","right-day","right-bath",555,523,24),
        roomDoor("left-bed-door3","left-day","left-bed3",388,570,24),
        roomDoor("right-bed-door3","right-day","right-bed3",578,570,24),
        window("left-bed-window3","left-bed3",440,650,37),
        window("right-bed-window3","right-bed3",541,650,37),
      );
    }
    return { rooms, openings };
  }

  function ferrajoBasement() {
    const accessY = { A: 463, B: 371 };
    const rooms = [
      box("parking","Parking commun",550,100,1134,721,"parking",{
        bays: [
          ...[101,184,262,339].map((y, i) => [590,y,142,78,i + 1,"west"]),
          ...[480,558,636].map((y, i) => [550,y,143,77,i + 5,"west"]),
          ...[101,184,262,389,467,543].map((y, i) => [952,y,142,76,i + 8,"east"]),
        ],
      }),
      box("ramp","Rampe d’accès",1134,625,1260,721,"ramp"),
      room("A-stair","A · Cage et sas",[[418,353],[550,353],[550,477],[418,477],[418,444],[476,444],[476,385],[418,385]],"stair",
        { group:"A", anchor:[512,413] }),
      box("A-lift","A · Gaine d’ascenseur",418,385,476,444,"shaft",{group:"A"}),
      room("A-corridor","A · Couloir des caves",[[376,250],[410,250],[410,353],[418,353],[418,477],[376,477],[376,400],[360,400],[360,352],[376,352]],"cellar-corridor",{group:"A"}),
      box("A-cave01","A · Cave",376,194,550,250,"cellar",{group:"A"}),
      box("A-cave02","A · Cave",410,250,550,303,"cellar",{group:"A"}),
      box("A-cave03","A · Cave",410,303,550,353,"cellar",{group:"A"}),
      box("A-cave04","A · Cave",264,225,376,289,"cellar",{group:"A"}),
      box("A-cave05","A · Cave",264,289,376,352,"cellar",{group:"A"}),
      room("A-cave06","A · Cave",[[264,352],[360,352],[360,400],[376,400],[376,432],[264,432]],"cellar",{group:"A"}),
      box("A-cave07","A · Cave",264,432,376,493,"cellar",{group:"A"}),
      room("A-laundry","A · Buanderie",[[264,493],[376,493],[376,477],[418,477],[418,548],[376,548],[376,645],[264,645]],"room",{group:"A"}),
      room("A-common","A · Local commun",[[418,477],[550,477],[550,645],[376,645],[376,548],[418,548]],"room",{group:"A"}),
      room("B-stair","B · Cage et sas",[[1187,266],[1263,266],[1263,389],[1134,389],[1134,355],[1187,355]],"stair",
        { group:"B", anchor:[1227,322] }),
      box("B-lift","B · Gaine d’ascenseur",1134,295,1187,355,"shaft",{group:"B"}),
      box("B-corridor","B · Couloir des caves",1263,100,1304,556,"cellar-corridor",{group:"B"}),
      room("B-boiler","B · Chaufferie",[[1134,100],[1263,100],[1263,266],[1187,266],[1187,295],[1134,295]],"technical",{group:"B"}),
      box("B-laundry","B · Buanderie",1134,389,1263,556,"room",{group:"B"}),
      ...[100,164,231,298,361,425,489].map((y, i, boundaries) => {
        const lot = String(i + 8).padStart(2, "0");
        return box(`B-cave${lot}`,"B · Cave",1304,y,1421,boundaries[i+1] ?? 556,"cellar",{group:"B"});
      }),
    ];
    const openings = [
      door("parking-A","Porte parking vers A","parking","A-stair",550,accessY.A,26),
      door("parking-B","Porte parking vers B","parking","B-stair",1134,accessY.B,26),
      liftDoor("parking-ramp","Porte de garage · rampe","parking","ramp",1134,673,84,
        { fraction:1 }),
      door("ramp-out","Air extérieur",null,"ramp",1260,673,88,
        { kind:"ramp", fraction:1, permanentlyOpen:true }),
      liftDoor("A-lift-door","A · Porte d’ascenseur","A-stair","A-lift",447,444,27),
      liftDoor("B-lift-door","B · Porte d’ascenseur","B-stair","B-lift",1161,355,27),
      door("A-cellar-door","A · Accès aux caves","A-stair","A-corridor",418,accessY.A,23),
      door("A-laundry-door","A · Accès buanderie","A-corridor","A-laundry",396,477,24),
      door("A-common-door","A · Accès au local commun","A-stair","A-common",490,477,25),
      door("B-laundry-door","B · Accès buanderie","B-stair","B-laundry",1201,389,25),
      door("B-cellar-door","B · Accès aux caves","B-stair","B-corridor",1263,accessY.B,23),
      door("B-tech-door","B · Porte de la chaufferie","B-corridor","B-boiler",1263,238,25),
      door("B-exterior","B · Sortie extérieure des caves","B-corridor",null,1284,100,24),
      door("B-boiler-exterior","B · Sortie extérieure chaufferie","B-boiler",null,1229,100,24),
      ...[
        ["01",394,250], ["02",410,288], ["03",410,328], ["04",376,271],
        ["05",376,322], ["06",376,418], ["07",376,453],
      ].map(([lot,x,y]) => door(`A-cave-${lot}`,"A · Porte de cave","A-corridor",`A-cave${lot}`,x,y,22)),
      ...[150,212,278,340,406,470,535].map((y,i) => {
        const lot = String(i+8).padStart(2,"0");
        return door(`B-cave-${lot}`,"B · Porte de cave","B-corridor",`B-cave${lot}`,1304,y,22);
      }),
      window("A-laundry-window","A-laundry",352,645,22),
      window("A-common-window","A-common",469,645,22),
      window("B-laundry-window","B-laundry",1183,556,22),
    ];
    return { rooms, openings };
  }

  function moliereBasement(floor) {
    const leftSlope = [[201,190],[245,603]];
    const left = y => lineX(...leftSlope,y);
    const coreTop = [[459,139],[473,304]];
    const coreBottom = [[473,304],[493,427]];
    const coreAt = y => lineX(...(y <= 304 ? coreTop : coreBottom),y);
    const tip = [567,116];
    const northEast = [[567,116],[744,269]];
    const eastAt = y => lineX(...northEast,y);
    const cave = (slot, outline) => room(`cave-${slot}`, "Cave", outline, "cellar");
    const rooms = [
      room("stair","Cage et palier",[[352,164],coreTop[0],coreTop[1],coreBottom[1],[433,427],[433,360],[370,360]],"stair",{anchor:[444,270]}),
      box("lift","Gaine d’ascenseur",370,360,433,427,"shaft"),
      room("stores","Circulation des caves",[[473,304],[744,304],[744,350],[coreAt(350),350]],"cellar-corridor"),
      room("tech",floor === -1 ? "Local technique" : floor === -2 ? "Local concierge" : "Cave",
        [coreTop[0],tip,[eastAt(215),215],[coreAt(215),215]], floor === -3 ? "cellar" : "technical"),
      cave(0,[[coreAt(350),350],[585,350],[585,427],coreBottom[1]]),
      cave(1,rectangle(585,350,668,427)),
      cave(2,rectangle(668,350,744,427)),
      cave(3,[[coreAt(215),215],[577,215],[577,304],coreTop[1]]),
      cave(4,rectangle(577,215,654,304)),
      cave(5,[[654,215],[eastAt(215),215],[744,269],[744,304],[654,304]]),
    ];
    const openings = [
      liftDoor("lift-door","Porte de l’ascenseur","stair","lift",433,396,28),
      door("stores-door","Accès aux caves","stair","stores",coreAt(327),327,26),
      door("tech-door",floor === -3 ? "Accès à la cave" : "Accès au local","stair","tech",coreAt(174),174,26),
      ...[559,598,689].map((x, i) => door(`cave-door-${i}`,"Porte de cave","stores",`cave-${i}`,x,350,22)),
      ...[557,599,675].map((x, i) => door(`cave-door-${i+3}`,"Porte de cave","stores",`cave-${i+3}`,x,304,22)),
    ];
    if (floor > -3) {
      const garage = [[left(414),414],[370,402],[370,427],[744,427],[744,1050],[245,1050],[245,603]];
      const bayStart = floor === -1 ? 1 : 11;
      rooms.push(
        room("parking", `R${floor} · Parking`, garage, "parking", {
          bays: [
            ...[245,328,411,494,577,660].map((x,i) => [x,845,83,196,bayStart+i,"south"]),
            ...[289,488,573,658].map((x,i) => [x,430,83,204,bayStart+i+6,"north"]),
          ],
        }),
        room("car-lift","Gaine du monte-voitures",[[201,190],[lineX([352,164],[370,360],175),175],[370,360],[370,402],[left(414),414]],"shaft"),
      );
      openings.push(
        door("parking-stair","Porte parking vers cage","parking","stair",466,427,30),
        liftDoor("car-lift-door","Porte du monte-voitures","parking","car-lift",288,
          lineY([left(414),414],[370,402],288),89,{height:2.1}),
      );
    } else {
      const annex = [
        [20,370,427,452,492],[27,370,492,452,559],
        [21,493,427,585,515],[22,585,427,668,515],[23,668,427,744,515],
        [26,493,559,585,645],[25,585,559,668,645],[24,668,559,744,645],
      ];
      rooms.push(
        room("annex","Couloir des caves · R-3",[[452,427],[493,427],[493,515],[744,515],[744,559],[452,559]],"cellar-corridor"),
        ...annex.map(([number,x1,y1,x2,y2]) => box(`cellar-${number}`,"Cave",x1,y1,x2,y2,"cellar")),
      );
      openings.push(
        door("annex-door","Accès au couloir inférieur des caves","stair","annex",472,427,26),
        ...[
          [20,452,466],[27,452,526],[21,513,515],[22,608,515],[23,690,515],
          [26,515,559],[25,610,559],[24,691,559],
        ].map(([number,x,y]) => door(`cellar-door-${number}`,"Porte de cave","annex",`cellar-${number}`,x,y,22)),
      );
    }
    return { rooms, openings };
  }

  function moliereGround() {
    const main = [[333,217],[446,188],[463,363],[481,455],[730,455],[730,537],[529,537],[529,863],[478,863],[478,626],[351,626],[351,482],[417,482],[417,415],[351,415]];
    const rooms = [
      room("stair","Hall, escalier et distribution",main,"stair",{anchor:[391,316]}),
      box("lift","Gaine d’ascenseur",351,415,417,482,"shaft"),
      room("car-lift","Gaine du monte-voitures",[[177,241],[333,217],[351,415],[351,451],[201,465]],"shaft"),
      room("office-ne","Bureau nord-est",[[446,188],[545,159],[730,322],[730,455],[481,455],[463,363]],"office"),
      room("office-west","Bureau ouest",[[201,465],[351,451],[351,626],[478,626],[478,898],[296,898],[296,674],[225,674]],"office"),
      box("office-east","Bureau est",529,537,730,863,"office"),
      room("office-south","Bureau sud",[[478,863],[730,863],[730,1105],[296,1105],[296,898],[478,898]],"office"),
    ];
    const openings = [
      liftDoor("lift-door","Porte de l’ascenseur","stair","lift",387,482,27),
      liftDoor("car-lift-exterior","Accès extérieur du monte-voitures",null,"car-lift",
        253,lineY([177,241],[333,217],253),94,{height:2.1,fraction:1}),
      door("north-entrance","Entrée nord",null,"stair",376,lineY([333,217],[446,188],376),38),
      door("east-entrance","Entrée est",null,"stair",730,496,36),
      door("office-west1","Porte du bureau ouest","stair","office-west",351,506,28),
      door("office-west2","Porte intérieure du bureau ouest","stair","office-west",478,673,28),
      door("office-east","Porte du bureau est","stair","office-east",529,742,29),
      door("office-south","Porte du bureau sud","stair","office-south",500,863,29),
      window("office-ne-east","office-ne",730,391,77),
      window("office-ne-diagonal","office-ne",656,lineY([545,159],[730,322],656),100),
      window("office-ne-north","office-ne",495,lineY([446,188],[545,159],495),63),
      window("office-west-window","office-west",296,770,100),
      window("office-east-window","office-east",730,673,130),
      window("office-south-east","office-south",730,976,167),
      window("office-south-west","office-south",296,1009,111),
    ];
    return {rooms,openings};
  }

  function moliereUpper() {
    const northWest = [230,171];
    const northEast = [596,91];
    const rightCorner = [786,245];
    const west = y => lineX(northWest,[286,601],y);
    const north = x => lineY(northWest,northEast,x);
    const diagonal = x => lineY(northEast,rightCorner,x);
    const tealBalconyLeft = [lineX([344,north(344)],[373,286],201),201];
    const tealBalconyRight = [lineX([468,north(468)],[522,347],174),174];
    const rooms = [
      room("stair","Cage et distribution",[[399,416],[493,416],[493,465],[577,465],[577,795],[526,795],[526,557],[399,557]],"stair",{anchor:[426,510]}),
      box("lift","Gaine d’ascenseur",399,347,468,416,"shaft"),
      room("1-day","Séjour, cuisine et entrée",[[526,795],[620,795],[620,900],[651,900],[651,920],[585,920],[585,962],[520,962],[520,1040],[345,1040],[345,825],[526,825]]),
      room("1-bed1","Chambre 1",rectangle(620,795,786,900)),
      room("1-bed2","Chambre 2",[[651,900],[706,900],[706,962],[786,962],[786,1040],[585,1040],[585,920],[651,920]]),
      room("1-bath","Salle de bains",rectangle(520,962,585,1040)),
      room("1-shower","Salle d’eau",rectangle(706,900,786,962)),
      room("2-day","Séjour et cuisine",[[478,557],[526,557],[526,825],[345,825],[345,600],[399,600],[399,638],[478,638]]),
      room("2-bed","Chambre",[[west(465),465],[399,465],[399,600],[west(600),600]]),
      room("2-bath","Salle d’eau",rectangle(399,557,478,638)),
      room("3-day","Séjour et cuisine",[[577,465],[786,465],[786,629],[675,629],[675,704],[577,704]]),
      room("3-bed","Chambre",[[675,629],[786,629],[786,795],[653,795],[653,704],[675,704]]),
      room("3-bath","Salle d’eau",rectangle(577,704,653,795)),
      room("4-day","Séjour, cuisine et entrée",[[468,north(468)],northEast,[700,diagonal(700)],[598,306],[567,306],[567,393],[545,393],[545,465],[493,465],[493,416],[468,416],[468,347],[522,347]]),
      room("4-bed1","Chambre 1",[[700,diagonal(700)],rightCorner,[786,319],[706,319],[706,350],[567,350],[567,306],[598,306]]),
      room("4-bed2","Chambre 2",[[567,350],[706,350],[706,384],[786,384],[786,465],[628,465],[628,393],[567,393]]),
      room("4-wc","Salle d’eau",rectangle(706,319,786,384)),
      room("4-bath","Salle de bains",rectangle(545,393,628,465)),
      room("5-day","Séjour, cuisine et entrée",[tealBalconyLeft,tealBalconyRight,[522,347],[399,347],[399,465],[354,465],[354,400],[west(400),400],[west(309),309],[373,286]]),
      room("5-bed","Chambre",[northWest,[344,north(344)],[373,286],[west(309),309]]),
      room("5-bath","Salle d’eau",[[west(400),400],[354,400],[354,465],[west(465),465]]),
    ];
    const openings = [
      liftDoor("lift-door","Porte de l’ascenseur","stair","lift",431,416,28),
      door("entry1","Porte palière","stair","1-day",550,795,28),
      door("entry2","Porte palière","stair","2-day",526,616,28),
      door("entry3","Porte palière","stair","3-day",577,681,28),
      door("entry4","Porte palière","stair","4-day",514,465,28),
      door("entry5","Porte palière","stair","5-day",399,444,28),
      roomDoor("1-bedroom1","1-day","1-bed1",620,875,25),
      roomDoor("1-bedroom2","1-day","1-bed2",585,941,24),
      roomDoor("1-bath-door","1-day","1-bath",548,962,24),
      roomDoor("1-wc-door","1-bed2","1-shower",706,933,24),
      roomDoor("2-bedroom","2-day","2-bed",377,600,25),
      roomDoor("2-bath-door","2-day","2-bath",478,608,24),
      roomDoor("3-bedroom","3-day","3-bed",675,673,25),
      roomDoor("3-bath-door","3-day","3-bath",601,704,25),
      roomDoor("4-bedroom1","4-day","4-bed1",567,328,24),
      roomDoor("4-bedroom2","4-day","4-bed2",567,373,24),
      roomDoor("4-wc-door","4-bed1","4-wc",706,334,22),
      roomDoor("4-bath-door","4-day","4-bath",545,422,24),
      roomDoor("5-bedroom","5-day","5-bed",356,lineY([373,286],[west(309),309],356),22),
      roomDoor("5-bath-door","5-day","5-bath",354,447,24),
      window("1-day-west","1-day",345,923,90),
      window("1-bed1-east","1-bed1",786,851,68),
      window("1-bed2-east","1-bed2",786,997,57),
      window("1-wc-east","1-shower",786,944,23),
      window("2-day-west","2-day",345,733,55),
      window("2-bed-south","2-bed",316,600,42),
      window("3-day-east","3-day",786,520,96),
      window("3-bed-east","3-bed",786,706,72),
      window("4-day-diagonal","4-day",643,diagonal(643),71),
      window("4-day-north","4-day",545,north(545),80),
      window("4-bed1-east","4-bed1",786,281,58),
      window("4-bed2-east","4-bed2",786,420,53),
      window("5-bed-north","5-bed",284,north(284),66),
      window("5-day-north","5-day",410,lineY(tealBalconyLeft,tealBalconyRight,410),65),
    ];
    return {rooms,openings};
  }

  function moliereAttic() {
    const west = y => lineX([216,298],[254,630],y);
    const north = x => lineY([216,298],[557,224],x);
    const topPoint = [557,224];
    const rooms = [
      room("stair","Cage et palier d’attique",[[380,490],[475,490],[475,537],[560,537],[560,630],[380,630]],"stair",{anchor:[427,566]}),
      box("lift","Gaine d’ascenseur",380,419,450,490,"shaft"),
      room("26-day","Séjour, cuisine et distribution",[
        [333,373],[485,373],[529,373],[600,lineY(topPoint,[712,352],600)],[712,352],[712,630],[560,630],[560,537],[475,537],[475,490],[450,490],[450,419],[380,419],[380,514],[west(514),514],[west(427),427],[333,403],
      ]),
      room("26-bed1","Chambre",[[216,298],[333,north(333)],[333,403],[west(427),427]]),
      room("26-bed2","Chambre 2",[[333,north(333)],[464,north(464)],[485,373],[333,373]]),
      room("26-bed3","Chambre 3",[[464,north(464)],topPoint,[600,lineY(topPoint,[712,352],600)],[529,373],[485,373]]),
      room("26-bath","Salle de bains",[[west(514),514],[380,514],[380,630],[254,630]]),
      room("27-day","Séjour, cuisine et distribution",[[520,630],[563,630],[563,750],[612,750],[612,808],[570,808],[570,920],[712,920],[712,1110],[415,1110],[415,925],[528,925],[528,780],[520,780]]),
      room("27-bed1","Chambre 1",[[563,630],[712,630],[712,740],[612,740],[612,750],[563,750]]),
      room("27-bed2","Chambre 2",[[612,808],[712,808],[712,920],[570,920],[570,808]]),
      box("27-bed3","Chambre 3",415,780,528,925),
      box("27-bath","Salle de bains",612,740,712,808),
      box("27-wet","Salle d’eau et rangement",415,630,520,780),
    ];
    const openings = [
      liftDoor("lift-door","Porte de l’ascenseur","stair","lift",412,490,28),
      door("entry26","Porte palière nord","stair","26-day",540,537,27),
      door("entry27","Porte palière sud","stair","27-day",541,630,27),
      roomDoor("26-bed1-door","26-day","26-bed1",333,388,24),
      roomDoor("26-bed2-door","26-day","26-bed2",423,373,24),
      roomDoor("26-bed3-door","26-day","26-bed3",509,373,24),
      roomDoor("26-bath-door","26-day","26-bath",352,514,24),
      roomDoor("27-bed1-door","27-day","27-bed1",563,715,24),
      roomDoor("27-bed2-door","27-day","27-bed2",586,808,24),
      roomDoor("27-bed3-door","27-day","27-bed3",528,808,24),
      roomDoor("27-wet-door","27-day","27-wet",520,688,24),
      roomDoor("27-bath-door","27-day","27-bath",612,776,24),
      window("26-bedroom1","26-bed1",275,north(275),61),
      window("26-bedroom2","26-bed2",414,north(414),50),
      window("26-bedroom3","26-bed3",519,north(519),57),
      window("26-day-east","26-day",712,448,76),
      window("27-bedroom1","27-bed1",712,689,56),
      window("27-bedroom2","27-bed2",712,866,56),
      window("27-bedroom3","27-bed3",415,860,67),
      window("27-day-east","27-day",712,1000,70),
      window("27-day-west","27-day",415,1000,86),
    ];
    return {rooms,openings};
  }

  const profile = (floor, elevation, height, group, shift, plan, page) =>
    ({floor,elevation,height,group,shift,plan,page});
  const moliereFloors = [
    profile(-3,-8.56,2.25,"",[32,-10],moliereBasement(-3),5),
    profile(-2,-6.06,UNDERGROUND_PARKING_CEILING_HEIGHT_M,"",[32,-10],moliereBasement(-2),6),
    profile(-1,-3.06,UNDERGROUND_PARKING_CEILING_HEIGHT_M,"",[32,-10],moliereBasement(-1),7),
    profile(0,0,2.67,"",[48,-67],moliereGround(),8),
    profile(1,3.06,APARTMENT_CEILING_HEIGHT_M,"",[0,0],moliereUpper(),9),
    profile(3,8.78,APARTMENT_CEILING_HEIGHT_M,"",[0,0],moliereUpper(),11),
    profile(6,17.36,APARTMENT_CEILING_HEIGHT_M,"",[19,-72],moliereAttic(),14),
  ];
  return {
    ferrajo: {
      title:"Résidence · R-1 à R+2",
      source:"Plans architecturaux · p. 14–16 et 18–19",
      pixelsPerMetre:28.3464567,
      origin:[264,100],
      floors:[
        profile(-1,-2.75,UNDERGROUND_PARKING_CEILING_HEIGHT_M,"",[0,0],ferrajoBasement(),19),
        ...[0,1,2].flatMap(floor => [
          profile(floor,floor*2.85,APARTMENT_CEILING_HEIGHT_M,"A",[0,0],ferrajoUpper(floor),14+floor),
          profile(floor,floor*2.85,APARTMENT_CEILING_HEIGHT_M,"B",[714,-89],ferrajoUpper(floor),14+floor),
        ]),
      ],
      routes:[
        { name:"Escalier A", key:"stair-a", type:"stair", stops:[[-1,"A-stair"],[0,"stair","A"],[1,"stair","A"],[2,"stair","A"]] },
        { name:"Escalier B", key:"stair-b", type:"stair", stops:[[-1,"B-stair"],[0,"stair","B"],[1,"stair","B"],[2,"stair","B"]] },
        { name:"Gaine d’ascenseur A", key:"lift-a", type:"lift", stops:[[-1,"A-lift"],[0,"lift","A"],[1,"lift","A"],[2,"lift","A"]] },
        { name:"Gaine d’ascenseur B", key:"lift-b", type:"lift", stops:[[-1,"B-lift"],[0,"lift","B"],[1,"lift","B"],[2,"lift","B"]] },
      ],
      fire:[-1,"parking",[665,224]],
      access:"parking-A",
      objectives:[
        "Le participant identifie les voies de propagation entre le parking commun et les deux bâtiments.",
        "Le participant compare les débits au parking et dans chaque cage après modification des ouvrants.",
      ],
      description:"Deux immeubles A et B de sept logements chacun, sur trois niveaux résidentiels. Le parking, au R-1, dessert deux cages distinctes. Chaque immeuble possède sa gaine d’ascenseur. Les caves et locaux communs bordent le parking.",
      assumptions:[
        "Contours relevés sur les plans au 1:200 et arrondis. Les traits représentent les axes des murs. Les surfaces calculées peuvent différer des surfaces de vente.",
        "Hauteurs de référence de 2,60 m au niveau du parking et de 2,50 m aux niveaux de logements. Dénivelés estimés à 2,75 m puis 2,85 m. Les dimensions non cotées des ouvrants sont estimées.",
        "Fenêtres principales représentées. Les logements côté sud au R+1 sont traités comme un volume chacun. Les armoires, balcons, soupiraux non identifiables et gaines d’extraction hors plans ne sont pas des connexions du modèle.",
        "La rampe extérieure est projetée au niveau du parking. Sa pente est simplifiée dans les calculs de pression.",
        "L’ouvrabilité des coupoles des cages au R+2 est inconnue.",
      ],
    },
    moliere: {
      title:"Résidence R-3, R+4, Att.",
      archiveTitle:"Résidence · Plan enregistré",
      source:"Plans architecturaux · p. 5–15 et 27",
      pixelsPerMetre:34.3,
      origin:[230,116],
      floors:moliereFloors,
      routes:[
        { name:"Escalier principal", key:"stair", type:"stair", stops:moliereFloors.map(({floor})=>[floor,"stair"]) },
        { name:"Gaine d’ascenseur", key:"lift", type:"lift", stops:moliereFloors.map(({floor})=>[floor,"lift"]) },
        { name:"Gaine du monte-voitures", key:"car-lift", type:"car-lift", stops:[[-2,"car-lift"],[-1,"car-lift"],[0,"car-lift"]] },
      ],
      fire:[-2,"parking",[349,922]],
      access:"parking-stair",
      objectives:[
        "Le participant distingue les deux trajets entre parkings, par la cage ou par la gaine du monte-voitures.",
        "Le participant compare la propagation et les débits avant et après une action sur un ouvrant ou un ventilateur.",
      ],
      description:"Deux parkings de dix places aux niveaux R-1 et R-2, des caves au R-3, des bureaux au rez-de-chaussée et des logements aux étages et à l’attique. Le monte-voitures et l’ascenseur pour personnes sont des gaines distinctes.",
      assumptions:[
        "Contour et façades obliques relevés sur les plans. L’échelle est calée sur les largeurs cotées de 14,70 m au parking et 13,00 m aux étages. Les liaisons d’escalier et d’ascenseur reprennent les dénivelés des plans entre les niveaux représentés.",
        "Les altitudes proviennent des plans et de la coupe AA. Hauteurs de référence de 2,60 m aux niveaux de parking et de 2,50 m aux niveaux de logements. Les hauteurs des niveaux de caves et de bureaux sont estimées en déduisant les dalles. Les ouvertures intérieures illisibles ne sont pas ajoutées, notamment l’accès du bureau nord-est depuis le hall.",
        "Le monte-voitures ne dessert que le RDC et les deux parkings. Aucune rampe ni ouverture directe ne relie les deux parkings. Les portes de gaine sont des ouvrants du scénario. Les cabines et les asservissements des portes ne sont pas modélisés.",
      ],
    },
  };
})();

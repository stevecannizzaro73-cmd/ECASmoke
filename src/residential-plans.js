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
            ...[488,573,658].map((x,i) => [x,430,83,204,bayStart+i+7,"north"]),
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

  // Rez, R-1 and R-2 share one frame in metres: x runs along the building axis,
  // y across it, with the origin at the north-west corner of the Rez outline.
  const levelsOnParking = (() => {
    // The Rez sheet (coordinates at 110 dpi) is taken at 1:500 and rotated by 11.3°.
    const rezMetres = 0.115455;
    const rez = (x, y) => {
      const dx = x - 360, dy = y - 528;
      return [(0.9806 * dx - 0.1959 * dy) * rezMetres, (0.1959 * dx + 0.9806 * dy) * rezMetres];
    };
    // The parking sketch is not to scale. Each axis is fitted to the underground
    // outline dotted on the Rez sheet.
    const sketchWidth = 45.5;
    // At the author's request the south aisle is wider than on the sketch, on all
    // levels, so that the ramp to R-2 is as wide as the entrance ramp.
    const widening = 2.5;
    const width = sketchWidth + widening;
    const X = y => (1200 - y) * 0.0929;
    const Y = x => (x - 105) * sketchWidth / 603 + widening * Math.min(1, Math.max(0, (x - 583) / 54));
    const at = (x, y) => [X(y), Y(x)];
    const face = 59.46;
    const northEast = [81.53, 4.4], apex = [92.3, 42.7], bend = [65.24, 47.2];
    const outer = x => [lineX(northEast, apex, Y(x)), Y(x)];
    const north = y => [X(y), Math.max(0, lineY([face, 0], northEast, X(y)))];
    const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const area = (key, name, points, role, details) => room(key, name, points, role, details);
    const block = (key, name, left, top, right, bottom, role, details) =>
      area(key, name, [at(left, top), at(right, top), at(right, bottom), at(left, bottom)], role, details);
    const opening = (key, name, a, b, x, y, size = 0.9, details = {}) =>
      door(key, name, a, b, ...at(x, y), size, details);

    // Vertical shafts and stairs reused unchanged on the three levels.
    const coreStair = [at(297,595),at(373,595),at(373,687),at(303,687),at(303,660),at(297,660)];
    const vertical = () => [
      block("stair-north","Escalier nord",105,725,148,812,"stair"),
      block("stair-south","Escalier sud",672,725,708,812,"stair"),
      block("stair-north-west","Escalier nord-ouest",105,1138,168,1200,"stair"),
      block("stair-west","Escalier ouest",372,1138,432,1200,"stair"),
      block("stair-south-west","Escalier sud-ouest",650,1138,708,1200,"stair"),
      area("stair-core","Escalier du noyau",coreStair,"stair",{anchor:at(335,630)}),
      block("lift-1","Ascenseur 1",330,687,373,727,"shaft"),
      block("lift-2","Ascenseur 2",330,727,373,766,"shaft"),
      block("lift-3","Ascenseur 3",448,687,487,727,"shaft"),
      block("lift-4","Ascenseur 4",448,727,487,766,"shaft"),
    ];
    const lobbyDoors = () => [
      ...[[1,373,707],[2,373,746],[3,448,707],[4,448,746]].map(([n,x,y]) =>
        liftDoor(`lift-door-${n}`,`Porte de l’ascenseur ${n}`,"lobby",`lift-${n}`,...at(x,y),1.1)),
      opening("stair-core","Porte de l’escalier du noyau","lobby","stair-core",373,668),
    ];

    // Two smoke shafts stand side by side against the outer wall. The R-1 shaft starts
    // at R-1. The R-2 shaft passes R-1 without an opening there.
    const ventShaft = (from, to) => [outer(from), outer(to),
      [outer(to)[0] + 3.4, outer(to)[1] - 1], [outer(from)[0] + 3.4, outer(from)[1] - 1]];
    const ventShafts = {1:ventShaft(458,503), 2:ventShaft(503,548)};
    const ventLevels = floor => floor === -2 ? [2] : [1,2];
    const ventRooms = floor => ventLevels(floor).map(n =>
      area(`vent-s${n}`,`Conduit d’exutoire R-${n}`,ventShafts[n],"room",{anchor:mix(ventShafts[n][0],ventShafts[n][2],0.5)}));
    const ventMarks = floor => ventLevels(floor).map(n =>
      ({kind:"vent",points:ventShafts[n],label:`Exutoire R-${n}`,labelBelow:n === 2}));

    // A ramp has two lanes. Both borders run from its far end to its mouth. Traffic
    // keeps right, so cars entering at the mouth follow the border named first.
    const along = (line, t) => {
      const lengths = line.slice(1).map((point, i) => Math.hypot(point[0] - line[i][0], point[1] - line[i][1]));
      let rest = t * lengths.reduce((sum, length) => sum + length, 0);
      let i = 0;
      while (i < lengths.length - 1 && rest > lengths[i]) rest -= lengths[i++];
      return mix(line[i], line[i + 1], rest / lengths[i]);
    };
    const lanes = (entering, leaving, from = 0.12, to = 0.92) => {
      const track = (side, a, b) => Array.from({length:13}, (_, i) => {
        const t = a + (b - a) * i / 12;
        return mix(along(entering,t), along(leaving,t), side);
      });
      return [{points:track(0.5,from,to)},
        {kind:"arrow",points:track(0.25,to,from)}, {kind:"arrow",points:track(0.75,from,to)}];
    };

    function parkingLevel(floor) {
      let number = 0;
      // Stalls removed by the author. The others keep their numbers.
      const removed = [41,51,61,71];
      const stalls = (left, right, from, to, count, back) => Array.from({length:count}, (_, i) => {
        const step = (from - to) / count;
        return [X(from - i * step), Y(left), step * 0.0929, Y(right) - Y(left), ++number, back];
      }).filter(stall => !removed.includes(stall[4]));
      const niche = at(357,322);
      const rooms = [
        ...vertical(),
        area("park-ne","Parking nord-est",[
          [X(632),0],[face,0],north(477),at(181,477),outer(181),outer(318),at(345,380),
          at(285,397),at(285,474),at(297,474),at(297,632),
        ],"parking",{ anchor:at(212,400), bays:[
          ...stalls(115,181,632,477,5,"north"), ...stalls(239,297,632,474,5,"south"),
        ]}),
        area("park-se","Parking sud-est",[
          at(527,632),[X(632),width],[face,width],bend,apex,outer(357),niche,at(373,324),at(373,412),at(402,412),
          at(402,335),at(440,328),at(474,403),at(545,385),at(545,478),at(527,478),
        ],"parking",{ anchor:at(570,350), bays:[
          ...stalls(527,583,632,478,5,"north"), ...stalls(641,707,632,515,4,"south"),
        ]}),
        area("park-west","Parking ouest",[
          [X(632),0],at(297,632),at(297,660),at(303,660),at(303,766),at(510,766),at(510,660),at(527,660),
          at(527,632),[X(632),width],at(708,725),at(640,725),at(640,812),at(708,812),
          at(708,1138),at(105,1138),at(105,812),at(182,812),at(182,725),at(105,725),
        ],"parking",{ anchor:at(410,960), bays:[
          ...stalls(115,181,722,632,3,"north"), ...stalls(239,297,722,632,3,"south"),
          ...stalls(527,583,725,632,3,"north"), ...stalls(641,707,722,632,3,"south"),
          ...stalls(110,176,1083,815,9,"north"),
          ...stalls(252,310,1113,815,10,"south"), ...stalls(310,371,1113,815,10,"north"),
          ...stalls(446,508,1113,815,10,"south"), ...stalls(508,567,1113,815,10,"north"),
          ...stalls(637,703,1083,815,9,"south"),
        ]}),
        area("ramp-side","Local de sortie nord-est",[north(477),at(181,477),outer(181),northEast],"room"),
        block("lock-north","Sas nord",148,725,182,812,"room"),
        block("lock-south","Sas sud",640,725,672,812,"room"),
        area("east-cell","Local est",[outer(318),outer(357),niche,mix(outer(318),at(345,380),0.35)],"room"),
        area("core-north","Locaux du noyau nord",[
          mix(outer(318),at(345,380),0.35),niche,at(373,324),at(373,595),at(297,595),at(297,474),
          at(285,474),at(285,397),at(345,380),
        ],"technical"),
        block("duct-1","Gaine 1",373,412,402,449,"shaft"),
        block("duct-2","Gaine 2",373,449,402,476,"shaft"),
        area("core-east","Local noyau est",[at(402,335),at(440,328),at(474,403),at(474,437),at(402,437)],"room"),
        area("core-mid","Local noyau centre",[at(402,437),at(437,437),at(437,507),at(373,507),at(373,476),at(402,476)],"room"),
        area("hall","Dégagement du noyau",[
          at(373,507),at(437,507),at(437,437),at(474,437),at(474,650),at(373,650),
        ],"room"),
        // Photos show a block beside the ramp to R-2, with a plant room door then a stair door.
        area("stair-south-east","Escalier sud-est",[at(474,420),at(474,403),at(545,385),at(545,420)],"stair",{anchor:at(515,407)}),
        block("core-south-4","Local sud 4",474,420,545,478,"room"),
        block("core-south-1","Local sud 1",474,478,527,537,"room"),
        block("core-south-2","Local sud 2",474,537,527,593,"room"),
        area("core-south-3","Local sud 3",[
          at(474,593),at(527,593),at(527,660),at(510,660),at(510,687),at(448,687),at(448,650),at(474,650),
        ],"room"),
        block("lobby","Palier des ascenseurs",373,650,448,766,"room"),
        block("duct-north","Gaine nord",303,687,330,766,"shaft"),
        block("duct-south","Gaine sud",487,687,510,766,"shaft"),
        ...ventRooms(floor),
        block("west-1","Local ouest 1",168,1138,280,1200,"room"),
        block("west-2","Local ouest 2",280,1138,333,1200,"room"),
        block("west-lock-north","Sas nord-ouest",333,1138,372,1200,"room"),
        block("west-lock-south","Sas sud-ouest",432,1138,467,1200,"room"),
        block("west-3","Local ouest 3",467,1138,545,1200,"room"),
        block("west-4","Local ouest 4",545,1138,650,1200,"room"),
      ];
      const openings = [
        // Photos show a concrete wall across each wing. Its sliding door covers only
        // the driving aisle, below a lintel. Width and height are read from the photos.
        opening("fire-door-north","Porte coupe-feu nord","park-ne","park-west",210,632,6,{sliding:true,height:2.2}),
        opening("fire-door-south","Porte coupe-feu sud","park-se","park-west",612,632,6,{sliding:true,height:2.2}),
        door("vent",`Prise de l’exutoire R${floor}`,"park-se",`vent-s${-floor}`,...mix(ventShafts[-floor][0],ventShafts[-floor][1],0.5),1,
          {sliding:true,height:1}),
        ...lobbyDoors(),
        opening("lobby-west","Porte du palier vers le parking","park-west","lobby",410,766,1.8),
        opening("lobby-hall","Porte double du dégagement","lobby","hall",410,650,1.8),
        opening("ramp-side","Porte de sortie nord-est","park-ne","ramp-side",181,458),
        opening("lock-north","Porte du sas nord","park-west","lock-north",165,725),
        opening("lock-south","Porte du sas sud","park-west","lock-south",656,725),
        opening("stair-north","Porte de l’escalier nord","lock-north","stair-north",148,740),
        opening("stair-south","Porte de l’escalier sud","lock-south","stair-south",672,740),
        opening("north-west","Porte de l’escalier nord-ouest","park-west","stair-north-west",150,1138),
        opening("south-west","Porte de l’escalier sud-ouest","park-west","stair-south-west",664,1138),
        opening("west-lock-north","Porte du sas nord-ouest","park-west","west-lock-north",347,1138),
        opening("west-lock-south","Porte du sas sud-ouest","park-west","west-lock-south",452,1138),
        opening("stair-north-west-side","Porte de l’escalier ouest","west-lock-north","stair-west",372,1165),
        opening("stair-south-west-side","Porte de l’escalier ouest","west-lock-south","stair-west",432,1165),
        opening("west-1","Porte du local ouest 1","park-west","west-1",208,1138,1.2),
        opening("west-2","Porte du local ouest 2","west-1","west-2",280,1152),
        opening("west-3","Porte du local ouest 3","west-4","west-3",545,1152),
        opening("west-4","Porte du local ouest 4","park-west","west-4",610,1138),
        opening("stair-south-east","Porte de l’escalier sud-est","park-se","stair-south-east",545,396),
        opening("core-south-4","Porte du local sud 4","park-se","core-south-4",545,428),
        ...(floor === -2 ? [opening("core-north","Porte double des locaux du noyau","park-ne","core-north",285,440,1.8)] : []),
        opening("core-south-1","Porte du local sud 1","hall","core-south-1",474,505),
        opening("core-south-2","Porte du local sud 2","hall","core-south-2",474,552),
        opening("core-south-3","Porte du local sud 3","hall","core-south-3",474,620),
      ];
      const slope = t => mix(apex, bend, t);
      const length = Math.hypot(bend[0] - apex[0], bend[1] - apex[1]);
      const inward = [(bend[1] - apex[1]) / length * -5, (bend[0] - apex[0]) / length * 5];
      const inner = t => slope(t).map((value, axis) => value + inward[axis]);
      const middle = [outer(420), outer(490), at(543,385.5), at(474,403)];
      const upper = [
        [outer(240),at(212,345),at(190,372),at(182,410)],
        [at(278,398),at(258,420),at(247,445),at(240,472)],
      ];
      const marks = [
        {points:[inner(0),inner(1)]},
        ...Array.from({length:9}, (_, i) => ({points:[slope(i / 8),inner(i / 8)]})),
        ...(floor === -1 ? [] : [
          {points:[middle[0],middle[3]]}, {points:[middle[1],middle[2]]},
          ...[1,2].map(i => ({points:[mix(middle[0],middle[3],i/3),mix(middle[1],middle[2],i/3)]})),
        ]),
        {points:[outer(265),at(293,395)]},
        {kind:"ramp",points:upper[0]}, {kind:"ramp",points:upper[1]},
        ...lanes(upper[1],upper[0],0.12,0.7),
        {kind:"label",points:[[70.9,7]],label:floor === -1 ? "Entrée parking" : "Rampe vers R-1"},
        ...ventMarks(floor),
      ];
      // Oblique stalls as corners: both ends of the side against the wall, then the aisle side.
      const obliqueStalls = [
        ...Array.from({length:8}, (_, i) => [slope(i / 8),slope((i + 1) / 8),inner((i + 1) / 8),inner(i / 8)]),
        ...(floor === -1 ? [] : [0,1,2].map(i => [
          mix(middle[0],middle[3],i/3),mix(middle[0],middle[3],(i+1)/3),
          mix(middle[1],middle[2],(i+1)/3),mix(middle[1],middle[2],i/3)])),
      ];
      const rampWidth = 6.3;
      if (floor === -1) {
        // The ramp to R-2 follows the line traced by the author on the R-1 plan, with the
        // width of the entrance ramp. The mouth is kept clear of the oblique stalls.
        const smooth = points => [0,1].reduce(line => [line[0],
          ...line.slice(1).flatMap((point, i) => [mix(line[i],point,0.25),mix(line[i],point,0.75)]),
          line.at(-1)], points);
        const axis = smooth([[84.3,25.8],[84.8,28.4],[84.3,31.5],[82.3,34.5],[79.8,36.2],[77.2,37]]);
        const border = side => axis.map((point, i) => {
          const from = axis[Math.max(0, i - 1)], to = axis[Math.min(axis.length - 1, i + 1)];
          const reach = side * rampWidth / 2 / Math.hypot(to[0] - from[0], to[1] - from[1]);
          return [point[0] - (to[1] - from[1]) * reach, point[1] + (to[0] - from[0]) * reach];
        });
        const lower = [border(1), border(-1)];
        marks.push(
          {kind:"ramp",points:lower[0]}, {kind:"ramp",points:lower[1]},
          ...lanes(lower[1],lower[0]),
          {kind:"label",points:[[77.9,28.9]],label:"Rampe R-1 ↔ R-2"},
        );
      }
      // The rooms along the west wall and the plant rooms of the core carry no label on the plan.
      const unlabelled = /^(west-|stair-(north-west|west|south-west)$|core-|duct-)/;
      for (const room of rooms) if (unlabelled.test(room.key)) room.unlabelled = true;
      return {rooms, openings, marks, obliqueStalls};
    }

    function groundLevel() {
      const west = X(766), east = X(650), coreNorth = 9.8, coreSouth = 33.6;
      const patio = [[12.3,13.9],[36.05,13.9],[36.05,31.3],[12.3,31.3]];
      const ramp = [[575,1012],[640,940],[738,705],[742,635],[785,618],[835,640],[860,690],[848,725],[783,884]]
        .map(([x, y]) => rez(850 + x / 2.7273, 400 + y / 2.7273));
      // The hall surrounds the patio and the core. Its outline reaches both through
      // two slits of 2 mm. No wall is drawn along a slit.
      const slit = 0.001, slitWest = 17, slitEast = 20;
      const around = [
        [0,slitWest + slit],[patio[0][0],slitWest + slit],patio[3],patio[2],[patio[1][0],slitEast + slit],
        [west,slitEast + slit],[west,coreSouth],[east,coreSouth],[east,Y(373)],at(373,595),at(297,595),
        [east,Y(297)],[east,coreNorth],[west,coreNorth],[west,slitEast - slit],
        [patio[1][0],slitEast - slit],patio[1],patio[0],[patio[0][0],slitWest - slit],[0,slitWest - slit],
      ];
      const rooms = [
        ...vertical(),
        area("hall","Rez · Volume principal",[
          [X(1138),0],[X(812),0],at(148,812),at(148,725),[X(725),0],[face,0],[face,width],
          [X(725),width],at(672,725),at(672,812),[X(812),width],
          [X(1138),width],at(650,1138),at(650,1200),at(432,1200),at(432,1138),at(372,1138),at(372,1200),
          ...around,at(168,1200),at(168,1138),
        ],"room"),
        ...ventRooms(0),
        area("core-north","Noyau nord",[
          [west,coreNorth],[west,Y(330)],at(330,687),at(303,687),at(303,660),at(297,660),[east,Y(297)],[east,coreNorth],
        ],"room"),
        area("core-south","Noyau sud",[
          at(487,766),[west,coreSouth],[east,coreSouth],at(448,650),at(448,687),at(487,687),
        ],"room"),
        block("lobby","Palier des ascenseurs",373,650,448,766,"room"),
        area("gallery","Galerie",[[face,0.8],[63.1,0.8],[63.1,41.2],[face,41.2]],"room"),
        area("canopy","Avancée",[[63.1,0.8],[67.66,35.5],[63.1,36]],"room"),
        area("ramp-p","Rampe P",ramp,"parking",{bays:[],anchor:rez(1138,650)}),
      ];
      const street = mix(ramp[0], ramp[8], 0.5);
      const openings = [
        ...lobbyDoors(),
        opening("lobby-west","Porte ouest du palier","hall","lobby",410,766,1.8),
        opening("lobby-east","Porte est du palier","hall","lobby",410,650,1.8),
        door("core-north","Porte du noyau nord","hall","core-north",45,coreNorth,0.9),
        door("core-south","Porte du noyau sud","hall","core-south",45,coreSouth,0.9),
        opening("stair-north","Porte de l’escalier nord","hall","stair-north",148,768),
        opening("stair-south","Porte de l’escalier sud","hall","stair-south",672,768),
        opening("stair-north-west","Porte de l’escalier nord-ouest","hall","stair-north-west",150,1138),
        opening("stair-west","Porte de l’escalier ouest","hall","stair-west",402,1138),
        opening("stair-south-west","Porte de l’escalier sud-ouest","hall","stair-south-west",664,1138),
        door("patio","Porte du patio","hall",null,patio[1][0],26,1.8),
        door("gallery","Porte de la galerie","hall","gallery",face,21,1.8),
        door("canopy","Porte de l’avancée","gallery","canopy",63.1,30,1.8),
        door("gallery-out","Entrée du bâtiment","gallery",null,63.1,38.6,1.8),
        door("ramp-out","Entrée de la rampe P",null,"ramp-p",...street,6,
          {kind:"ramp",fraction:1,permanentlyOpen:true}),
      ];
      const line = points => points.map(point => rez(...point));
      const marks = [
        {kind:"footprint",points:[[face,0],northEast,apex,bend,[face,width]]},
        {kind:"green",points:patio,label:"Patio · à l’air libre"},
        ...ventMarks(0),
        ...lanes([5,6,7,8].map(i => ramp[i]),[3,2,1,0].map(i => ramp[i]),0.05,0.95),
        {points:line([[1015,709],[1023,467],[1160,441],[1239,658],[1138,723]])},
        {points:line([[1061,770],[1068,507],[1137,494],[1193,585]])},
      ];
      return {rooms, openings, marks};
    }
    return {parkingLevel, groundLevel};
  })();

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
      description:"Deux parkings de neuf places aux niveaux R-1 et R-2, des caves au R-3, des bureaux au rez-de-chaussée et des logements aux étages et à l’attique. Le monte-voitures et l’ascenseur pour personnes sont des gaines distinctes.",
      assumptions:[
        "Contour et façades obliques relevés sur les plans. L’échelle est calée sur les largeurs cotées de 14,70 m au parking et 13,00 m aux étages. Les liaisons d’escalier et d’ascenseur reprennent les dénivelés des plans entre les niveaux représentés.",
        "Les altitudes proviennent des plans et de la coupe AA. Hauteurs de référence de 2,60 m aux niveaux de parking et de 2,50 m aux niveaux de logements. Les hauteurs des niveaux de caves et de bureaux sont estimées en déduisant les dalles. Les ouvertures intérieures illisibles ne sont pas ajoutées, notamment l’accès du bureau nord-est depuis le hall.",
        "Le monte-voitures ne dessert que le RDC et les deux parkings. Aucune rampe ni ouverture directe ne relie les deux parkings. Les portes de gaine sont des ouvrants du scénario. Les cabines et les asservissements des portes ne sont pas modélisés.",
      ],
    },
    levels: {
      title:"Bâtiment sur parking · Rez, R-1, R-2",
      source:"Plan du Rez et esquisse du niveau bas S3",
      frame:[[0,0],[95.3,48]],
      floorLabels:{"0":"Rez","-1":"R-1","-2":"R-2"},
      pixelsPerMetre:1,
      origin:[0,0],
      floors:[
        profile(-2,-6,UNDERGROUND_PARKING_CEILING_HEIGHT_M,"",[0,0],levelsOnParking.parkingLevel(-2),1),
        profile(-1,-3,UNDERGROUND_PARKING_CEILING_HEIGHT_M,"",[0,0],levelsOnParking.parkingLevel(-1),1),
        profile(0,0,3,"",[0,0],levelsOnParking.groundLevel(),1),
      ],
      routes:[
        ...[["north","nord"],["south","sud"],["north-west","nord-ouest"],["west","ouest"],["south-west","sud-ouest"],["core","du noyau"]]
          .map(([key,name]) => ({name:`Escalier ${name}`,key:`stair-${key}`,type:"stair",
            stops:[-2,-1,0].map(floor => [floor,`stair-${key}`])})),
        {name:"Escalier sud-est",key:"stair-south-east",type:"stair",stops:[-2,-1].map(floor => [floor,"stair-south-east"])},
        ...[1,2,3,4].map(n => ({name:`Gaine d’ascenseur ${n}`,key:`lift-${n}`,type:"lift",
          stops:[-2,-1,0].map(floor => [floor,`lift-${n}`])})),
        {name:"Rampe intérieure",key:"ramp-inner",type:"ramp",stops:[[-2,"park-ne"],[-1,"park-se"]]},
        {name:"Rampe P",key:"ramp-p",type:"ramp",stops:[[-1,"park-ne"],[0,"ramp-p"]]},
        {name:"Conduit d’exutoire R-1",key:"vent-s1",type:"vent",stops:[[-1,"vent-s1"],[0,"vent-s1"]]},
        {name:"Conduit d’exutoire R-2",key:"vent-s2",type:"vent",stops:[-2,-1,0].map(floor => [floor,"vent-s2"])},
      ],
      roofVents:[1,2].map(n => ({floor:0,key:`vent-s${n}`,name:`Exutoire R-${n} · grille dans la pelouse`,width:1,outletHeight:0})),
      openAtStart:[-1,-2].flatMap(floor => ["vent","fire-door-north","fire-door-south"].map(key => [floor,key])),
      objectives:["Préparer un exercice sur trois niveaux avec deux portes coupe-feu par sous-sol."],
      description:"Rez posé sur deux niveaux de parking identiques, R-1 et R-2. Chaque sous-sol a son exutoire vers l’extérieur. Deux portes coupe-feu séparent les deux ailes est du parking ouest à chaque sous-sol.",
      assumptions:[
        "Échelle du Rez supposée à 1:500 sur A3. L’esquisse du parking, hors échelle, est calée sur le contour souterrain en pointillé du Rez, avec un facteur propre à chaque axe. À la demande de l’auteur, le bâtiment est élargi de 2,50 m dans l’allée sud, et davantage à l’angle sud-est, sur tous les niveaux.",
        "R-1 et R-2 reprennent la même esquisse. Hauteur libre de 2,60 m et dénivelé de 3 m estimés. Au Rez, la position des escaliers et des ascenseurs est reportée depuis les sous-sols.",
        "R-1 a deux rampes : l’entrée P, couverte, arrive dans l’aile nord-est et la rampe vers R-2 part de l’aile sud-est. Leur position est déduite des photos et leur largeur est la même. Le patio est à l’air libre. Au Rez, la position des portes est supposée.",
        "Chaque porte coupe-feu est une porte coulissante de 6 × 2,20 m sur l’allée, dans un mur en béton. Ces dimensions sont estimées sur photo.",
        "L’escalier sud-est, vu sur photo à côté de la rampe, relie R-1 et R-2. Sa sortie au Rez n’est pas connue et n’est pas représentée.",
        "Deux exutoires séparés débouchent par des grilles dans la pelouse, l’un depuis R-2, l’autre depuis R-1. Chaque exutoire mesure 1 × 1 m. La même section est appliquée à la prise et au conduit. Leur sortie est calculée au niveau du sol.",
      ],
    },
  };
})();

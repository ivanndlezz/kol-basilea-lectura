// Editorial seed for the Atlas. Numbers are order of first textual mention, not dates.
// Stable IDs identify individuals, including homonyms. The list is not a census.
const rows = [
 [1,"Adán","2:19"],[2,"Eva","3:20",null,"f"],[3,"Caín","4:1",1],[4,"Abel","4:2",1],
 [5,"Enoc","4:17",3],[6,"Irad","4:18",5],[7,"Mehujael","4:18",6],[8,"Metusael","4:18",7],[9,"Lamec","4:18",8],
 [10,"Ada","4:19",null,"f"],[11,"Zila","4:19",null,"f"],[12,"Jabal","4:20",9],[13,"Jubal","4:21",9],
 [14,"Tubal-caín","4:22",9],[15,"Naama","4:22",9,"f"],[16,"Set","4:25",1],[17,"Enós","4:26",16],
 [18,"Cainán","5:9",17],[19,"Mahalaleel","5:12",18],[20,"Jared","5:15",19],[21,"Enoc","5:18",20],
 [22,"Matusalén","5:21",21],[23,"Lamec","5:25",22],[24,"Noé","5:29",23],[25,"Sem","5:32",24],
 [26,"Cam","5:32",24],[27,"Jafet","5:32",24],[28,"Canaán","9:18",26],
 [29,"Gomer","10:2",27],[30,"Magog","10:2",27],[31,"Madai","10:2",27],[32,"Javán","10:2",27],
 [33,"Tubal","10:2",27],[34,"Mesec","10:2",27],[35,"Tiras","10:2",27],
 [36,"Askenaz","10:3",29],[37,"Rifat","10:3",29],[38,"Togarma","10:3",29],[39,"Elisa","10:4",32],[40,"Tarsis","10:4",32],
 [41,"Cus","10:6",26],[42,"Mizraim","10:6",26],[43,"Fut","10:6",26],
 [44,"Seba","10:7",41],[45,"Havila","10:7",41],[46,"Sabta","10:7",41],[47,"Raama","10:7",41],[48,"Sabteca","10:7",41],
 [49,"Seba","10:7",47],[50,"Dedán","10:7",47],[51,"Nimrod","10:8",41],
 [52,"Sidón","10:15",28],[53,"Het","10:15",28],[54,"Heber","10:21",64],[55,"Elam","10:22",25],[56,"Asur","10:22",25],
 [57,"Arfaxad","10:22",25],[58,"Lud","10:22",25],[59,"Aram","10:22",25],
 [60,"Uz","10:23",59],[61,"Hul","10:23",59],[62,"Geter","10:23",59],[63,"Mas","10:23",59],
 [64,"Sala","10:24",57],[65,"Peleg","10:25",54],[66,"Joctán","10:25",54],
 [67,"Almodad","10:26",66],[68,"Selef","10:26",66],[69,"Hazar-mavet","10:26",66],[70,"Jera","10:26",66],
 [71,"Adoram","10:27",66],[72,"Uzal","10:27",66],[73,"Dicla","10:27",66],
 [74,"Obal","10:28",66],[75,"Abimael","10:28",66],[76,"Seba","10:28",66],
 [77,"Ofir","10:29",66],[78,"Havila","10:29",66],[79,"Jobab","10:29",66],
 [80,"Reu","11:18",65],[81,"Serug","11:20",80],[82,"Nacor","11:22",81],[83,"Taré","11:24",82],
 [84,"Abram (Abraham)","11:26",83],[85,"Nacor","11:26",83],[86,"Harán","11:26",83],[87,"Lot","11:27",86],
 [88,"Sarai (Sara)","11:29",null,"f"],[89,"Milca","11:29",86,"f"],[90,"Isca","11:29",86,"f"],
 [91,"Amrafel","14:1"],[92,"Arioc","14:1"],[93,"Quedorlaomer","14:1"],[94,"Tidal","14:1"],
 [95,"Bera","14:2"],[96,"Birsa","14:2"],[97,"Sinab","14:2"],[98,"Semeber","14:2"],[99,"Mamre","14:13"],[100,"Escol","14:13"]
];
export const people = rows.map(([id,name,ref,parent=null,sex="m"])=>({id,name,ref,parent,sex}));
export const personById = new Map(people.map(person=>[person.id,person]));
export const unions = [
 {partners:[1,2],children:[3,4,16],ref:"4:1–25"},
 {partners:[9,10],children:[12,13],ref:"4:19–21"},
 {partners:[9,11],children:[14,15],ref:"4:19–22"},
 {partners:[84,88],children:[],ref:"11:29"},
 {partners:[85,89],children:[],ref:"11:29"}
];
export const siblingLinks = [{people:[99,100],ref:"14:13"}];
export const branches = [
 {id:"origins",label:"Adán y Eva",ref:"2–5",roots:[1],stop:[25,26,27]},
 {id:"japheth",label:"Jafet",ref:"10:2–4",roots:[27],stop:[]},
 {id:"ham",label:"Cam",ref:"9–10",roots:[26],stop:[]},
 {id:"shem",label:"Sem",ref:"10:21–29",roots:[25],stop:[65]},
 {id:"abraham",label:"Abraham",ref:"11:18–29",roots:[65],stop:[]},
 {id:"others",label:"Otros",ref:"14:1–13",roots:[91,92,93,94,95,96,97,98,99,100],stop:[]}
];
export const periods = [
 {id:"before",title:"Antes del diluvio",ref:"2–9 · Adán, Eva, Caín, Set y Noé",groups:[
  {region:"unknown",label:"Ubicación desconocida",places:[[1,"Enoc","4:17",[3],"unknown"]]}
 ]},
 {id:"after",title:"Después del diluvio",ref:"10 · Linajes de Noé y Nimrod",groups:[
  {region:"levant",label:"Canaán y entorno",places:[[10,"Sidón","10:19"],[11,"Gerar","10:19"],[12,"Gaza","10:19"],[13,"Sodoma","10:19",[95,87]],[14,"Gomorra","10:19",[96]],[15,"Adma","10:19",[97]],[16,"Zeboim","10:19",[98]],[17,"Lasa","10:19",[],"uncertain"]]},
  {region:"mesopotamia",label:"Sinar y Asiria",places:[[2,"Babel","10:10",[51]],[3,"Erec","10:10",[51]],[4,"Acad","10:10",[51]],[5,"Calne","10:10",[51],"uncertain"],[6,"Nínive","10:11"],[7,"Rehobot","10:11",[],"uncertain"],[8,"Cala","10:11"],[9,"Resén","10:12",[],"uncertain"]]}
 ],note:"Babel: comunidad de constructores sin nombres registrados (Gn. 11)."},
 {id:"abraham",title:"Abraham y Lot",ref:"11–25 · Migración y comunidades urbanas",groups:[
  {region:"levant",label:"Canaán y alrededores",places:[[20,"Siquem","12:6",[84]],[21,"Bet-el","12:8",[84]],[22,"Hai","12:8"],[23,"Zoar","13:10",[87]],[24,"Hebrón","13:18",[84]],[25,"Astarot Karnaim","14:5"],[26,"Ham","14:5",[],"uncertain"],[27,"Cades","14:7"],[28,"Hazezontamar","14:7"],[29,"Dan","14:14"],[30,"Hoba","14:15",[],"uncertain"],[31,"Damasco","14:15"],[32,"Salem","14:18"],[33,"Beerseba","21:31",[84]]]},
  {region:"mesopotamia",label:"Mesopotamia",places:[[18,"Ur","11:28",[83]],[19,"Harán","11:31",[83,84,88,87]],[34,"Ciudad de Nacor","24:10",[],"uncertain"]]}
 ],note:"Ur → Harán → Canaán. Migración de la familia de Taré."},
 {id:"jacob",title:"Jacob y Esaú",ref:"26–36 · Familias, asentamientos y reinos",groups:[
  {region:"levant",label:"Canaán, Transjordania y Edom",places:[[35,"Mahanaim","32:2"],[36,"Peniel","32:30"],[37,"Sucot","33:17"],[38,"Efrata (Belén)","35:16"],[39,"Dinaba","36:32",[],"uncertain"],[40,"Bosra","36:33"],[41,"Avit","36:35",[],"uncertain"],[42,"Masreca","36:36",[],"uncertain"],[44,"Pau","36:39",[],"uncertain"]]},
  {region:"mesopotamia",label:"Entorno del Éufrates",places:[[43,"Rehobot del Éufrates","36:37",[],"uncertain"]]}
 ]},
 {id:"joseph",title:"José y sus hermanos",ref:"37–50 · De Canaán a Egipto",groups:[
  {region:"egypt",label:"Egipto",places:[[50,"On (Heliópolis)","41:45"]]},
  {region:"levant",label:"Canaán",places:[[45,"Dotán","37:17"],[46,"Adulam","38:1",[],"approximate","indirect"],[47,"Quezib","38:5"],[48,"Timnat","38:12"],[49,"Enaim","38:14"]]}
 ],note:"Génesis 41:48 menciona ciudades egipcias sin enumerarlas."}
];
export const places = periods.flatMap(period=>period.groups.flatMap(group=>group.places.map(([id,name,ref,personIds=[],certainty="approximate",evidence="text"])=>({id,name,ref,personIds,certainty,evidence,region:group.region,regionLabel:group.label,period:period.id,population:null})))).sort((a,b)=>a.id-b.id);
export const placeById = new Map(places.map(place=>[place.id,place]));
export const childrenOf = id=>people.filter(person=>person.parent===id);
export const placesOf = id=>places.filter(place=>place.personIds.includes(id));
export const regionLabels = {egypt:"Egipto",levant:"Levante y Edom",mesopotamia:"Mesopotamia",unknown:"Ubicación desconocida"};
export const placeNames = {unknown:"Desconocida",uncertain:"Incierta",approximate:"Región aproximada"};

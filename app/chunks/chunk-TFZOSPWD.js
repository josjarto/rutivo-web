var ta={name:"Rutivo",version:"1.9.74",build:"2026.12.13",social:{facebook:"",instagram:"",tiktok:"",x:"",threads:""},privacyUrl:"https://rutivo.eu/privacidad.html",website:"https://rutivo.eu",sourceCode:"",contact:"privacidad@rutivo.eu",defaultLocale:"es",defaultRegion:"madrid"},ra={positron:{id:"positron",light:!0,label:{es:"Positron \xB7 claro",en:"Positron \xB7 light",pt:"Positron \xB7 claro",fr:"Positron \xB7 clair",de:"Positron \xB7 hell",it:"Positron \xB7 chiaro",ca:"Positron \xB7 clar",gl:"Positron \xB7 claro"},url:"https://tiles.openfreemap.org/styles/positron",attribution:"\xA9 OpenStreetMap \xB7 OpenMapTiles \xB7 OpenFreeMap"},bright:{id:"bright",light:!0,label:{es:"Bright \xB7 claro",en:"Bright \xB7 light",pt:"Bright \xB7 claro",fr:"Bright \xB7 clair",de:"Bright \xB7 hell",it:"Bright \xB7 chiaro",ca:"Bright \xB7 clar",gl:"Bright \xB7 claro"},url:"https://tiles.openfreemap.org/styles/bright",attribution:"\xA9 OpenStreetMap \xB7 OpenMapTiles \xB7 OpenFreeMap"},liberty:{id:"liberty",label:{es:"Liberty \xB7 color",en:"Liberty \xB7 colour",pt:"Liberty \xB7 cor",fr:"Liberty \xB7 couleur",de:"Liberty \xB7 Farbe",it:"Liberty \xB7 colore",ca:"Liberty \xB7 color",gl:"Liberty \xB7 cor"},url:"https://tiles.openfreemap.org/styles/liberty",attribution:"\xA9 OpenStreetMap \xB7 OpenMapTiles \xB7 OpenFreeMap"},fiord:{id:"fiord",dark:!0,label:{es:"Fiordo \xB7 oscuro",en:"Fiord \xB7 dark",pt:"Fiorde \xB7 escuro",fr:"Fiord \xB7 sombre",de:"Fiord \xB7 dunkel",it:"Fiord \xB7 scuro",ca:"Fiord \xB7 fosc",gl:"Fiorde \xB7 escuro"},url:"https://tiles.openfreemap.org/styles/fiord",attribution:"\xA9 OpenStreetMap \xB7 OpenMapTiles \xB7 OpenFreeMap"}},ia=["positron","bright","liberty","fiord"],S={motis:"https://api.transitous.org/api/v1",photon:"https://photon.komoot.io/api",osrm:"https://router.project-osrm.org/route/v1",osrmProfiles:{car:"https://router.project-osrm.org/route/v1/driving",bike:"https://routing.openstreetmap.de/routed-bike/route/v1/cycling",walk:"https://routing.openstreetmap.de/routed-foot/route/v1/foot"},valhalla:"https://valhalla1.openstreetmap.de/route",overpass:"https://overpass-api.de/api/interpreter",overpassMirrors:["https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter"],localProxy:typeof window<"u"&&window.__TL_NATIVE__&&location.protocol==="http:"?"/proxy?url=":"",aircraft:"https://api.adsb.lol/v2",airports:"https://overpass-api.de/api/interpreter"};var na=[{id:"entur",opCode:"ENT",opName:"Entur",opColor:"#0aa88f",label:"Entur \xB7 Noruega",kind:"gtfs-rt",url:"https://api.entur.io/realtime/v1/gtfs-rt/vehicle-positions",alertsUrl:"https://api.entur.io/realtime/v1/gtfs-rt/alerts",headers:{"ET-Client-Name":"rutivo-open-source"},bbox:[3.5,57.5,32,71.5],defaultType:"bus",attribution:"\xA9 Entur / operadores noruegos (NLOD)",license:"Norwegian Licence for Open Government Data"},{id:"renfe",opCode:"REN",opName:"Renfe",opColor:"#a01a58",label:"Renfe \xB7 Espa\xF1a",kind:"gtfs-rt",url:"https://gtfsrt.renfe.com/vehicle_positions.pb",alertsUrl:"https://gtfsrt.renfe.com/alerts.pb",bbox:[-9.9,35,4.6,44.2],defaultType:"rail",attribution:"\xA9 Renfe Operadora (datos abiertos)",license:"Renfe Open Data"},{id:"warsaw",opCode:"ZTM",opName:"ZTM Warszawa",opColor:"#d21f2b",label:"ZTM Varsovia \xB7 Polonia",kind:"gtfs-rt",url:"https://mkuran.pl/gtfs/warsaw/vehicles.pb",alertsUrl:"https://mkuran.pl/gtfs/warsaw/alerts.pb",bbox:[20.7,52,21.4,52.5],defaultType:"bus",attribution:"\xA9 ZTM Warszawa \xB7 feed de Miko\u0142aj Kuranowski (CC0)",license:"CC0-1.0"},{id:"carris",opCode:"CML",opName:"Carris Metropolitana",opColor:"#e0a800",label:"Carris Metropolitana \xB7 Lisboa",kind:"gtfs-rt",url:"https://api.carrismetropolitana.pt/v2/vehicles.pb",alertsUrl:"https://api.carrismetropolitana.pt/v2/alerts.pb",bbox:[-9.65,38.35,-8.65,39.25],defaultType:"bus",attribution:"\xA9 Carris Metropolitana (dados abertos)",license:"Open Data Portugal"},{id:"ttc",opCode:"TTC",opName:"TTC",opColor:"#da251d",label:"TTC \xB7 Toronto",kind:"nextbus",agency:"ttc",agencyName:"Toronto Transit Commission",url:"https://retro.umoiq.com/service/publicXMLFeed",bbox:[-79.65,43.57,-79.1,43.87],defaultType:"bus",attribution:"\xA9 Toronto Transit Commission \xB7 Umo IQ",license:"TTC Open Data Licence"},{id:"stl",opCode:"STL",opName:"STL",opColor:"#0b5cab",label:"STL \xB7 Laval",kind:"nextbus",agency:"stl",agencyName:"Soci\xE9t\xE9 de transport de Laval",url:"https://retro.umoiq.com/service/publicXMLFeed",bbox:[-73.85,45.5,-73.55,45.65],defaultType:"bus",attribution:"\xA9 Soci\xE9t\xE9 de transport de Laval \xB7 Umo IQ",license:"Open data"},{id:"nycferry",opCode:"NYC",opName:"NYC Ferry",opColor:"#0f6db5",label:"NYC Ferry \xB7 Nueva York",kind:"gtfs-rt",url:"https://nycferry.connexionz.net/rtt/public/utility/gtfsrealtime.aspx/vehicleposition",bbox:[-74.15,40.55,-73.7,40.92],defaultType:"ferry",attribution:"\xA9 NYC Ferry \xB7 NYCEDC (datos abiertos)",license:"NYC Open Data"},{id:"mbta",opCode:"MBTA",opName:"MBTA",opColor:"#80276c",label:"MBTA \xB7 Boston",kind:"gtfs-rt",url:"https://cdn.mbta.com/realtime/VehiclePositions.pb",alertsUrl:"https://cdn.mbta.com/realtime/Alerts.pb",bbox:[-71.35,42.05,-70.55,42.75],defaultType:"bus",attribution:"\xA9 Massachusetts Bay Transportation Authority (datos abiertos)",license:"MBTA Open Data"},{id:"ovapi",opCode:"OV",opName:"OVapi",opColor:"#003082",label:"OVapi \xB7 Pa\xEDses Bajos",kind:"gtfs-rt",url:"https://gtfs.ovapi.nl/nl/vehiclePositions.pb",bbox:[3.2,50.7,7.3,53.6],defaultType:"bus",attribution:"\xA9 OVapi / NDOV (datos abiertos)",license:"Open Data Netherlands"},{id:"translink-seq",alertsUrl:"https://gtfsrt.api.translink.com.au/api/realtime/SEQ/Alerts",opCode:"TLQ",opName:"TransLink",opColor:"#00539f",label:"TransLink \xB7 Queensland",kind:"gtfs-rt",url:"https://gtfsrt.api.translink.com.au/api/realtime/SEQ/VehiclePositions",bbox:[152.4,-28.3,153.7,-26.3],defaultType:"bus",attribution:"\xA9 TransLink Queensland (datos abiertos)",license:"CC BY 4.0"},{id:"metrotransit",alertsUrl:"https://svc.metrotransit.org/mtgtfs/alerts.pb",opCode:"MT",opName:"Metro Transit",opColor:"#0053a0",label:"Metro Transit \xB7 Minneapolis",kind:"gtfs-rt",url:"https://svc.metrotransit.org/mtgtfs/vehiclepositions.pb",bbox:[-93.7,44.7,-92.9,45.3],defaultType:"bus",attribution:"\xA9 Metro Transit (datos abiertos)",license:"Open Data"},{id:"marta",alertsUrl:"https://gtfs-rt.itsmarta.com/TMGTFSRealTimeWebService/alert/alerts.pb",opCode:"MARTA",opName:"MARTA Atlanta",opColor:"#f26522",label:"MARTA \xB7 Atlanta",kind:"gtfs-rt",url:"https://gtfs-rt.itsmarta.com/TMGTFSRealTimeWebService/vehicle/vehiclepositions.pb",bbox:[-84.75,33.55,-84.05,34.15],defaultType:"bus",attribution:"\xA9 MARTA (datos abiertos)",license:"Open Data"},{id:"kingcounty",alertsUrl:"https://s3.amazonaws.com/kcm-alerts-realtime-prod/alerts.pb",opCode:"KCM",opName:"King County Metro",opColor:"#005daa",label:"King County Metro \xB7 Seattle",kind:"gtfs-rt",url:"https://s3.amazonaws.com/kcm-alerts-realtime-prod/vehiclepositions.pb",bbox:[-122.55,47.25,-121.95,47.85],defaultType:"bus",attribution:"\xA9 King County Metro (datos abiertos)",license:"Open Data"},{id:"edmonton",alertsUrl:"https://gtfs.edmonton.ca/TMGTFSRealTimeWebService/Alert/Alerts.pb",opCode:"ETS",opName:"Edmonton Transit Service",opColor:"#00539f",label:"ETS \xB7 Edmonton",kind:"gtfs-rt",url:"https://gtfs.edmonton.ca/TMGTFSRealTimeWebService/Vehicle/VehiclePositions.pb",bbox:[-113.75,53.35,-113.25,53.75],defaultType:"bus",attribution:"\xA9 City of Edmonton (datos abiertos)",license:"Open Data"},{id:"bucharest",opCode:"STB",opName:"STB Bucure\u0219ti",opColor:"#007a3d",label:"STB \xB7 Bucarest",kind:"gtfs-rt",url:"https://gtfs.tpbi.ro/api/gtfs-rt/vehiclePositions",bbox:[25.85,44.3,26.3,44.6],defaultType:"bus",attribution:"\xA9 TPBI/STB (datos abiertos)",license:"Open Data"},{id:"helsinki",alertsUrl:"https://realtime.hsl.fi/realtime/service-alerts/v2/hsl",opCode:"HSL",opName:"HSL Helsinki",opColor:"#007ac9",label:"HSL \xB7 Helsinki",kind:"gtfs-rt",url:"https://realtime.hsl.fi/realtime/vehicle-positions/v2/hsl",bbox:[24.45,60.05,25.35,60.45],defaultType:"bus",attribution:"\xA9 HSL (datos abiertos)",license:"CC BY 4.0"},{id:"tallinn",opCode:"TLT",opName:"Tallinna Linnatransport",opColor:"#009444",label:"TLT \xB7 Tallin",kind:"tallinn",url:"https://transport.tallinn.ee/gps.txt",bbox:[24.4,59.3,25,59.6],defaultType:"bus",attribution:"\xA9 Tallinna Linnatransport (datos abiertos)",license:"Open Data Estonia"},{id:"portland-sc",opCode:"PSC",opName:"Portland Streetcar",opColor:"#7a5ea8",label:"Portland Streetcar \xB7 EE. UU.",kind:"nextbus",agency:"portland-sc",agencyName:"Portland Streetcar",url:"https://retro.umoiq.com/service/publicXMLFeed",bbox:[-122.72,45.46,-122.62,45.56],defaultType:"tram",attribution:"\xA9 Portland Streetcar \xB7 Umo IQ",license:"Open data"},{id:"sofia",opCode:"SOF",opName:"Sofia Traffic",opColor:"#0057a8",label:"Sofia Traffic \xB7 Sof\xEDa",kind:"gtfs-rt",url:"https://gtfs.sofiatraffic.bg/api/v1/vehicle-positions",alertsUrl:"https://gtfs.sofiatraffic.bg/api/v1/alerts",bbox:[23.083,42.481,23.605,42.873],defaultType:"bus",attribution:"\xA9 Sofia Traffic (datos abiertos)",license:"Sofia Traffic Open Data"},{id:"poznan",opCode:"ZTM",opName:"ZTM Pozna\u0144",opColor:"#009444",label:"ZTM \xB7 Pozna\u0144",kind:"gtfs-rt",url:"https://www.ztm.poznan.pl/pl/dla-deweloperow/getGtfsRtFile/?file=vehicle_positions.pb",bbox:[16.553,52.117,17.218,52.622],defaultType:"bus",attribution:"\xA9 ZTM Pozna\u0144 (datos abiertos)",license:"ZTM Pozna\u0144 Open Data (atribuci\xF3n)"},{id:"gdansk",opCode:"ZTM",opName:"ZTM Gda\u0144sk",opColor:"#e30613",label:"ZTM \xB7 Gda\u0144sk",kind:"gtfs-rt",url:"https://ckan2.multimediagdansk.pl/gtfs-rt?feed=vehiclePositions",bbox:[18.319,54.209,18.976,54.483],defaultType:"bus",attribution:"\xA9 ZTM Gda\u0144sk \xB7 Open Gda\u0144sk (CC BY)",license:"CC BY"},{id:"krakow-a",opCode:"ZTP",opName:"ZTP Krak\xF3w",opColor:"#005baa",label:"ZTP \xB7 Cracovia (bus)",kind:"gtfs-rt",url:"https://gtfs.ztp.krakow.pl/VehiclePositions_A.pb",alertsUrl:"https://gtfs.ztp.krakow.pl/ServiceAlerts_A.pb",bbox:[19.547,49.872,20.413,50.239],defaultType:"bus",attribution:"\xA9 ZTP Krak\xF3w (datos abiertos)",license:"ZTP Krak\xF3w Open Data"},{id:"krakow-t",opCode:"ZTP",opName:"ZTP Krak\xF3w",opColor:"#005baa",label:"ZTP \xB7 Cracovia (tranv\xEDa)",kind:"gtfs-rt",url:"https://gtfs.ztp.krakow.pl/VehiclePositions_T.pb",alertsUrl:"https://gtfs.ztp.krakow.pl/ServiceAlerts_T.pb",bbox:[19.849,49.982,20.158,50.135],defaultType:"tram",attribution:"\xA9 ZTP Krak\xF3w (datos abiertos)",license:"ZTP Krak\xF3w Open Data"},{id:"krakow-m",opCode:"ZTP",opName:"ZTP Krak\xF3w",opColor:"#005baa",label:"ZTP \xB7 Cracovia (Mobilis)",kind:"gtfs-rt",url:"https://gtfs.ztp.krakow.pl/VehiclePositions_M.pb",alertsUrl:"https://gtfs.ztp.krakow.pl/ServiceAlerts_M.pb",bbox:[19.784,49.945,20.19,50.136],defaultType:"bus",attribution:"\xA9 ZTP Krak\xF3w \xB7 Mobilis (datos abiertos)",license:"ZTP Krak\xF3w Open Data"},{id:"szczecin",opCode:"ZDT",opName:"ZDiTM Szczecin",opColor:"#0072bc",label:"ZDiTM \xB7 Szczecin",kind:"gtfs-rt",url:"https://www.zditm.szczecin.pl/storage/gtfs/gtfs-rt-vehicles.pb",bbox:[14.336,53.312,14.819,53.625],defaultType:"bus",attribution:"\xA9 ZDiTM Szczecin (datos abiertos)",license:"ZDiTM Open Data"},{id:"rzeszow",opCode:"MPK",opName:"MPK Rzesz\xF3w",opColor:"#e30613",label:"MPK \xB7 Rzesz\xF3w",kind:"gtfs-rt",url:"https://www.mpkrzeszow.pl/gtfs/rt/gtfsrt.pb",bbox:[21.848,49.897,22.194,50.152],defaultType:"bus",attribution:"\xA9 MPK Rzesz\xF3w (datos abiertos)",license:"MPK Rzesz\xF3w Open Data"},{id:"gzm",opCode:"GZM",opName:"Transport GZM",opColor:"#0072bc",label:"Transport GZM \xB7 Katowice",kind:"gtfs-rt",url:"https://gtfsrt.transportgzm.pl:5443/gtfsrt/gzm/vehiclePositions",bbox:[18.32,49.987,19.541,50.594],defaultType:"bus",attribution:"\xA9 Transport GZM (CC BY 4.0)",license:"CC BY 4.0"},{id:"vilnius",opCode:"VIL",opName:"Susisiekimo paslaugos",opColor:"#e30613",label:"Vilnius \xB7 Vilna",kind:"gtfs-rt",url:"https://www.stops.lt/vilnius/vehicle_positions.pb",bbox:[25.008,54.562,25.471,54.839],defaultType:"bus",attribution:"\xA9 Susisiekimo paslaugos (datos abiertos)",license:"Open Data Vilnius"},{id:"praha",opCode:"PID",opName:"PID",opColor:"#e30613",label:"PID \xB7 Praga",kind:"gtfs-rt",url:"https://api.golemio.cz/v2/vehiclepositions/gtfsrt/vehicle_positions.pb",alertsUrl:"https://api.golemio.cz/v2/vehiclepositions/gtfsrt/alerts.pb",bbox:[12.635,49.2,15.908,51.04],defaultType:"bus",attribution:"\xA9 PID \xB7 Golemio (datos abiertos)",license:"PID Open Data (CC BY 4.0)"},{id:"belgium",opCode:"BEL",opName:"data.gtfs.be",opColor:"#333333",label:"B\xE9lgica \xB7 data.gtfs.be",kind:"gtfs-rt",url:"https://data.gtfs.be/rt/belgium/vehiclepositions.pb",alertsUrl:"https://data.gtfs.be/rt/belgium/alerts.pb",bbox:[2.286,49.338,6.65,51.797],defaultType:"bus",attribution:"\xA9 De Lijn \xB7 TEC \xB7 STIB v\xEDa data.gtfs.be",license:"Open Data B\xE9lgica"},{id:"chisinau",opCode:"RTEC",opName:"RTEC",opColor:"#0057a8",label:"RTEC \xB7 Chisin\xE1u",kind:"gtfs-rt",url:"https://chisinau-rt-feed.gtfs.ro/vehiclePositions",bbox:[28.688,46.86,29.126,47.151],defaultType:"bus",attribution:"\xA9 RTEC \xB7 gtfs.ro (datos abiertos)",license:"Open Data Moldavia"},{id:"lviv",opCode:"LVV",opName:"Lvivavtodor",opColor:"#0072bc",label:"Lviv \xB7 Le\xF3polis",kind:"gtfs-rt",url:"https://track.ua-gis.com/gtfs/lviv/vehicle_position",bbox:[23.82,49.744,24.201,49.983],defaultType:"bus",attribution:"\xA9 Lvivavtodor (datos abiertos)",license:"Open Data Ucrania"},{id:"cluj",opCode:"CTP",opName:"CTP Cluj-Napoca",opColor:"#e30613",label:"CTP \xB7 Cluj-Napoca",kind:"gtfs-rt",url:"https://cluj-rt-feed.gtfs.ro/vehiclePositions",bbox:[23.412,46.651,23.786,46.827],defaultType:"bus",attribution:"\xA9 CTP Cluj-Napoca \xB7 gtfs.ro",license:"Open Data Ruman\xEDa"},{id:"iasi",opCode:"CTP",opName:"CTP Ia\u0219i",opColor:"#0072bc",label:"CTP \xB7 Ia\u0219i",kind:"gtfs-rt",url:"https://iasi-rt-feed.gtfs.ro/vehiclePositions",bbox:[27.464,47.06,27.727,47.228],defaultType:"bus",attribution:"\xA9 CTP Ia\u0219i \xB7 gtfs.ro",license:"Open Data Ruman\xEDa"},{id:"zagreb",opCode:"ZET",opName:"ZET",opColor:"#005baa",label:"ZET \xB7 Zagreb",kind:"gtfs-rt",url:"https://www.zet.hr/gtfs-rt-protobuf",bbox:[15.75,45.6,16.22,45.97],defaultType:"bus",attribution:"\xA9 ZET Zagreb (datos abiertos)",license:"ZET Open Data"},{id:"roma",opCode:"ATAC",opName:"ATAC \xB7 Roma Servizi",opColor:"#e30613",label:"ATAC \xB7 Roma",kind:"gtfs-rt",url:"https://romamobilita.it/wp-content/uploads/shared/rome_rtgtfs_vehicle_positions_feed.pb",alertsUrl:"https://romamobilita.it/wp-content/uploads/shared/rome_rtgtfs_service_alerts_feed.pb",bbox:[12.223,41.622,12.776,42.125],defaultType:"bus",attribution:"\xA9 Roma Servizi per la Mobilit\xE0 (datos abiertos)",license:"Open Data Roma Capitale"},{id:"turin",opCode:"GTT",opName:"GTT",opColor:"#0072bc",label:"GTT \xB7 Tur\xEDn",kind:"gtfs-rt",url:"https://percorsieorari.gtt.to.it/das_gtfsrt/vehicle_position.aspx",bbox:[7.479,44.913,7.882,45.217],defaultType:"bus",attribution:"\xA9 GTT Torino (datos abiertos)",license:"Open Data Torino"},{id:"montpellier",opCode:"TAM",opName:"TaM",opColor:"#e30613",label:"TaM \xB7 Montpellier",kind:"gtfs-rt",url:"https://gtfsproxy.e-tam.fr/COMMON/VehiclePosition.pb",alertsUrl:"https://gtfsproxy.e-tam.fr/COMMON/Alert.pb",bbox:[3.684,43.496,4.016,43.72],defaultType:"bus",attribution:"\xA9 TaM \xB7 Montpellier M\xE9diterran\xE9e M\xE9tropole",license:"ODbL"},{id:"rennes",opCode:"STAR",opName:"STAR",opColor:"#e30613",label:"STAR \xB7 Rennes",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/star-rennes-integration-gtfs-rt-vehicle-position",alertsUrl:"https://proxy.transport.data.gouv.fr/resource/star-rennes-integration-gtfs-rt-alerts",bbox:[-1.973,47.929,-1.44,48.317],defaultType:"bus",attribution:"\xA9 Keolis Rennes \xB7 Rennes M\xE9tropole",license:"ODbL"},{id:"nice",opCode:"LDA",opName:"Lignes d'Azur",opColor:"#0072bc",label:"Lignes d'Azur \xB7 Niza",kind:"gtfs-rt",url:"https://ara-api.enroute.mobi/rla/gtfs/vehicle-positions",bbox:[7.067,43.627,7.393,44.004],defaultType:"bus",attribution:"\xA9 R\xE9gie Ligne d\u2019Azur \xB7 M\xE9tropole Nice C\xF4te d\u2019Azur",license:"Licence Ouverte 2.0"},{id:"rouen",opCode:"TCAR",opName:"Astuce (TCAR)",opColor:"#e30613",label:"Astuce \xB7 Rouen",kind:"gtfs-rt",url:"https://gtfs.bus-tracker.fr/gtfs-rt/tcar/?tcar=1&tae=1&tni=1",alertsUrl:"https://gtfs.bus-tracker.fr/gtfs-rt/tcar/?tcar=1&tae=1&tni=1",bbox:[.893,49.236,1.218,49.561],defaultType:"bus",attribution:"\xA9 Transdev Rouen \xB7 M\xE9tropole Rouen Normandie",license:"Licence Ouverte 2.0"},{id:"dijon",opCode:"DIV",opName:"Divia",opColor:"#e30613",label:"Divia \xB7 Dijon",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/divia-dijon-gtfs-rt-vehicle-position",bbox:[4.926,47.203,5.181,47.397],defaultType:"bus",attribution:"\xA9 Keolis Dijon \xB7 Dijon M\xE9tropole",license:"Licence Ouverte 2.0"},{id:"brest",opCode:"BIB",opName:"Bibus",opColor:"#0072bc",label:"Bibus \xB7 Brest",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/bibus-brest-gtfs-rt-vehicle-position",alertsUrl:"https://proxy.transport.data.gouv.fr/resource/bibus-brest-gtfs-rt-alerts",bbox:[-4.662,48.332,-4.314,48.481],defaultType:"bus",attribution:"\xA9 RATP Dev Brest \xB7 Brest M\xE9tropole",license:"Licence Ouverte 2.0"},{id:"lemans",opCode:"SET",opName:"SETRAM",opColor:"#e30613",label:"SETRAM \xB7 Le Mans",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/setram-lemans-gtfs-rt-vehicle-position",alertsUrl:"https://proxy.transport.data.gouv.fr/resource/setram-lemans-gtfs-rt-service-alert",bbox:[.032,47.876,.386,48.102],defaultType:"bus",attribution:"\xA9 SETRAM \xB7 Le Mans M\xE9tropole",license:"Licence Ouverte 2.0"},{id:"angers",opCode:"IRI",opName:"Irigo",opColor:"#0072bc",label:"Irigo \xB7 Angers",kind:"gtfs-rt",url:"https://ara-api.enroute.mobi/irigo/gtfs/vehicle-positions",alertsUrl:"https://notify.ratpdev.com/api/networks/RD%20ANGERS/alerts/gtfsrt",bbox:[-.803,47.228,-.195,47.712],defaultType:"bus",attribution:"\xA9 RATP Dev Angers \xB7 Angers Loire M\xE9tropole",license:"ODbL"},{id:"toulon",opCode:"RDT",opName:"RDT PM",opColor:"#0072bc",label:"RDT PM \xB7 Toulon",kind:"gtfs-rt",url:"https://feed-rdtpm-toulon.ratpdev.com/VehiclePosition/GTFS-RT",alertsUrl:"https://notify.ratpdev.com/api/networks/RD%20TPM/alerts/gtfsrt",bbox:[5.757,43.014,6.196,43.195],defaultType:"bus",attribution:"\xA9 RATP Dev Toulon \xB7 M\xE9tropole TPM",license:"Licence Ouverte 2.0"},{id:"lehavre",opCode:"LIA",opName:"LiA",opColor:"#e30613",label:"LiA \xB7 Le Havre",kind:"gtfs-rt",url:"https://opendata.transports-lia.fr/gtfs-rt/VehiclePosition.pb",alertsUrl:"https://opendata.transports-lia.fr/gtfs-rt/Alert.pb",bbox:[.033,49.448,.316,49.689],defaultType:"bus",attribution:"\xA9 Transdev Le Havre \xB7 Le Havre Seine M\xE9tropole",license:"ODbL"},{id:"dbus",opCode:"DBU",opName:"DBus",opColor:"#0072bc",label:"DBus \xB7 Donostia",kind:"gtfs-rt",url:"https://s3.itbatera.euskadi.eus/02-pro-e3525cfb1b3d99109c5220a2b24bcb30-inet/transport/moveuskadi/dbus/gtfsrt_dbus_vehicle_positions.pb",alertsUrl:"https://s3.itbatera.euskadi.eus/02-pro-e3525cfb1b3d99109c5220a2b24bcb30-inet/transport/moveuskadi/dbus/gtfsrt_dbus_alerts.pb",bbox:[-2.054,43.251,-1.884,43.355],defaultType:"bus",attribution:"\xA9 DBus \xB7 Open Data Euskadi (CC BY 4.0)",license:"CC BY 4.0"},{id:"metro-bilbao",opCode:"MB",opName:"Metro Bilbao",opColor:"#e30613",label:"Metro Bilbao \xB7 Bilbao",kind:"gtfs-rt",url:"https://ctb-gtfs-rt.s3.eu-south-2.amazonaws.com/metro-bilbao-vehicle-positions.pb",bbox:[-3.061,43.217,-2.866,43.374],defaultType:"metro",attribution:"\xA9 Metro Bilbao \xB7 CTB (datos abiertos)",license:"Open Data Euskadi / CTB"},{id:"cordoba",opCode:"AUC",opName:"Aucorsa",opColor:"#0072bc",label:"Aucorsa \xB7 C\xF3rdoba",kind:"gtfs-rt",url:"https://api.aucorsa.es/GTFSRTapi/api/vehicleposition",alertsUrl:"https://api.aucorsa.es/GTFSRTapi/api/alert",bbox:[-4.962,37.81,-4.653,38.028],defaultType:"bus",attribution:"\xA9 Aucorsa (datos abiertos)",license:"Aucorsa Open Data"},{id:"malaga",opCode:"EMT",opName:"EMT M\xE1laga",opColor:"#0072bc",label:"EMT \xB7 M\xE1laga",kind:"gtfs-rt",url:"https://gtfs.emtmalaga.es/GTFSRTapi/api/vehicleposition",alertsUrl:"https://gtfs.emtmalaga.es/GTFSRTapi/api/alert",bbox:[-4.609,36.639,-4.312,36.784],defaultType:"bus",attribution:"\xA9 EMT M\xE1laga (datos abiertos)",license:"EMT M\xE1laga Open Data"},{id:"tuvisa",opCode:"TUV",opName:"Tuvisa",opColor:"#0072bc",label:"Tuvisa \xB7 Vitoria-Gasteiz",kind:"gtfs-rt",url:"https://s3.itbatera.euskadi.eus/02-pro-e3525cfb1b3d99109c5220a2b24bcb30-inet/transport/moveuskadi/tuvisa/gtfsrt_tuvisa_vehicle_positions.pb",alertsUrl:"https://s3.itbatera.euskadi.eus/02-pro-e3525cfb1b3d99109c5220a2b24bcb30-inet/transport/moveuskadi/tuvisa/gtfsrt_tuvisa_alerts.pb",bbox:[-2.788,42.8,-2.598,42.9],defaultType:"bus",attribution:"\xA9 Tuvisa \xB7 Open Data Euskadi (CC BY 4.0)",license:"CC BY 4.0"},{id:"milwaukee",opCode:"MCTS",opName:"MCTS",opColor:"#0072bc",label:"MCTS \xB7 Milwaukee",kind:"gtfs-rt",url:"https://realtime.ridemcts.com/gtfsrt/vehicles",alertsUrl:"https://realtime.ridemcts.com/gtfsrt/alerts",bbox:[-88.11,42.872,-87.826,43.216],defaultType:"bus",attribution:"\xA9 Milwaukee County Transit System (datos abiertos)",license:"MCTS Open Data"},{id:"prt-bus",opCode:"PRT",opName:"Pittsburgh Regional Transit",opColor:"#0072bc",label:"PRT \xB7 Pittsburgh (bus)",kind:"gtfs-rt",url:"https://truetime.rideprt.org/gtfsrt-bus/vehicles",alertsUrl:"https://truetime.rideprt.org/gtfsrt-bus/alerts",bbox:[-80.271,40.316,-79.779,40.616],defaultType:"bus",attribution:"\xA9 Pittsburgh Regional Transit (datos abiertos)",license:"PRT Open Data"},{id:"prt-train",opCode:"PRT",opName:"Pittsburgh Regional Transit",opColor:"#0072bc",label:"PRT \xB7 Pittsburgh (tren ligero)",kind:"gtfs-rt",url:"https://truetime.rideprt.org/gtfsrt-train/vehicles",alertsUrl:"https://truetime.rideprt.org/gtfsrt-train/alerts",bbox:[-80.1,40.309,-79.964,40.478],defaultType:"tram",attribution:"\xA9 Pittsburgh Regional Transit (datos abiertos)",license:"PRT Open Data"},{id:"charlotte",opCode:"CATS",opName:"CATS Charlotte",opColor:"#0072bc",label:"CATS \xB7 Charlotte",kind:"gtfs-rt",url:"https://gtfsrealtime.ridetransit.org/GTFSRealTime/Vehicle/VehiclePositions.pb",alertsUrl:"https://gtfsrealtime.ridetransit.org/GTFSRealTime/Alerts/Alerts.pb",bbox:[-80.978,35.077,-80.684,35.375],defaultType:"bus",attribution:"\xA9 Charlotte Area Transit System (datos abiertos)",license:"CATS Open Data"},{id:"denver",opCode:"RTD",opName:"RTD Denver",opColor:"#0072bc",label:"RTD \xB7 Denver",kind:"gtfs-rt",url:"https://open-data.rtd-denver.com/files/gtfs-rt/rtd/VehiclePosition.pb",bbox:[-105.55,39.5,-104.63,40.22],defaultType:"bus",attribution:"\xA9 Regional Transportation District (datos abiertos)",license:"RTD Open Data"},{id:"stlouis",opCode:"STL",opName:"Metro St. Louis",opColor:"#e30613",label:"Metro \xB7 St. Louis",kind:"gtfs-rt",url:"https://gtfs.metrostlouis.org/StlRealTimeVehicles.pb",alertsUrl:"https://gtfs.metrostlouis.org/StlRealTimeAlerts.pb",bbox:[-90.486,38.502,-89.883,38.811],defaultType:"bus",attribution:"\xA9 Bi-State Development \xB7 Metro Transit",license:"Metro Transit Open Data"},{id:"austin",opCode:"CAP",opName:"CapMetro",opColor:"#e30613",label:"CapMetro \xB7 Austin",kind:"gtfs-rt",url:"https://data.texas.gov/api/views/eiei-9rpf/files/cd799114-96f4-4164-8f00-e3be98edda60?filename=vehiclepositions.pb",bbox:[-97.915,30.113,-97.585,30.665],defaultType:"bus",attribution:"\xA9 Capital Metropolitan Transportation Authority",license:"CapMetro Open Data (Texas Open Data)"},{id:"soundtransit",opCode:"ST",opName:"Sound Transit",opColor:"#0072bc",label:"Sound Transit \xB7 Seattle",kind:"gtfs-rt",url:"https://api.pugetsound.onebusaway.org/api/gtfs_realtime/vehicle-positions-for-agency/40.pb",alertsUrl:"https://api.pugetsound.onebusaway.org/api/gtfs_realtime/alerts-for-agency/40.pb",bbox:[-122.49,47.199,-122.07,47.86],defaultType:"tram",attribution:"\xA9 Sound Transit \xB7 OneBusAway Puget Sound",license:"Sound Transit Open Data"},{id:"septa-bus",opCode:"SEPTA",opName:"SEPTA",opColor:"#0072bc",label:"SEPTA \xB7 Filadelfia (bus)",kind:"gtfs-rt",url:"https://www3.septa.org/gtfsrt/septa-pa-us/Vehicle/rtVehiclePosition.pb",bbox:[-75.454,39.809,-74.922,40.208],defaultType:"bus",attribution:"\xA9 SEPTA (datos abiertos)",license:"SEPTA Open Data"},{id:"septa-rail",opCode:"SEPTA",opName:"SEPTA",opColor:"#0072bc",label:"SEPTA \xB7 Filadelfia (tren)",kind:"gtfs-rt",url:"https://www3.septa.org/gtfsrt/septarail-pa-us/Vehicle/rtVehiclePosition.pb",bbox:[-75.243,40.048,-74.824,40.243],defaultType:"rail",attribution:"\xA9 SEPTA (datos abiertos)",license:"SEPTA Open Data"},{id:"octa",opCode:"OCTA",opName:"OCTA",opColor:"#f26522",label:"OCTA \xB7 Orange County",kind:"gtfs-rt",url:"https://api.octa.net/GTFSRealTime/protoBuf/VehiclePositions.aspx",bbox:[-118.127,33.394,-117.565,33.957],defaultType:"bus",attribution:"\xA9 Orange County Transportation Authority",license:"OCTA Open Data"},{id:"uta",opCode:"UTA",opName:"UTA",opColor:"#e30613",label:"UTA \xB7 Salt Lake City",kind:"gtfs-rt",url:"https://apps.rideuta.com/tms/gtfs/Vehicle",alertsUrl:"https://apps.rideuta.com/tms/gtfs/Alert",bbox:[-112.132,39.944,-111.615,41.407],defaultType:"bus",attribution:"\xA9 Utah Transit Authority (datos abiertos)",license:"UTA Open Data"},{id:"sacrt",opCode:"SAC",opName:"SacRT",opColor:"#0072bc",label:"SacRT \xB7 Sacramento",kind:"gtfs-rt",url:"https://bustime.sacrt.com/gtfsrt/vehicles",alertsUrl:"https://bustime.sacrt.com/gtfsrt/alerts",bbox:[-121.609,38.423,-121.232,38.752],defaultType:"bus",attribution:"\xA9 Sacramento Regional Transit District",license:"SacRT Open Data"},{id:"miway",opCode:"MIW",opName:"MiWay",opColor:"#0072bc",label:"MiWay \xB7 Mississauga",kind:"gtfs-rt",url:"https://www.miapp.ca/GTFS_RT/Vehicle/VehiclePositions.pb",bbox:[-79.824,43.478,-79.499,43.754],defaultType:"bus",attribution:"\xA9 City of Mississauga \xB7 MiWay",license:"MiWay Open Data"},{id:"hamilton",opCode:"HSR",opName:"HSR Hamilton",opColor:"#e30613",label:"HSR \xB7 Hamilton",kind:"gtfs-rt",url:"https://opendata.hamilton.ca/GTFS-RT/GTFS_VehiclePositions.pb",alertsUrl:"https://opendata.hamilton.ca/GTFS-RT/GTFS_ServiceAlerts.pb",bbox:[-80.061,43.127,-79.642,43.357],defaultType:"bus",attribution:"\xA9 City of Hamilton \xB7 HSR (Open Data)",license:"Hamilton Open Data"},{id:"adelaide",opCode:"ADE",opName:"Adelaide Metro",opColor:"#e30613",label:"Adelaide Metro \xB7 Adelaida",kind:"gtfs-rt",url:"https://gtfs.adelaidemetro.com.au/v1/realtime/vehicle_positions",bbox:[138.411,-35.391,138.996,-34.536],defaultType:"bus",attribution:"\xA9 Department for Infrastructure and Transport SA",license:"SA Open Data"},{id:"venice-bus",opCode:"ACTV",opName:"ACTV",opColor:"#e30613",label:"ACTV \xB7 Venecia (bus)",kind:"gtfs-rt",url:"https://tpl.actv.it/aut/GTFSRT/vehiclePositions",bbox:[11.848,44.115,12.425,45.777],defaultType:"bus",attribution:"\xA9 ACTV \xB7 AVM (datos abiertos)",license:"Open Data Venezia"},{id:"metz",opCode:"MET",opName:"LeMet",opColor:"#0072bc",label:"LeMet \xB7 Metz",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/lemet-metz-gtfs-rt-vehicle-position",alertsUrl:"https://proxy.transport.data.gouv.fr/resource/lemet-metz-gtfs-rt-service-alert",bbox:[5.99,48.946,6.355,49.225],defaultType:"bus",attribution:"\xA9 TAMM \xB7 Eurom\xE9tropole de Metz",license:"Licence Ouverte 2.0"},{id:"amiens",opCode:"AME",opName:"Ametis",opColor:"#0072bc",label:"Ametis \xB7 Amiens",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/ametis-amiens-gtfs-rt-vehicle-position",alertsUrl:"https://proxy.transport.data.gouv.fr/resource/ametis-amiens-gtfs-rt-alerts",bbox:[2.172,49.811,2.423,49.981],defaultType:"bus",attribution:"\xA9 Keolis Amiens \xB7 Amiens M\xE9tropole",license:"Licence Ouverte 2.0"},{id:"lio",opCode:"LIO",opName:"liO Occitanie",opColor:"#e30613",label:"liO \xB7 Occitanie",kind:"gtfs-rt",url:"https://lio.2cloud.app/api/gtfsrt/2.0/vehiclepositions/LIO65-6765-2617-7480/bin",bbox:[-.64,42.259,5.2,45.145],defaultType:"bus",attribution:"\xA9 R\xE9gion Occitanie \xB7 liO",license:"ODbL"},{id:"perpignan",opCode:"SAN",opName:"Sankeo",opColor:"#0072bc",label:"Sankeo \xB7 Perpi\xF1\xE1n",kind:"gtfs-rt",url:"https://mybusfinder.fr/gtfsrt/sankeo/vehicle_positions.pb",bbox:[2.68,42.594,3.076,42.898],defaultType:"bus",attribution:"\xA9 Sankeo \xB7 Perpignan M\xE9diterran\xE9e M\xE9tropole",license:"Licence Ouverte 2.0"},{id:"cannes",opCode:"PAL",opName:"Palm Bus",opColor:"#0072bc",label:"Palm Bus \xB7 Cannes",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/palmbus-cannes-gtfs-rt-vehicle-position",alertsUrl:"https://proxy.transport.data.gouv.fr/resource/palmbus-cannes-gtfs-rt-service-alert",bbox:[6.888,43.457,7.08,43.648],defaultType:"bus",attribution:"\xA9 Palm Bus \xB7 Cannes Pays de L\xE9rins",license:"Licence Ouverte 2.0"},{id:"vannes",opCode:"KIC",opName:"Kic\xE9o",opColor:"#0072bc",label:"Kic\xE9o \xB7 Vannes",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/kiceo-vannes-gtfs-rt-vehicle-position",alertsUrl:"https://proxy.transport.data.gouv.fr/resource/kiceo-vannes-gtfs-rt-service-alert",bbox:[-2.954,47.472,-2.552,47.823],defaultType:"bus",attribution:"\xA9 Kic\xE9o \xB7 Golfe du Morbihan Vannes Agglom\xE9ration",license:"Licence Ouverte 2.0"},{id:"quimper",opCode:"QUB",opName:"QUB",opColor:"#0072bc",label:"QUB \xB7 Quimper",kind:"gtfs-rt",url:"https://feed-qub-quimper.ratpdev.com/GTFS-RT_vehiclePosition/gtfs-rt.bin",alertsUrl:"https://notify.ratpdev.com/api/networks/RD%20QUIMPER/alerts/gtfsrt",bbox:[-4.245,47.934,-3.917,48.137],defaultType:"bus",attribution:"\xA9 QUB \xB7 Quimper Bretagne Occidentale",license:"ODbL"},{id:"valence",opCode:"CIT",opName:"Cit\xE9a",opColor:"#0072bc",label:"Cit\xE9a \xB7 Valence",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/citea-valence-gtfs-rt-vehicle-position",alertsUrl:"https://proxy.transport.data.gouv.fr/resource/citea-valence-gtfs-rt-service-alert",bbox:[4.727,44.777,5.251,45.223],defaultType:"bus",attribution:"\xA9 Cit\xE9a \xB7 Valence Romans Mobilit\xE9s",license:"Licence Ouverte 2.0"},{id:"fuenlabrada",opCode:"EMTF",opName:"EMT Fuenlabrada",opColor:"#0072bc",label:"EMT \xB7 Fuenlabrada",kind:"gtfs-rt",url:"https://api.control.optibus.co/opendata/v1/gtfs-rt/vehicle-positions?uid=c-5cfcd2d1",alertsUrl:"https://api.control.optibus.co/opendata/v1/gtfs-rt/alerts?uid=c-5cfcd2d1",bbox:[-3.871,40.246,-3.727,40.331],defaultType:"bus",attribution:"\xA9 EMT Fuenlabrada \xB7 Optibus Open Data",license:"Open Data Fuenlabrada"},{id:"alavabus",opCode:"ALA",opName:"\xC1lavaBus",opColor:"#0072bc",label:"\xC1lavaBus \xB7 \xC1lava",kind:"gtfs-rt",url:"https://s3.itbatera.euskadi.eus/02-pro-e3525cfb1b3d99109c5220a2b24bcb30-inet/transport/moveuskadi/alavabus/position.bin",bbox:[-3.032,42.393,-1.928,43.324],defaultType:"bus",attribution:"\xA9 \xC1lavaBus \xB7 Open Data Euskadi (CC BY 4.0)",license:"CC BY 4.0"},{id:"kbus",opCode:"KBU",opName:"KBus Barakaldo",opColor:"#0072bc",label:"KBus \xB7 Barakaldo",kind:"gtfs-rt",url:"https://data.ctb.eus/saeopendata/kbus/FeedVehicles.pb",alertsUrl:"https://data.ctb.eus/saeopendata/kbus/FeedAlerts.pb",bbox:[-3.04,43.253,-2.939,43.325],defaultType:"bus",attribution:"\xA9 KBus \xB7 CTB (datos abiertos)",license:"CTB Open Data"},{id:"auvasa",opCode:"AUV",opName:"AUVASA",opColor:"#0072bc",label:"AUVASA \xB7 Valladolid",kind:"gtfs-rt",url:"http://212.170.201.204:50080/GTFSRTapi/api/vehicleposition",alertsUrl:"http://212.170.201.204:50080/GTFSRTapi/api/alert",bbox:[-4.85,41.55,-4.65,41.72],defaultType:"bus",attribution:"\xA9 AUVASA (datos abiertos)",license:"AUVASA Open Data"},{id:"lynx",opCode:"LYNX",opName:"LYNX Orlando",opColor:"#0072bc",label:"LYNX \xB7 Orlando",kind:"gtfs-rt",url:"http://gtfsrt.golynx.com/gtfsrt/GTFS_VehiclePositions.pb",bbox:[-81.507,28.381,-81.324,28.64],defaultType:"bus",attribution:"\xA9 Central Florida Regional Transportation Authority",license:"LYNX Open Data"},{id:"albany",opCode:"CDTA",opName:"CDTA",opColor:"#0072bc",label:"CDTA \xB7 Albany",kind:"gtfs-rt",url:"http://gtfs.cdta.org:8080/gtfsrealtime/VehiclePositions",bbox:[-73.978,42.612,-73.644,43.133],defaultType:"bus",attribution:"\xA9 Capital District Transportation Authority",license:"CDTA Open Data"},{id:"cincinnati",opCode:"MET",opName:"Metro Cincinnati",opColor:"#0072bc",label:"Metro \xB7 Cincinnati",kind:"gtfs-rt",url:"https://tmgtfsprd.sorttrpcloud.com/TMGTFSRealTimeWebService/vehicle/vehiclepositions.pb",alertsUrl:"https://tmgtfsprd.sorttrpcloud.com/TMGTFSRealTimeWebService/alert/alerts.pb",bbox:[-84.661,39.057,-84.342,39.292],defaultType:"bus",attribution:"\xA9 Southwest Ohio Regional Transit Authority",license:"Metro Open Data"},{id:"nashville",opCode:"WEGO",opName:"WeGo Nashville",opColor:"#0072bc",label:"WeGo \xB7 Nashville",kind:"gtfs-rt",url:"http://transitdata.nashvillemta.org/TMGTFSRealTimeWebService/vehicle/vehiclepositions.pb",alertsUrl:"http://transitdata.nashvillemta.org/TMGTFSRealTimeWebService/alert/alerts.pb",bbox:[-86.947,36.023,-86.566,36.33],defaultType:"bus",attribution:"\xA9 Nashville MTA \xB7 WeGo Public Transit",license:"WeGo Open Data"},{id:"pierce",opCode:"PT",opName:"Pierce Transit",opColor:"#0072bc",label:"Pierce Transit \xB7 Tacoma",kind:"gtfs-rt",url:"https://api.pugetsound.onebusaway.org/api/gtfs_realtime/vehicle-positions-for-agency/3.pb",alertsUrl:"https://api.pugetsound.onebusaway.org/api/gtfs_realtime/alerts-for-agency/3.pb",bbox:[-122.617,47.043,-122.267,47.331],defaultType:"bus",attribution:"\xA9 Pierce Transit \xB7 OneBusAway Puget Sound",license:"Pierce Transit Open Data"},{id:"madison",opCode:"MAD",opName:"Metro Transit Madison",opColor:"#0072bc",label:"Metro \xB7 Madison",kind:"gtfs-rt",url:"https://metromap.cityofmadison.com/gtfsrt/vehicles",alertsUrl:"https://metromap.cityofmadison.com/gtfsrt/alerts",bbox:[-89.551,42.988,-89.222,43.188],defaultType:"bus",attribution:"\xA9 City of Madison Metro Transit",license:"Madison Open Data"},{id:"ripta",opCode:"RIPTA",opName:"RIPTA",opColor:"#0072bc",label:"RIPTA \xB7 Providence",kind:"gtfs-rt",url:"http://realtime.ripta.com:81/api/vehiclepositions?format=gtfs.proto",bbox:[-71.451,41.553,-71.212,41.91],defaultType:"bus",attribution:"\xA9 Rhode Island Public Transit Authority",license:"RIPTA Open Data"},{id:"riverside",opCode:"RTA",opName:"Riverside Transit Agency",opColor:"#0072bc",label:"RTA \xB7 Riverside",kind:"gtfs-rt",url:"https://rtabus.com/gtfsrt/vehicles",alertsUrl:"https://rtabus.com/gtfsrt/alerts",bbox:[-117.99,33.706,-116.897,34.038],defaultType:"bus",attribution:"\xA9 Riverside Transit Agency",license:"RTA Open Data"},{id:"lane",opCode:"LTD",opName:"Lane Transit District",opColor:"#0072bc",label:"LTD \xB7 Eugene",kind:"gtfs-rt",url:"https://feed.ltd.org/TMGTFSRealTimeWebService/Vehicle/VehiclePositions.pb",alertsUrl:"https://feed.ltd.org/TMGTFSRealTimeWebService/Alert/Alerts.pb",bbox:[-123.212,43.997,-122.898,44.144],defaultType:"bus",attribution:"\xA9 Lane Transit District",license:"LTD Open Data"},{id:"london-ont",opCode:"LTC",opName:"London Transit Commission",opColor:"#0072bc",label:"LTC \xB7 London (Ontario)",kind:"gtfs-rt",url:"http://gtfs.ltconline.ca/Vehicle/VehiclePositions.pb",alertsUrl:"http://gtfs.ltconline.ca/Alert/Alerts.pb",bbox:[-81.338,42.909,-81.119,43.056],defaultType:"bus",attribution:"\xA9 London Transit Commission",license:"LTC Open Data"},{id:"victoria",opCode:"BCT",opName:"BC Transit",opColor:"#0072bc",label:"BC Transit \xB7 Victoria",kind:"gtfs-rt",url:"https://bct.tmix.se/gtfs-realtime/vehicleupdates.pb?operatorIds=48",alertsUrl:"https://bct.tmix.se/gtfs-realtime/alerts.pb?operatorIds=48",bbox:[-123.764,48.348,-123.249,48.718],defaultType:"bus",attribution:"\xA9 BC Transit",license:"BC Transit Open Data"},{id:"cairns",opCode:"SUN",opName:"Sunbus Cairns",opColor:"#0072bc",label:"Sunbus \xB7 Cairns",kind:"gtfs-rt",url:"https://gtfsrt.api.translink.com.au/api/realtime/CNS/VehiclePositions",alertsUrl:"https://gtfsrt.api.translink.com.au/api/realtime/CNS/Alerts",bbox:[145.637,-17.044,145.816,-16.738],defaultType:"bus",attribution:"\xA9 TransLink Queensland \xB7 Sunbus",license:"Queensland Open Data"},{id:"venice-boat",opCode:"ACTV",opName:"ACTV Navigazione",opColor:"#0072bc",label:"ACTV \xB7 Venecia (vaporetti)",kind:"gtfs-rt",url:"https://proxy.busone.app/actv-nav/gtfs-rt/vehicle-positions.pb",bbox:[12.244,45.195,12.472,45.518],defaultType:"ferry",attribution:"\xA9 ACTV v\xEDa proxy BusOne",license:"Open Data Venezia (proxy de terceros)"},{id:"cotral",opCode:"COT",opName:"Cotral",opColor:"#0072bc",label:"Cotral \xB7 Lacio",kind:"gtfs-rt",url:"https://proxy.busone.app/cotral/gtfs-rt/vehicle-positions.pb",bbox:[11.302,41.091,14.175,42.866],defaultType:"bus",attribution:"\xA9 Cotral v\xEDa proxy BusOne",license:"Open Data Lazio (proxy de terceros)"},{id:"elron",opCode:"ELR",opName:"Elron",opColor:"#f26522",label:"Elron \xB7 Estonia (trenes)",kind:"gtfs-rt",url:"https://jbb.ghsq.de/gtfs/elron/VehiclePositions",bbox:[23.861,58.588,26.755,59.503],defaultType:"rail",attribution:"\xA9 Elron v\xEDa proxy comunitario",license:"Open Data Estonia (proxy de terceros)"},{id:"troyes",opCode:"TCAT",opName:"TCAT",opColor:"#0072bc",label:"TCAT \xB7 Troyes",kind:"gtfs-rt",url:"http://94.143.218.42:13486/ProfilGtfsRt2_0RSProducer-TCAT/VehiclePosition.pb",alertsUrl:"http://94.143.218.42:13486/ProfilGtfsRt2_0RSProducer-TCAT/Alert.pb",bbox:[3.965,48.212,4.188,48.364],defaultType:"bus",attribution:"\xA9 TCAT \xB7 Troyes Champagne M\xE9tropole",license:"ODbL"},{id:"halifax",opCode:"HT",opName:"Halifax Transit",opColor:"#0072bc",label:"Halifax Transit \xB7 Halifax",kind:"gtfs-rt",url:"http://gtfs.halifax.ca/realtime/Vehicle/VehiclePositions.pb",alertsUrl:"http://gtfs.halifax.ca/realtime/Alert/Alerts.pb",bbox:[-63.75,44.55,-63.45,44.85],defaultType:"bus",attribution:"\xA9 Halifax Regional Municipality",license:"Halifax Open Data"},{id:"indygo",opCode:"IG",opName:"IndyGo",opColor:"#e30613",label:"IndyGo \xB7 Indianapolis",kind:"gtfs-rt",url:"https://realtime.indygo.net/infopoint/GTFS-Realtime.ashx?&Type=VehiclePosition&serverid=0",bbox:[-86.35,39.65,-85.95,40.05],defaultType:"bus",attribution:"\xA9 Indianapolis Public Transportation Corporation",license:"IndyGo Open Data"},{id:"kl-bus",opCode:"RKL",opName:"Rapid KL",opColor:"#006cff",label:"Rapid KL \xB7 Kuala Lumpur",kind:"gtfs-rt",url:"https://api.data.gov.my/gtfs-realtime/vehicle-position/prasarana/?category=rapid-bus-kl",bbox:[101.45,2.95,101.9,3.35],defaultType:"bus",intervalMs:3e4,attribution:"\xA9 Prasarana Malaysia \xB7 data.gov.my (CC BY 4.0)",license:"CC-BY-4.0"},{id:"kl-mrtfeeder",opCode:"MRT",opName:"MRT Feeder Bus",opColor:"#007a3d",label:"MRT Feeder \xB7 Kuala Lumpur",kind:"gtfs-rt",url:"https://api.data.gov.my/gtfs-realtime/vehicle-position/prasarana/?category=rapid-bus-mrtfeeder",bbox:[101.4,2.85,101.9,3.35],defaultType:"bus",intervalMs:3e4,attribution:"\xA9 Prasarana Malaysia \xB7 data.gov.my (CC BY 4.0)",license:"CC-BY-4.0"},{id:"penang",opCode:"RPG",opName:"Rapid Penang",opColor:"#f26522",label:"Rapid Penang \xB7 George Town",kind:"gtfs-rt",url:"https://api.data.gov.my/gtfs-realtime/vehicle-position/prasarana/?category=rapid-bus-penang",bbox:[100.15,5.05,100.55,5.65],defaultType:"bus",intervalMs:3e4,attribution:"\xA9 Prasarana Malaysia \xB7 data.gov.my (CC BY 4.0)",license:"CC-BY-4.0"},{id:"johor",opCode:"MYB",opName:"myBAS Johor Bahru",opColor:"#ff40b4",label:"myBAS \xB7 Johor Bahru",kind:"gtfs-rt",url:"https://api.data.gov.my/gtfs-realtime/vehicle-position/mybas-johor/",bbox:[103.5,1.32,103.98,1.78],defaultType:"bus",intervalMs:3e4,attribution:"\xA9 APAD \xB7 data.gov.my (CC BY 4.0)",license:"CC-BY-4.0"},{id:"tper",opCode:"TPER",opName:"TPER",opColor:"#e00070",label:"TPER \xB7 Bolonia y Ferrara",kind:"gtfs-rt",url:"https://proxy.busone.app/tper/gtfs-rt/vehicle-positions.pb",bbox:[10.75,44.05,12.4,45.05],defaultType:"bus",attribution:"\xA9 TPER \xB7 v\xEDa BusOne Proxy",license:"BusOne Proxy (uso personal/no lucrativo)"},{id:"anm",opCode:"ANM",opName:"ANM Napoli",opColor:"#0057a8",label:"ANM \xB7 N\xE1poles",kind:"gtfs-rt",url:"https://proxy.busone.app/anm/gtfs-rt/vehicle-positions.pb",bbox:[14.1,40.75,14.45,40.97],defaultType:"bus",attribution:"\xA9 ANM Napoli \xB7 v\xEDa BusOne Proxy",license:"BusOne Proxy (uso personal/no lucrativo)"},{id:"toscana",opCode:"AT",opName:"Autolinee Toscane",opColor:"#00a651",label:"Autolinee Toscane \xB7 Toscana",kind:"gtfs-rt",url:"https://proxy.busone.app/toscana/gtfs-rt/vehicle-positions.pb",bbox:[9.85,42.35,12.25,44.4],defaultType:"bus",attribution:"\xA9 Autolinee Toscane \xB7 v\xEDa BusOne Proxy",license:"BusOne Proxy (uso personal/no lucrativo)"},{id:"tplfvg",opCode:"TPL",opName:"TPL Friuli Venezia Giulia",opColor:"#00aa13",label:"TPL FVG \xB7 Trieste y \xDAdine",kind:"gtfs-rt",url:"https://proxy.busone.app/TPLFVG/gtfs-rt/vehicle-positions.pb",bbox:[12.4,45.55,13.95,46.6],defaultType:"bus",attribution:"\xA9 TPL FVG \xB7 v\xEDa BusOne Proxy",license:"BusOne Proxy (uso personal/no lucrativo)"},{id:"brescia",opCode:"BSM",opName:"Brescia Mobilit\xE0",opColor:"#d2232a",label:"Brescia Mobilit\xE0 \xB7 Brescia",kind:"gtfs-rt",url:"https://proxy.busone.app/brescia/gtfs-rt/vehicle-positions.pb",bbox:[10.1,45.4,10.65,45.65],defaultType:"bus",attribution:"\xA9 Brescia Mobilit\xE0 \xB7 v\xEDa BusOne Proxy",license:"BusOne Proxy (uso personal/no lucrativo)"},{id:"autoguidovie",opCode:"AGV",opName:"Autoguidovie",opColor:"#58ac25",label:"Autoguidovie \xB7 Pav\xEDa",kind:"gtfs-rt",url:"https://proxy.busone.app/autoguidovie/gtfs-rt/vehicle-positions.pb",bbox:[8.7,44.8,10.05,45.72],defaultType:"bus",attribution:"\xA9 Autoguidovie \xB7 v\xEDa BusOne Proxy",license:"BusOne Proxy (uso personal/no lucrativo)"},{id:"ctm",opCode:"CTM",opName:"CTM Cagliari",opColor:"#c20e1a",label:"CTM \xB7 Cagliari",kind:"gtfs-rt",url:"https://proxy.busone.app/ctm/gtfs-rt/vehicle-positions.pb",bbox:[8.9,39.15,9.4,39.35],defaultType:"bus",attribution:"\xA9 CTM Cagliari \xB7 v\xEDa BusOne Proxy",license:"BusOne Proxy (uso personal/no lucrativo)"},{id:"amts",opCode:"AMTS",opName:"AMTS Catania",opColor:"#2485db",label:"AMTS \xB7 Catania",kind:"gtfs-rt",url:"https://proxy.busone.app/amts/gtfs-rt/vehicle-positions.pb",bbox:[14.95,37.42,15.2,37.62],defaultType:"bus",attribution:"\xA9 AMTS Catania \xB7 v\xEDa BusOne Proxy",license:"BusOne Proxy (uso personal/no lucrativo)"},{id:"transmilenio-bogota",opCode:"TM",opName:"TransMilenio",opColor:"#e30613",label:"TransMilenio \xB7 Bogot\xE1",kind:"gtfs-rt",url:"https://gtfs.transmilenio.gov.co/positions.pb",alertsUrl:"https://gtfs.transmilenio.gov.co/alerts.pb",bbox:[-74.222,4.478,-74.008,4.783],defaultType:"bus",attribution:"\xA9 TransMilenio S.A. \xB7 Bogot\xE1 (CC BY-SA 4.0)",license:"CC BY-SA 4.0"},{id:"mobi-rio",opCode:"MOBI",opName:"MOBI-Rio",opColor:"#00a19a",label:"MOBI-Rio \xB7 R\xEDo de Janeiro",kind:"gtfs-rt",url:"https://dados.mobilidade.rio/gtfs/realtime",bbox:[-43.73,-23.06,-43.172,-22.771],defaultType:"bus",attribution:"\xA9 MOBI-Rio / Prefeitura do Rio \xB7 Data.Rio (CC BY 4.0)",license:"CC BY 4.0"},{id:"carris-lisboa",opCode:"CAR",opName:"Carris",opColor:"#f9b233",label:"Carris \xB7 Lisboa",kind:"gtfs-rt",url:"https://gateway.carris.pt/gateway/gtfs/api/v2.8/GTFS/realtime/vehiclepositions",bbox:[-9.248,38.676,-9.08,38.815],defaultType:"bus",attribution:"\xA9 Carris \xB7 Lisboa (CC BY 4.0)",license:"CC BY 4.0"},{id:"foli-turku",opCode:"F\xD6LI",opName:"F\xF6li",opColor:"#f39200",label:"F\xF6li \xB7 Turku",kind:"gtfs-rt",url:"https://data.foli.fi/gtfs-rt/vehiclepositions",alertsUrl:"https://data.foli.fi/gtfs-rt/alerts",bbox:[21.989,60.259,22.499,60.615],defaultType:"bus",attribution:"\xA9 F\xF6li \xB7 Turku (CC BY 4.0)",license:"CC BY 4.0"},{id:"cleveland-gcrta",opCode:"RTA",opName:"GCRTA",opColor:"#005daa",label:"GCRTA \xB7 Cleveland",kind:"gtfs-rt",url:"https://gtfs-rt.gcrta.vontascloud.com/TMGTFSRealTimeWebService/Vehicle/VehiclePositions.pb",alertsUrl:"https://gtfs-rt.gcrta.vontascloud.com/TMGTFSRealTimeWebService/Alert/Alerts.pb",bbox:[-81.99,41.302,-81.436,41.657],defaultType:"bus",attribution:"\xA9 Greater Cleveland RTA (Open Data)",license:"GCRTA Open Data"},{id:"sendai-bus",opCode:"SEN",opName:"Sendai Municipal Bus",opColor:"#009444",label:"Autob\xFAs municipal \xB7 Sendai",kind:"gtfs-rt",url:"https://api-public.odpt.org/api/v4/gtfs/realtime/odpt_SendaiMunicipal_bus_realtime_information_vehicle",bbox:[140.794,38.185,140.968,38.343],defaultType:"bus",attribution:"\xA9 \u4ED9\u53F0\u5E02\u4EA4\u901A\u5C40 / ODPT (CC BY 4.0)",license:"CC BY 4.0"},{id:"tours-filbleu",opCode:"FIL",opName:"FilBleu",opColor:"#00a0af",label:"FilBleu \xB7 Tours",kind:"gtfs-rt",url:"https://data.filbleu.fr/ws-tr/gtfs-rt/opendata/vehicle-positions",bbox:[.573,47.314,.799,47.469],defaultType:"bus",attribution:"\xA9 Tours M\xE9tropole / FilBleu (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"valenciennes-transvilles",opCode:"TV",opName:"Transvilles",opColor:"#e30613",label:"Transvilles \xB7 Valenciennes",kind:"gtfs-rt",url:"https://ara-api.enroute.mobi/transvilles/gtfs",bbox:[3.305,50.26,3.702,50.528],defaultType:"bus",attribution:"\xA9 SIMOUV / Transvilles (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"avignon-orizo",opCode:"ORI",opName:"Orizo",opColor:"#f39200",label:"Orizo \xB7 Avi\xF1\xF3n",kind:"gtfs-rt",url:"https://api.maas-fr.cityway.fr/dataflow/vehicule-tc-tr/download?provider=ORIZO&dataFormat=gtfs-rt",bbox:[4.722,43.871,4.975,44.006],defaultType:"bus",attribution:"\xA9 Grand Avignon / Orizo (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"kingston-transit-ca",opCode:"KT",opName:"Kingston Transit",opColor:"#005daa",label:"Kingston Transit \xB7 Kingston (CA)",kind:"gtfs-rt",url:"https://api.cityofkingston.ca/gtfs-realtime/vehicleupdates.pb",alertsUrl:"https://api.cityofkingston.ca/gtfs-realtime/alerts.pb",bbox:[-77.191,44.18,-76.399,45.871],defaultType:"bus",attribution:"\xA9 City of Kingston / Kingston Transit (Open Data)",license:"Open Data"},{id:"louisville-tarc",opCode:"TARC",opName:"TARC",opColor:"#005daa",label:"TARC \xB7 Louisville",kind:"gtfs-rt",url:"https://tarc.rideralerts.com/InfoPoint/GTFS-realtime.ashx?Type=VehiclePosition",alertsUrl:"https://tarc.rideralerts.com/InfoPoint/GTFS-realtime.ashx?Type=Alert",bbox:[-85.886,38.118,-85.554,38.365],defaultType:"bus",attribution:"\xA9 TARC Louisville (Open Data)",license:"TARC Open Data"},{id:"goraleigh",opCode:"GR",opName:"GoRaleigh",opColor:"#e31837",label:"GoRaleigh \xB7 Raleigh",kind:"gtfs-rt",url:"https://www.goraleighlive.org/gtfsrt/vehicles",alertsUrl:"https://www.goraleighlive.org/gtfsrt/alerts",bbox:[-78.767,35.672,-78.45,35.92],defaultType:"bus",attribution:"\xA9 City of Raleigh / GoRaleigh (Open Data)",license:"Open Data"},{id:"ploiesti-tce",opCode:"TCE",opName:"TCE Ploie\u0219ti",opColor:"#0072bc",label:"TCE \xB7 Ploie\u0219ti",kind:"gtfs-rt",url:"https://ploiesti-rt-feed.gtfs.ro/vehiclePositions",bbox:[25.942,44.89,26.096,44.989],defaultType:"bus",attribution:"\xA9 TCE Ploie\u0219ti \xB7 gtfs.ro (Open Data)",license:"Open Data Ruman\xEDa"},{id:"cherbourg-cotentin",opCode:"CAP",opName:"Cap Cotentin",opColor:"#00a19a",label:"Cap Cotentin \xB7 Cherburgo",kind:"gtfs-rt",url:"https://app.pysae.com/api/v2/groups/transdev-cotentin/gtfs-rt",bbox:[-1.911,49.415,-1.23,49.718],defaultType:"bus",attribution:"\xA9 Communaut\xE9 d'agglom\xE9ration Le Cotentin (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"durham-region-ca",opCode:"DRT",opName:"Durham Region Transit",opColor:"#005daa",label:"Durham Region Transit \xB7 Oshawa",kind:"gtfs-rt",url:"https://drtonline.durhamregiontransit.com/gtfsrealtime/VehiclePositions",bbox:[-79.231,43.747,-78.649,44.139],defaultType:"bus",attribution:"\xA9 Durham Region Transit (Open Data)",license:"Open Data"},{id:"godurham",opCode:"GD",opName:"GoDurham",opColor:"#005daa",label:"GoDurham \xB7 Durham (NC)",kind:"gtfs-rt",url:"https://godurham.rideralerts.com/InfoPoint/GTFS-Realtime.ashx?Type=VehiclePosition",bbox:[-79.017,35.891,-78.763,36.105],defaultType:"bus",attribution:"\xA9 City of Durham / GoDurham (Open Data)",license:"Open Data"},{id:"akron-metro",opCode:"METRO",opName:"METRO RTA",opColor:"#005daa",label:"METRO \xB7 Akron",kind:"gtfs-rt",url:"https://realtimemetro.availtec.com/infopoint/GTFS-Realtime.ashx?&Type=VehiclePosition&serverid=0",bbox:[-81.698,40.938,-81.353,41.365],defaultType:"bus",attribution:"\xA9 METRO Regional Transit Authority, Akron (Open Data)",license:"Open Data"},{id:"carsud-reunion",opCode:"CARSUD",opName:"CARSUD",opColor:"#f39200",label:"CARSUD \xB7 Reuni\xF3n",kind:"gtfs-rt",url:"https://zenbus.net/gtfs/rt/poll.proto?src=true&dataset=carsud-reunion",bbox:[55.458,-21.402,55.785,-21.185],defaultType:"bus",attribution:"\xA9 CASUD / CARSUD, La R\xE9union (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"guelph-transit",opCode:"GT",opName:"Guelph Transit",opColor:"#007a33",label:"Guelph Transit \xB7 Guelph",kind:"gtfs-rt",url:"https://glphprdtmgtfs.glphtrpcloud.com/tmgtfsrealtimewebservice/vehicle/vehiclepositions.pb",alertsUrl:"https://glphprdtmgtfs.glphtrpcloud.com/tmgtfsrealtimewebservice/alert/alerts.pb",bbox:[-80.33,43.479,-80.165,43.585],defaultType:"bus",attribution:"\xA9 City of Guelph / Guelph Transit (Open Data)",license:"Open Data"},{id:"allentown-lanta",opCode:"LANTA",opName:"LANta",opColor:"#005daa",label:"LANta \xB7 Allentown",kind:"gtfs-rt",url:"https://realtimelanta.availtec.com/InfoPoint/GTFS-Realtime.ashx?Type=VehiclePosition",alertsUrl:"https://realtimelanta.availtec.com/InfoPoint/GTFS-Realtime.ashx?Type=Alert",bbox:[-75.672,40.488,-75.17,40.783],defaultType:"bus",attribution:"\xA9 Lehigh and Northampton Transportation Authority (Open Data)",license:"Open Data"},{id:"fairfax-connector",opCode:"FC",opName:"Fairfax Connector",opColor:"#005daa",label:"Fairfax Connector \xB7 Fairfax",kind:"gtfs-rt",url:"https://www.fairfaxcounty.gov/gtfsrt/vehicles",alertsUrl:"https://www.fairfaxcounty.gov/gtfsrt/alerts",bbox:[-77.448,38.664,-77.017,39.014],defaultType:"bus",attribution:"\xA9 Fairfax County / Fairfax Connector (Open Data)",license:"Open Data"},{id:"grandrapids-rapid",opCode:"RAPID",opName:"The Rapid",opColor:"#007a33",label:"The Rapid \xB7 Grand Rapids",kind:"gtfs-rt",url:"https://connect.ridetherapid.org/infopoint/GTFS-Realtime.ashx?Type=VehiclePosition",alertsUrl:"https://connect.ridetherapid.org/infopoint/GTFS-Realtime.ashx?Type=Alert",bbox:[-85.799,42.831,-85.572,43.052],defaultType:"bus",attribution:"\xA9 Interurban Transit Partnership / The Rapid (Open Data)",license:"Open Data"},{id:"kumamoto-sanko",opCode:"SANKO",opName:"Sanko Bus",opColor:"#e30613",label:"Sanko Bus \xB7 Kumamoto",kind:"gtfs-rt",url:"https://km.bus-vision.jp/realtime/sankobus_vpos_update.bin",bbox:[129.986,32.156,130.941,33.612],defaultType:"bus",attribution:"\xA9 \u7523\u4EA4\u30D0\u30B9 Sanko Bus (CC BY 4.0)",license:"CC BY 4.0"},{id:"sete-sam",opCode:"SAM",opName:"S\xE8te Agglop\xF4le Mobilit\xE9",opColor:"#00a19a",label:"SAM \xB7 S\xE8te",kind:"gtfs-rt",url:"https://sete.ceccli.com/gtfs/VehiclePositions.pb",bbox:[3.571,43.373,3.767,43.519],defaultType:"bus",attribution:"\xA9 S\xE8te Agglop\xF4le M\xE9diterran\xE9e (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"saint-malo-mat",opCode:"MAT",opName:"MAT Saint-Malo",opColor:"#005daa",label:"MAT \xB7 Saint-Malo",kind:"gtfs-rt",url:"https://proxy.transport.data.gouv.fr/resource/mat-st-malo-gtfs-rt",bbox:[-2.039,48.579,-1.878,48.709],defaultType:"bus",attribution:"\xA9 Saint-Malo Agglom\xE9ration / MAT \xB7 transport.data.gouv.fr (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"sarasota-scat",opCode:"SCAT",opName:"Sarasota County Area Transit",opColor:"#f39200",label:"SCAT \xB7 Sarasota",kind:"gtfs-rt",url:"https://breezerider.tripsparkhost.com/gtfs/Realtime/GTFS_VehiclePositions.pb",bbox:[-82.614,27.003,-82.257,27.534],defaultType:"bus",attribution:"\xA9 Sarasota County Area Transit (Open Data)",license:"Open Data"},{id:"bradenton-mcat",opCode:"MCAT",opName:"Manatee County Area Transit",opColor:"#005daa",label:"MCAT \xB7 Bradenton",kind:"gtfs-rt",url:"https://realtimemcat.availtec.com/InfoPoint/GTFS-Realtime.ashx?Type=VehiclePosition",bbox:[-82.736,27.323,-82.474,27.543],defaultType:"bus",attribution:"\xA9 Manatee County Area Transit (Open Data)",license:"Open Data"},{id:"beauvais-corolis",opCode:"COR",opName:"Corolis",opColor:"#e30613",label:"Corolis \xB7 Beauvais",kind:"gtfs-rt",url:"https://api.oisemob.cityway.fr/dataflow/vehicule-tc-tr/download?provider=COROLIS_URB&dataFormat=gtfs-rt",bbox:[2.03,49.39,2.133,49.471],defaultType:"bus",attribution:"\xA9 Oise Mobilit\xE9 / Corolis (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"frejus-agglobus",opCode:"AGGLO",opName:"Agglobus",opColor:"#00a19a",label:"Agglobus \xB7 Fr\xE9jus",kind:"gtfs-rt",url:"https://api.pysae.com/api/v4/groups/agglobus-cavem/gtfs-rt",bbox:[6.65,43.38,6.907,43.494],defaultType:"bus",attribution:"\xA9 Est\xE9rel C\xF4te d'Azur Agglom\xE9ration / Agglobus (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"ales-alesy",opCode:"ALESY",opName:"Ales'Y",opColor:"#f39200",label:"Ales'Y \xB7 Al\xE8s",kind:"gtfs-rt",url:"https://alesy.plateforme-2cloud.com/api/gtfsrt/2.0/vehiclepositions/ALESY-6574-4401-7572/bin",bbox:[3.928,44,4.179,44.322],defaultType:"bus",attribution:"\xA9 Al\xE8s Agglom\xE9ration / Ales'Y (ODbL 1.0)",license:"ODbL 1.0"},{id:"agen-tempo",opCode:"TEMPO",opName:"Tempo",opColor:"#0072bc",label:"Tempo \xB7 Agen",kind:"gtfs-rt",url:"https://api.pysae.com/api/v4/groups/agen/gtfs-rt",bbox:[.537,44.15,.72,44.246],defaultType:"bus",attribution:"\xA9 Agglom\xE9ration d'Agen / Tempo (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"kuching-mybas",opCode:"BAS",opName:"BAS.MY Kuching",opColor:"#e30613",label:"BAS.MY \xB7 Kuching",kind:"gtfs-rt",url:"https://api.data.gov.my/gtfs-realtime/vehicle-position/mybas-kuching",intervalMs:3e4,bbox:[110.115,1.246,110.487,1.699],defaultType:"bus",attribution:"\xA9 APAD \xB7 data.gov.my (CC BY 4.0)",license:"CC-BY-4.0"},{id:"rzeszow-pks",opCode:"PKS",opName:"PKS Rzesz\xF3w",opColor:"#005daa",label:"PKS \xB7 Rzesz\xF3w",kind:"gtfs-rt",url:"https://www.mpkrzeszow.pl/gtfs-pks/rt/gtfsrt.pb",bbox:[21.799,49.909,22.123,50.235],defaultType:"bus",attribution:"\xA9 PKS w Rzeszowie S.A. (Open Data)",license:"Open Data"},{id:"aomori-bus",opCode:"AOM",opName:"Aomori City Bus",opColor:"#0072bc",label:"Autob\xFAs municipal \xB7 Aomori",kind:"gtfs-rt",url:"https://api-public.odpt.org/api/v4/gtfs/realtime/odpt_AomoriCity_AllLines_vehicle",bbox:[140.643,40.763,140.818,40.875],defaultType:"bus",attribution:"\xA9 \u9752\u68EE\u5E02\u4F01\u696D\u5C40\u4EA4\u901A\u90E8 / ODPT (CC BY 4.0)",license:"CC BY 4.0"},{id:"tarbes-tlp",opCode:"TLP",opName:"TLP Mobilit\xE9s",opColor:"#00a19a",label:"TLP Mobilit\xE9s \xB7 Tarbes",kind:"gtfs-rt",url:"https://zenbus.net/gtfs/rt/poll.proto?dataset=tlp-mobilites&src=true",bbox:[-.065,43.072,.128,43.286],defaultType:"bus",attribution:"\xA9 Tarbes-Lourdes-Pyr\xE9n\xE9es / TLP Mobilit\xE9s (Licence Ouverte 2.0)",license:"Licence Ouverte 2.0"},{id:"reading-barta",opCode:"BARTA",opName:"BARTA",opColor:"#005daa",label:"BARTA \xB7 Reading",kind:"gtfs-rt",url:"https://busfinder.bartabus.com/Infopoint/gtfs-realtime.ashx?type=vehicleposition",bbox:[-76.021,40.29,-75.887,40.562],defaultType:"bus",attribution:"\xA9 Berks Area Regional Transportation Authority (Open Data)",license:"Open Data"},{id:"greenville-greenlink",opCode:"GL",opName:"Greenlink",opColor:"#007a33",label:"Greenlink \xB7 Greenville (SC)",kind:"gtfs-rt",url:"https://gtfsrt.greenlink.cadavl.com/ProfilGtfsRt2_0RSProducer-GTA/VehiclePosition.pb",bbox:[-82.459,34.725,-82.243,34.897],defaultType:"bus",attribution:"\xA9 Greenville Transit Authority / Greenlink (Open Data)",license:"Open Data"},{id:"lexington-lextran",opCode:"LEX",opName:"Lextran",opColor:"#005daa",label:"Lextran \xB7 Lexington",kind:"gtfs-rt",url:"https://mystop.lextran.com/InfoPoint/GTFS-Realtime.ashx?Type=VehiclePosition",bbox:[-84.579,37.953,-84.409,38.13],defaultType:"bus",attribution:"\xA9 Lexington Transit Authority / Lextran (Open Data)",license:"Open Data"},{id:"elk-mzk",opCode:"MZK",opName:"MZK E\u0142k",opColor:"#0072bc",label:"MZK \xB7 E\u0142k",kind:"gtfs-rt",url:"https://mkuran.pl/gtfs/elk.pb",bbox:[22.259,53.775,22.416,53.96],defaultType:"bus",attribution:"\xA9 MZK E\u0142k \xB7 mkuran.pl (CC0)",license:"CC0 1.0"},{id:"kumamoto-toshibus",opCode:"TOSHI",opName:"Kumamoto City Bus",opColor:"#009444",label:"Kumamoto City Bus \xB7 Kumamoto",kind:"gtfs-rt",url:"https://km.bus-vision.jp/realtime/toshibus_vpos_update.bin",bbox:[130.675,32.77,130.799,32.844],defaultType:"bus",attribution:"\xA9 \u718A\u672C\u90FD\u5E02\u30D0\u30B9 Kumamoto City Bus (CC BY 4.0)",license:"CC BY 4.0"},{id:"kumamoto-dentetsu",opCode:"DENT",opName:"Kumamoto Dentetsu Bus",opColor:"#e30613",label:"Kumamoto Dentetsu \xB7 Kumamoto",kind:"gtfs-rt",url:"https://km.bus-vision.jp/realtime/dentetsu_vpos_update.bin",bbox:[130.682,32.775,130.816,32.98],defaultType:"bus",attribution:"\xA9 \u718A\u672C\u96FB\u9244 Kumamoto Dentetsu (CC BY 4.0)",license:"CC BY 4.0"},{id:"toyama-tram",opCode:"CHIT",opName:"Toyama Chitetsu Tram",opColor:"#005daa",label:"Tranv\xEDa Chitetsu \xB7 Toyama",kind:"gtfs-rt",url:"https://gtfs-rt-files.buscatch.jp/toyama/chitetsu_tram/VehiclePositions.pb",bbox:[137.191,36.659,137.245,36.732],defaultType:"tram",attribution:"\xA9 \u5BCC\u5C71\u5730\u65B9\u9244\u9053 Toyama Chitetsu (CC0)",license:"CC0 1.0"},{id:"mta-lirr",opCode:"LIRR",opName:"MTA Long Island Rail Road",opColor:"#0039a6",label:"LIRR \xB7 Nueva York",kind:"gtfs-rt",url:"https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/lirr%2Fgtfs-lirr",bbox:[-74.037,40.55,-72.323,41.14],defaultType:"rail",attribution:"\xA9 MTA Long Island Rail Road (Open Data)",license:"MTA Open Data"}];function sa(a,e){if(!Number.isFinite(a)||!Number.isFinite(e))return null;let o=null,t=1/0,r=null,i=1/0;return F.forEach(s=>{let[n,l,u,b]=s.bbox;if(e>=n&&e<=u&&a>=l&&a<=b){let g=(u-n)*(b-l);g<t&&(t=g,o=s)}let p=(a-s.center[1])*111,v=(e-s.center[0])*111*Math.cos(a*Math.PI/180),m=Math.hypot(p,v);m<i&&(i=m,r=s)}),o||(i<=80?r:null)}var K=(a,e,o,t,r,i,s=13,n=.11)=>({id:a,name:{es:e,en:o},country:t,center:[i,r],zoom:s,bbox:[i-n,r-n,i+n,r+n]}),V=`madrid|Madrid||ES|40.4168|-3.7038|13.2|0.2
barcelona|Barcelona||ES|41.3874|2.1686|13.2|0.18
valencia|Valencia||ES|39.4699|-0.3763|13.2|0.16
sevilla|Sevilla|Seville|ES|37.3891|-5.9845|13.4|0.14
zaragoza|Zaragoza||ES|41.6488|-0.8891|13.2|0.14
malaga|M\xE1laga|Malaga|ES|36.7213|-4.4214|13.2|0.14
murcia|Murcia||ES|37.9922|-1.1307|13.2|0.13
palma|Palma de Mallorca|Palma|ES|39.5696|2.6502|13|0.15
laspalmas|Las Palmas||ES|28.1235|-15.4363|13|0.14
bilbao|Bilbao||ES|43.263|-2.935|13.4|0.13
alicante|Alicante||ES|38.3452|-0.481|13.2|0.13
cordoba|C\xF3rdoba|Cordoba|ES|37.8882|-4.7794|13.4|0.11
valladolid|Valladolid||ES|41.6523|-4.7245|13.4|0.11
vigo|Vigo||ES|42.2406|-8.7207|13.4|0.11
gijon|Gij\xF3n|Gijon|ES|43.5357|-5.6615|13.4|0.11
acoruna|A Coru\xF1a|A Coruna|ES|43.3623|-8.4115|13.4|0.11
granada|Granada||ES|37.1773|-3.5986|13.4|0.11
santander|Santander||ES|43.4623|-3.81|13.4|0.1
sansebastian|San Sebasti\xE1n|San Sebastian|ES|43.3183|-1.9812|13.4|0.1
pamplona|Pamplona||ES|42.8125|-1.6458|13.4|0.1
salamanca|Salamanca||ES|40.9701|-5.6635|13.4|0.09
tenerife|Tenerife||ES|28.4636|-16.2518|12.8|0.25
oviedo|Oviedo||ES|43.3619|-5.8494|13.4|0.11
almeria|Almer\xEDa|Almeria|ES|36.834|-2.4637|13.4|0.1
burgos|Burgos||ES|42.3439|-3.6969|13.4|0.09
cadiz|C\xE1diz|Cadiz|ES|36.5271|-6.2886|13.4|0.11
huelva|Huelva||ES|37.2614|-6.9447|13.4|0.09
leon|Le\xF3n|Leon|ES|42.5987|-5.5671|13.4|0.09
tarragona|Tarragona||ES|41.1189|1.2445|13.4|0.1
lleida|Lleida||ES|41.6176|0.62|13.4|0.09
girona|Girona||ES|41.9794|2.8214|13.4|0.09
ibiza|Ibiza||ES|38.9067|1.4206|13.2|0.11
lanzarote|Lanzarote||ES|28.963|-13.55|12.6|0.14
compostela|Santiago de Compostela||ES|42.8782|-8.5448|13.4|0.09
vitoriagasteiz|Vitoria-Gasteiz||ES|42.8467|-2.6716|13.4|0.09
toledo|Toledo||ES|39.8628|-4.0273|13.4|0.09
albacete|Albacete||ES|38.9942|-1.8585|13.4|0.09
castellon|Castell\xF3n de la Plana|Castellon de la Plana|ES|39.9864|-0.0513|13.4|0.09
elche|Elche||ES|38.2699|-0.7125|13.4|0.09
jerez|Jerez de la Frontera||ES|36.685|-6.1261|13.4|0.09
cartagenamurcia|Cartagena||ES|37.6257|-0.9966|13.4|0.09
logrono|Logro\xF1o|Logrono|ES|42.465|-2.4499|13.4|0.09
badajoz|Badajoz||ES|38.8794|-6.9707|13.4|0.09
caceres|C\xE1ceres|Caceres|ES|39.4745|-6.3711|13.4|0.09
jaen|Ja\xE9n|Jaen|ES|37.7796|-3.7849|13.4|0.09
ourense|Ourense||ES|42.3401|-7.8641|13.4|0.09
lugo|Lugo||ES|43.0121|-7.5558|13.4|0.09
pontevedra|Pontevedra||ES|42.431|-8.6446|13.4|0.09
ferrol|Ferrol||ES|43.4836|-8.232|13.4|0.09
ciudadreal|Ciudad Real||ES|38.9848|-3.9274|13.4|0.09
cuencaes|Cuenca||ES|40.0704|-2.1374|13.4|0.09
guadalajaraes|Guadalajara||ES|40.6333|-3.1667|13.4|0.09
segovia|Segovia||ES|40.9429|-4.1088|13.4|0.09
avila|\xC1vila|Avila|ES|40.6566|-4.7009|13.4|0.09
soria|Soria||ES|41.7636|-2.4649|13.4|0.09
teruel|Teruel||ES|40.3456|-1.1065|13.4|0.09
huesca|Huesca||ES|42.1401|-0.4087|13.4|0.09
palencia|Palencia||ES|42.0096|-4.5288|13.4|0.09
zamora|Zamora||ES|41.5033|-5.7446|13.4|0.09
ceuta|Ceuta||ES|35.8883|-5.3531|13.4|0.07
melilla|Melilla||ES|35.2919|-2.9373|13.4|0.07
marbella|Marbella||ES|36.5099|-4.8864|13.4|0.09
algeciras|Algeciras||ES|36.1408|-5.4562|13.4|0.09
torrevieja|Torrevieja||ES|37.9787|-0.6822|13.4|0.09
benidorm|Benidorm||ES|38.5411|-0.1225|13.4|0.09
gandia|Gand\xEDa|Gandia|ES|38.968|-0.1819|13.4|0.09
manresa|Manresa||ES|41.7235|1.8266|13.4|0.09
sabadell|Sabadell||ES|41.5463|2.1086|13.4|0.09
terrassa|Terrassa||ES|41.5632|2.0089|13.4|0.09
reus|Reus||ES|41.1561|1.1069|13.4|0.09
mataro|Matar\xF3|Mataro|ES|41.5381|2.4445|13.4|0.09
doshermanas|Dos Hermanas||ES|37.2833|-5.9222|13.4|0.09
getafe|Getafe||ES|40.3057|-3.7329|13.6|0.08
mostoles|M\xF3stoles|Mostoles|ES|40.3223|-3.8649|13.6|0.08
alcaladehenares|Alcal\xE1 de Henares|Alcala de Henares|ES|40.4818|-3.3635|13.6|0.08
fuenlabrada|Fuenlabrada||ES|40.2842|-3.7943|13.6|0.08
leganes|Legan\xE9s|Leganes|ES|40.3275|-3.7635|13.6|0.08
alcorcon|Alcorc\xF3n|Alcorcon|ES|40.3458|-3.8249|13.6|0.08
torrejon|Torrej\xF3n de Ardoz|Torrejon de Ardoz|ES|40.4559|-3.4699|13.6|0.08
parla|Parla||ES|40.237|-3.7735|13.6|0.08
alcobendas|Alcobendas||ES|40.5475|-3.642|13.6|0.08
pozuelo|Pozuelo de Alarc\xF3n|Pozuelo de Alarcon|ES|40.4351|-3.8137|13.6|0.08
coslada|Coslada||ES|40.4255|-3.5619|13.6|0.08
lasrozas|Las Rozas de Madrid||ES|40.4923|-3.8737|13.6|0.08
mahon|Mah\xF3n|Mahon|ES|39.8885|4.2658|13.4|0.09
ciutadella|Ciutadella||ES|40|3.837|13.4|0.09
lisboa|Lisboa|Lisbon|PT|38.7223|-9.1393|13.2|0.16
porto|Oporto|Porto|PT|41.1579|-8.6291|13.2|0.14
braga|Braga||PT|41.5454|-8.4265|13.4|0.09
coimbra|Co\xEDmbra|Coimbra|PT|40.2033|-8.4103|13.4|0.09
faro|Faro||PT|37.0194|-7.9304|13.4|0.09
funchal|Funchal||PT|32.6669|-16.9241|13.2|0.1
ponta_delgada|Ponta Delgada||PT|37.7412|-25.6756|13.2|0.1
paris|Par\xEDs|Paris|FR|48.8566|2.3522|13|0.22
lyon|Lyon||FR|45.764|4.8357|13.2|0.14
marseille|Marsella|Marseille|FR|43.2965|5.3698|13.2|0.16
toulouse|Toulouse||FR|43.6047|1.4442|13.2|0.14
bordeaux|Burdeos|Bordeaux|FR|44.8378|-0.5792|13.2|0.14
lille|Lille||FR|50.6292|3.0573|13.2|0.14
nantes|Nantes||FR|47.2184|-1.5536|13.2|0.13
strasbourg|Estrasburgo|Strasbourg|FR|48.5734|7.7521|13.2|0.12
nice|Niza|Nice|FR|43.7102|7.262|13.2|0.12
montpellier|Montpellier||FR|43.6108|3.8767|13.2|0.12
rennes|Rennes||FR|48.1173|-1.6778|13.2|0.11
grenoble|Grenoble||FR|45.1885|5.7245|13.2|0.11
berlin|Berl\xEDn|Berlin|DE|52.52|13.405|12.9|0.24
munich|M\xFAnich|Munich|DE|48.1351|11.582|13|0.16
hamburg|Hamburgo|Hamburg|DE|53.5511|9.9937|12.9|0.18
cologne|Colonia|Cologne|DE|50.9375|6.9603|13|0.15
frankfurt|Fr\xE1ncfort|Frankfurt|DE|50.1109|8.6821|13|0.15
stuttgart|Stuttgart||DE|48.7758|9.1829|13|0.14
dusseldorf|D\xFCsseldorf|Dusseldorf|DE|51.2277|6.7735|13|0.13
leipzig|Leipzig||DE|51.3397|12.3731|13|0.13
dresden|Dresde|Dresden|DE|51.0504|13.7373|13|0.13
hannover|Hannover|Hanover|DE|52.3759|9.732|13|0.13
nuremberg|N\xFAremberg|Nuremberg|DE|49.4521|11.0767|13|0.12
bremen|Bremen||DE|53.0793|8.8017|13|0.12
essen|Essen||DE|51.4556|7.0116|13|0.12
dortmund|Dortmund||DE|51.5136|7.4653|13|0.12
bonn|Bonn||DE|50.7374|7.0982|13.2|0.09
karlsruhe|Karlsruhe||DE|49.0069|8.4037|13.2|0.1
freiburg|Friburgo|Freiburg|DE|47.999|7.8421|13.2|0.09
kiel|Kiel||DE|54.3233|10.1228|13.2|0.09
roma|Roma|Rome|IT|41.9028|12.4964|13|0.18
milano|Mil\xE1n|Milan|IT|45.4642|9.19|13|0.16
napoli|N\xE1poles|Naples|IT|40.8518|14.2681|13|0.16
torino|Tur\xEDn|Turin|IT|45.0703|7.6869|13|0.14
firenze|Florencia|Florence|IT|43.7696|11.2558|13.2|0.11
bologna|Bolonia|Bologna|IT|44.4949|11.3426|13.2|0.11
venezia|Venecia|Venice|IT|45.4408|12.3155|13.2|0.11
palermo|Palermo||IT|38.1157|13.3615|13.2|0.12
genova|G\xE9nova|Genoa|IT|44.4056|8.9463|13.2|0.11
bari|Bari||IT|41.1171|16.8719|13.2|0.11
catania|Catania||IT|37.5079|15.083|13.2|0.1
verona|Verona||IT|45.4384|10.9916|13.2|0.1
london|Londres|London|GB|51.5072|-0.1276|12.6|0.26
manchester|M\xE1nchester|Manchester|GB|53.4808|-2.2426|13|0.14
birmingham|Birmingham||GB|52.4862|-1.8904|13|0.13
glasgow|Glasgow||GB|55.8642|-4.2518|13|0.13
edinburgh|Edimburgo|Edinburgh|GB|55.9533|-3.1883|13|0.12
liverpool|Liverpool||GB|53.4084|-2.9916|13|0.12
bristol|Bristol||GB|51.4545|-2.5879|13|0.11
leeds|Leeds||GB|53.8008|-1.5491|13|0.11
newcastle|Newcastle||GB|54.9783|-1.6178|13|0.11
sheffield|Sheffield||GB|53.3811|-1.4701|13|0.1
nottingham|Nottingham||GB|52.9548|-1.1581|13.2|0.1
cardiff|Cardiff||GB|51.4816|-3.1791|13.2|0.1
belfast|Belfast||GB|54.5973|-5.9301|13.2|0.1
dublin|Dubl\xEDn|Dublin|IE|53.3498|-6.2603|13|0.13
cork|Cork||IE|51.8985|-8.4756|13.2|0.1
galway|Galway||IE|53.2707|-9.0568|13.2|0.09
amsterdam|\xC1msterdam|Amsterdam|NL|52.3676|4.9041|13.2|0.14
rotterdam|R\xF3terdam|Rotterdam|NL|51.9244|4.4777|13.2|0.13
utrecht|Utrecht||NL|52.0907|5.1214|13.2|0.11
denhaag|La Haya|The Hague|NL|52.0705|4.3007|13.2|0.11
eindhoven|Eindhoven||NL|51.4416|5.4697|13.2|0.1
groningen|Groninga|Groningen|NL|53.2194|6.5665|13.2|0.09
bruxelles|Bruselas|Brussels|BE|50.8503|4.3517|13|0.14
antwerpen|Amberes|Antwerp|BE|51.2194|4.4025|13.2|0.12
gent|Gante|Ghent|BE|51.0543|3.7174|13.2|0.11
liege|Lieja|Liege|BE|50.6326|5.5797|13.2|0.11
charleroi|Charleroi||BE|50.4108|4.4446|13.2|0.1
luxembourg|Luxemburgo|Luxembourg|LU|49.6116|6.1319|13.2|0.11
wien|Viena|Vienna|AT|48.2082|16.3738|13|0.16
graz|Graz||AT|47.0707|15.4395|13.2|0.11
salzburg|Salzburgo|Salzburg|AT|47.8095|13.055|13.2|0.1
innsbruck|Innsbruck||AT|47.2692|11.4041|13.2|0.1
linz|Linz||AT|48.3069|14.2858|13.2|0.1
zurich|Z\xFArich|Zurich|CH|47.3769|8.5417|13.2|0.13
geneve|Ginebra|Geneva|CH|46.2044|6.1432|13.2|0.11
basel|Basilea|Basel|CH|47.5596|7.5886|13.2|0.11
bern|Berna|Bern|CH|46.948|7.4474|13.2|0.1
lausanne|Lausana|Lausanne|CH|46.5197|6.6323|13.2|0.1
luzern|Lucerna|Lucerne|CH|47.0502|8.3093|13.2|0.09
oslo|Oslo||NO|59.9139|10.7522|12.9|0.16
bergen|Bergen||NO|60.3913|5.3221|13.2|0.11
trondheim|Trondheim||NO|63.4305|10.3951|13|0.11
stavanger|Stavanger||NO|58.97|5.7331|13.2|0.1
tromso|Troms\xF8|Tromso|NO|69.6492|18.9553|13|0.1
stockholm|Estocolmo|Stockholm|SE|59.3293|18.0686|12.9|0.16
goteborg|Gotemburgo|Gothenburg|SE|57.7089|11.9746|13|0.13
malmo|Malm\xF6|Malmo|SE|55.605|13.0038|13.2|0.11
uppsala|Upsala|Uppsala|SE|59.8586|17.6389|13.2|0.1
copenhagen|Copenhague|Copenhagen|DK|55.6761|12.5683|13|0.13
aarhus|Aarhus||DK|56.1629|10.2039|13.2|0.1
odense|Odense||DK|55.4038|10.4024|13.2|0.09
helsinki|Helsinki||FI|60.1699|24.9384|12.9|0.14
tampere|Tampere||FI|61.4978|23.761|13|0.1
turku|Turku||FI|60.4518|22.2666|13.2|0.09
reykjavik|Reikiavik|Reykjavik|IS|64.1466|-21.9426|13|0.11
tallinn|Tallin|Tallinn|EE|59.437|24.7536|13.2|0.1
riga|Riga||LV|56.9496|24.1052|13.2|0.11
vilnius|Vilna|Vilnius|LT|54.6872|25.2797|13.2|0.11
warsaw|Varsovia|Warsaw|PL|52.2297|21.0122|12.9|0.18
krakow|Cracovia|Krakow|PL|50.0647|19.945|13.2|0.13
wroclaw|Breslavia|Wroclaw|PL|51.1079|17.0385|13.2|0.11
poznan|Poznan||PL|52.4064|16.9252|13.2|0.11
gdansk|Gdansk||PL|54.352|18.6466|13.2|0.12
lodz|Lodz||PL|51.7592|19.456|13.2|0.12
katowice|Katowice||PL|50.2649|19.0238|13.2|0.12
szczecin|Szczecin||PL|53.4285|14.5528|13.2|0.1
praha|Praga|Prague|CZ|50.0755|14.4378|13|0.14
brno|Brno||CZ|49.1951|16.6068|13.2|0.11
ostrava|Ostrava||CZ|49.8209|18.2625|13.2|0.1
plzen|Pilsen|Plzen|CZ|49.7384|13.3736|13.2|0.1
bratislava|Bratislava||SK|48.1486|17.1077|13.2|0.12
kosice|Kosice||SK|48.7164|21.2611|13.2|0.1
budapest|Budapest||HU|47.4979|19.0402|13|0.16
debrecen|Debrecen||HU|47.5316|21.6273|13.2|0.09
szeged|Szeged||HU|46.253|20.1414|13.2|0.09
ljubljana|Liubliana|Ljubljana|SI|46.0569|14.5058|13.2|0.1
maribor|Maribor||SI|46.5547|15.6459|13.2|0.09
zagreb|Zagreb||HR|45.815|15.9819|13.2|0.12
split|Split||HR|43.5081|16.4402|13.2|0.1
sarajevo|Sarajevo||BA|43.8563|18.4131|13.2|0.1
belgrade|Belgrado|Belgrade|RS|44.7866|20.4489|13.2|0.13
novisad|Novi Sad||RS|45.2671|19.8335|13.2|0.09
skopje|Skopje||MK|41.9973|21.428|13.2|0.1
tirana|Tirana||AL|41.3275|19.8187|13.2|0.1
pristina|Pristina||XK|42.6629|21.1655|13.2|0.09
podgorica|Podgorica||ME|42.4304|19.2594|13.2|0.08
sofia|Sof\xEDa|Sofia|BG|42.6977|23.3219|13|0.13
plovdiv|Plovdiv||BG|42.1354|24.7453|13.2|0.1
varna|Varna||BG|43.2141|27.9147|13.2|0.1
bucharest|Bucarest|Bucharest|RO|44.4268|26.1025|13|0.15
cluj|Cluj-Napoca||RO|46.7712|23.6236|13.2|0.1
timisoara|Timi\u0219oara|Timisoara|RO|45.7489|21.2087|13.2|0.1
iasi|Ia\u0219i|Iasi|RO|47.1585|27.6014|13.2|0.1
athens|Atenas|Athens|GR|37.9838|23.7275|13|0.15
thessaloniki|Sal\xF3nica|Thessaloniki|GR|40.6401|22.9444|13.2|0.11
patras|Patras||GR|38.2466|21.7346|13.2|0.09
istanbul|Estambul|Istanbul|TR|41.0082|28.9784|12.5|0.3
ankara|Ankara||TR|39.9334|32.8597|13|0.16
izmir|Esmirna|Izmir|TR|38.4237|27.1428|13|0.14
antalya|Antalya||TR|36.8969|30.7133|13.2|0.12
kyiv|Kiev|Kyiv|UA|50.4501|30.5234|12.9|0.18
lviv|Le\xF3polis|Lviv|UA|49.8397|24.0297|13.2|0.12
odesa|Odesa||UA|46.4825|30.7233|13.2|0.12
kharkiv|J\xE1rkov|Kharkiv|UA|49.9935|36.2304|13|0.14
chisinau|Chisin\xE1u|Chisinau|MD|47.0105|28.8638|13.2|0.1
minsk|Minsk||BY|53.9006|27.559|13|0.14
tbilisi|Tiflis|Tbilisi|GE|41.7151|44.8271|13|0.12
yerevan|Erev\xE1n|Yerevan|AM|40.1792|44.4991|13|0.12
baku|Bak\xFA|Baku|AZ|40.4093|49.8671|13|0.14
nicosia|Nicosia||CY|35.1856|33.3823|13.2|0.09
valletta|La Valeta|Valletta|MT|35.8989|14.5146|13.2|0.09
newyork|Nueva York|New York|US|40.7128|-74.006|12.4|0.28
losangeles|Los \xC1ngeles|Los Angeles|US|34.0522|-118.2437|12|0.35
chicago|Chicago||US|41.8781|-87.6298|12.2|0.25
sanfrancisco|San Francisco||US|37.7749|-122.4194|12.8|0.16
boston|Boston||US|42.3601|-71.0589|12.8|0.16
washington|Washington D. C.|Washington DC|US|38.9072|-77.0369|12.6|0.18
miami|Miami||US|25.7617|-80.1918|12.5|0.2
seattle|Seattle||US|47.6062|-122.3321|12.6|0.17
portland|Portland||US|45.5231|-122.6765|12.8|0.15
denver|Denver||US|39.7392|-104.9903|12.4|0.2
austin|Austin||US|30.2672|-97.7431|12.6|0.18
houston|Houston||US|29.7604|-95.3698|12.2|0.25
dallas|Dallas||US|32.7767|-96.797|12.2|0.25
atlanta|Atlanta||US|33.749|-84.388|12.2|0.25
philadelphia|Filadelfia|Philadelphia|US|39.9526|-75.1652|12.6|0.18
phoenix|Phoenix||US|33.4484|-112.074|12.2|0.25
sandiego|San Diego||US|32.7157|-117.1611|12.4|0.2
minneapolis|Minneapolis||US|44.9778|-93.265|12.5|0.18
detroit|Detroit||US|42.3314|-83.0458|12.4|0.2
lasvegas|Las Vegas||US|36.1699|-115.1398|12.4|0.18
honolulu|Honolulu||US|21.3069|-157.8583|12.8|0.14
sanjuan|San Juan||PR|18.4655|-66.1057|12.8|0.13
toronto|Toronto||CA|43.6532|-79.3832|12.6|0.24
montreal|Montreal||CA|45.5019|-73.5674|12.6|0.2
vancouver|Vancouver||CA|49.2827|-123.1207|12.6|0.18
calgary|Calgary||CA|51.0447|-114.0719|12.4|0.2
ottawa|Ottawa||CA|45.4215|-75.6972|12.6|0.18
quebec|Quebec|Quebec City|CA|46.8139|-71.208|12.8|0.14
edmonton|Edmonton||CA|53.5461|-113.4938|12.4|0.2
winnipeg|Winnipeg||CA|49.8951|-97.1384|12.5|0.16
mexicocity|Ciudad de M\xE9xico|Mexico City|MX|19.4326|-99.1332|12.4|0.26
guadalajara|Guadalajara||MX|20.6597|-103.3496|12.5|0.18
monterrey|Monterrey||MX|25.6866|-100.3161|12.4|0.2
puebla|Puebla||MX|19.0414|-98.2063|12.6|0.16
tijuana|Tijuana||MX|32.5149|-117.0382|12.5|0.18
cancun|Canc\xFAn|Cancun|MX|21.1619|-86.8515|12.8|0.14
sanjose_cr|San Jos\xE9|San Jose|CR|9.9281|-84.0907|12.8|0.13
panama|Ciudad de Panam\xE1|Panama City|PA|8.9824|-79.5199|12.6|0.15
santodomingo|Santo Domingo||DO|18.4861|-69.9312|12.6|0.16
havana|La Habana|Havana|CU|23.1136|-82.3666|12.6|0.15
saopaulo|S\xE3o Paulo|Sao Paulo|BR|-23.5505|-46.6333|12|0.3
rio|R\xEDo de Janeiro|Rio de Janeiro|BR|-22.9068|-43.1729|12|0.28
brasilia|Brasilia||BR|-15.7939|-47.8828|12.2|0.22
belohorizonte|Belo Horizonte||BR|-19.9167|-43.9345|12.2|0.22
portoalegre|Porto Alegre||BR|-30.0346|-51.2177|12.2|0.22
salvador|Salvador||BR|-12.9777|-38.5016|12.2|0.22
recife|Recife||BR|-8.0476|-34.877|12.2|0.2
fortaleza|Fortaleza||BR|-3.7319|-38.5267|12.2|0.22
curitiba|Curitiba||BR|-25.4284|-49.2733|12.2|0.2
buenosaires|Buenos Aires||AR|-34.6037|-58.3816|12.4|0.24
cordoba_ar|C\xF3rdoba|Cordoba|AR|-31.4201|-64.1888|12.6|0.16
rosario|Rosario||AR|-32.9468|-60.6393|12.6|0.14
mendoza|Mendoza||AR|-32.8895|-68.8458|12.6|0.13
santiago|Santiago de Chile|Santiago|CL|-33.4489|-70.6693|12.2|0.26
valparaiso|Valpara\xEDso|Valparaiso|CL|-33.0472|-71.6127|12.6|0.14
concepcion|Concepci\xF3n|Concepcion|CL|-36.8201|-73.0444|12.5|0.15
lima|Lima||PE|-12.0464|-77.0428|12.2|0.24
arequipa|Arequipa||PE|-16.409|-71.5375|12.6|0.14
bogota|Bogot\xE1|Bogota|CO|4.711|-74.0721|12.2|0.22
medellin|Medell\xEDn|Medellin|CO|6.2442|-75.5812|12.4|0.16
cali|Cali||CO|3.4516|-76.532|12.4|0.16
quito|Quito||EC|-0.1807|-78.4678|12.4|0.16
guayaquil|Guayaquil||EC|-2.17|-79.9224|12.4|0.16
caracas|Caracas||VE|10.4806|-66.9036|12.4|0.16
maracaibo|Maracaibo||VE|10.6427|-71.6125|12.4|0.14
montevideo|Montevideo||UY|-34.9011|-56.1645|12.4|0.18
asuncion|Asunci\xF3n|Asuncion|PY|-25.2637|-57.5759|12.4|0.16
lapaz|La Paz||BO|-16.4897|-68.1193|12.4|0.16
santacruz|Santa Cruz||BO|-17.7833|-63.1821|12.4|0.16
tokyo|Tokio|Tokyo|JP|35.6895|139.6917|12|0.3
osaka|Osaka||JP|34.6937|135.5023|12.2|0.24
kyoto|Kioto|Kyoto|JP|35.0116|135.7681|12.4|0.16
nagoya|Nagoya||JP|35.1815|136.9066|12.2|0.2
fukuoka|Fukuoka||JP|33.5904|130.4017|12.4|0.16
sapporo|Sapporo||JP|43.0618|141.3545|12.2|0.2
seoul|Se\xFAl|Seoul|KR|37.5665|126.978|12|0.28
busan|Busan||KR|35.1796|129.0756|12.2|0.2
incheon|Incheon||KR|37.4563|126.7052|12.2|0.2
beijing|Pek\xEDn|Beijing|CN|39.9042|116.4074|11.8|0.35
shanghai|Shangh\xE1i|Shanghai|CN|31.2304|121.4737|11.8|0.35
guangzhou|Cant\xF3n|Guangzhou|CN|23.1291|113.2644|11.8|0.3
shenzhen|Shenzhen||CN|22.5431|114.0579|11.8|0.3
hongkong|Hong Kong||HK|22.3193|114.1694|12|0.2
taipei|Taip\xE9i|Taipei|TW|25.033|121.5654|12.2|0.18
kaohsiung|Kaohsiung||TW|22.6273|120.3014|12.2|0.16
singapore|Singapur|Singapore|SG|1.3521|103.8198|12.2|0.2
kualalumpur|Kuala Lumpur||MY|3.139|101.6869|12|0.24
penang|Penang||MY|5.4141|100.3288|12.2|0.16
bangkok|Bangkok||TH|13.7563|100.5018|12|0.26
chiangmai|Chiang Mai||TH|18.7883|98.9853|12.4|0.14
jakarta|Yakarta|Jakarta|ID|-6.2088|106.8456|11.8|0.3
surabaya|Surabaya||ID|-7.2575|112.7521|12.2|0.18
manila|Manila||PH|14.5995|120.9842|12|0.24
cebu|Ceb\xFA|Cebu|PH|10.3157|123.8854|12.2|0.16
hanoi|Han\xF3i|Hanoi|VN|21.0278|105.8342|12.2|0.2
hochiminh|Ciudad Ho Chi Minh|Ho Chi Minh City|VN|10.8231|106.6297|12.2|0.2
danang|Da Nang||VN|16.0544|108.2022|12.2|0.16
mumbai|Bombay|Mumbai|IN|19.076|72.8777|11.8|0.28
delhi|Nueva Delhi|New Delhi|IN|28.6139|77.209|11.8|0.32
bengaluru|Bangalore|Bengaluru|IN|12.9716|77.5946|11.8|0.28
hyderabad|Hyderabad||IN|17.385|78.4867|11.8|0.28
chennai|Chennai||IN|13.0827|80.2707|11.8|0.26
kolkata|Calcuta|Kolkata|IN|22.5726|88.3639|11.8|0.26
pune|Pune||IN|18.5204|73.8567|12|0.22
ahmedabad|Ahmedabad||IN|23.0225|72.5714|12|0.22
jaipur|Jaipur||IN|26.9124|75.7873|12|0.2
dubai|Dub\xE1i|Dubai|AE|25.2048|55.2708|12|0.24
abudhabi|Abu Dabi|Abu Dhabi|AE|24.4539|54.3773|12.2|0.18
doha|Doha||QA|25.2854|51.531|12.2|0.18
riyadh|Riad|Riyadh|SA|24.7136|46.6753|11.8|0.3
jeddah|Yeda|Jeddah|SA|21.4858|39.1925|12|0.24
telaviv|Tel Aviv||IL|32.0853|34.7818|12.6|0.14
jerusalem|Jerusal\xE9n|Jerusalem|IL|31.7683|35.2137|12.6|0.12
cairo|El Cairo|Cairo|EG|30.0444|31.2357|11.8|0.3
alexandria|Alejandr\xEDa|Alexandria|EG|31.2001|29.9187|12.2|0.2
casablanca|Casablanca||MA|33.5731|-7.5898|12.2|0.2
rabat|Rabat||MA|34.0209|-6.8416|12.6|0.14
marrakech|Marrakech||MA|31.6295|-7.9811|12.6|0.14
tunis|T\xFAnez|Tunis|TN|36.8065|10.1815|12.4|0.16
algiers|Argel|Algiers|DZ|36.7538|3.0588|12.4|0.18
lagos|Lagos||NG|6.5244|3.3792|11.8|0.28
abuja|Abuja||NG|9.0765|7.3986|12.2|0.18
nairobi|Nairobi||KE|-1.2921|36.8219|12.2|0.2
mombasa|Mombasa||KE|-4.0435|39.6682|12.4|0.14
accra|Acra|Accra|GH|5.6037|-0.187|12.2|0.18
addis|Ad\xEDs Abeba|Addis Ababa|ET|9.03|38.74|12.2|0.2
dar|Dar es Salaam||TZ|-6.7924|39.2083|12.2|0.18
kampala|Kampala||UG|0.3476|32.5825|12.4|0.16
johannesburg|Johannesburgo|Johannesburg|ZA|-26.2041|28.0473|12.2|0.24
capetown|Ciudad del Cabo|Cape Town|ZA|-33.9249|18.4241|12.2|0.22
durban|Durban||ZA|-29.8587|31.0218|12.2|0.18
pretoria|Pretoria||ZA|-25.7479|28.2293|12.4|0.18
sydney|S\xEDdney|Sydney|AU|-33.8688|151.2093|12|0.26
melbourne|Melbourne||AU|-37.8136|144.9631|12|0.26
brisbane|Brisbane||AU|-27.4698|153.0251|12.2|0.22
perth|Perth||AU|-31.9505|115.8605|12.2|0.22
adelaide|Adelaida|Adelaide|AU|-34.9285|138.6007|12.4|0.18
auckland|Auckland||NZ|-36.8485|174.7633|12.2|0.2
wellington|Wellington||NZ|-41.2866|174.7756|12.6|0.13
christchurch|Christchurch||NZ|-43.5321|172.6362|12.6|0.14
barranquilla|Barranquilla||CO|10.9639|-74.7964|12.8|0.13
cartagena|Cartagena de Indias|Cartagena|CO|10.391|-75.4794|12.8|0.12
cusco|Cusco||PE|-13.5319|-71.9675|13|0.11
trujillo|Trujillo||PE|-8.1116|-79.0287|12.8|0.12
cuenca|Cuenca||EC|-2.9001|-79.0059|12.9|0.12
cochabamba|Cochabamba||BO|-17.3895|-66.1568|12.8|0.13
goiania|Goi\xE2nia|Goiania|BR|-16.6869|-49.2648|12.8|0.14
manaus|Manaos|Manaus|BR|-3.119|-60.0217|12.8|0.15
campinas|Campinas||BR|-22.9099|-47.0626|12.8|0.13
natal|Natal||BR|-5.7945|-35.211|12.8|0.12
laplata|La Plata||AR|-34.9215|-57.9545|12.9|0.12
mardelplata|Mar del Plata||AR|-38.0055|-57.5426|12.8|0.12
salta|Salta||AR|-24.7821|-65.4232|12.9|0.12
temuco|Temuco||CL|-38.7359|-72.5904|12.9|0.11
guatemalacity|Ciudad de Guatemala|Guatemala City|GT|14.6349|-90.5069|12.8|0.14
quetzaltenango|Quetzaltenango||GT|14.8347|-91.5181|13|0.1
sansalvador|San Salvador||SV|13.6929|-89.2182|12.8|0.14
santaana_sv|Santa Ana||SV|13.9942|-89.5597|13|0.09
tegucigalpa|Tegucigalpa||HN|14.0723|-87.1921|12.8|0.13
sanpedrosula|San Pedro Sula||HN|15.5042|-88.025|12.8|0.12
managua|Managua||NI|12.1149|-86.2362|12.8|0.14
leon_ni|Le\xF3n|Leon|NI|12.4344|-86.878|13|0.09
belizecity|Ciudad de Belice|Belize City|BZ|17.5046|-88.1962|13|0.09
liberia_cr|Liberia||CR|10.6342|-85.4406|13|0.09
kingston|Kingston||JM|17.997|-76.7936|12.8|0.12
portofspain|Puerto Espa\xF1a|Port of Spain|TT|10.6549|-61.5019|12.8|0.1
portauprince|Puerto Pr\xEDncipe|Port-au-Prince|HT|18.5944|-72.3074|12.8|0.12
georgetown|Georgetown||GY|6.8013|-58.1551|13|0.09
paramaribo|Paramaribo||SR|5.852|-55.2038|13|0.09
cayenne|Cayena|Cayenne|GF|4.9224|-52.3269|13|0.09
bucaramanga|Bucaramanga||CO|7.1193|-73.1227|12.9|0.11
pereira|Pereira||CO|4.8087|-75.6906|12.9|0.11
manizales|Manizales||CO|5.0703|-75.5138|12.9|0.1
cucuta|C\xFAcuta|Cucuta|CO|7.8891|-72.4967|12.9|0.11
ibague|Ibagu\xE9|Ibague|CO|4.4389|-75.2322|12.9|0.1
santamarta|Santa Marta||CO|11.2404|-74.199|12.9|0.11
chiclayo|Chiclayo||PE|-6.7714|-79.8409|12.9|0.11
piura|Piura||PE|-5.1945|-80.6328|12.9|0.1
loja|Loja||EC|-4.0079|-79.2113|13|0.09
ambato|Ambato||EC|-1.2543|-78.6228|13|0.09
sucre|Sucre||BO|-19.0196|-65.2619|12.9|0.1
oruro|Oruro||BO|-17.9642|-67.107|12.9|0.1
tarija|Tarija||BO|-21.5355|-64.7296|12.9|0.09
elalto|El Alto||BO|-16.5033|-68.1667|13|0.02
ciudaddeleste|Ciudad del Este||PY|-25.5097|-54.6111|12.9|0.09
encarnacion|Encarnaci\xF3n|Encarnacion|PY|-27.3306|-55.8667|13|0.08
salto_uy|Salto||UY|-31.3883|-57.9606|13|0.08
puntadeleste|Punta del Este||UY|-34.9481|-54.937|12.9|0.09
valencia_ve|Valencia||VE|10.162|-68.0077|12.9|0.11
barquisimeto|Barquisimeto||VE|10.0678|-69.3467|12.9|0.11
maracay|Maracay||VE|10.2469|-67.5958|12.9|0.1
tucuman|San Miguel de Tucum\xE1n|Tucuman|AR|-26.8083|-65.2176|12.9|0.1
neuquen|Neuqu\xE9n|Neuquen|AR|-38.9516|-68.0591|12.9|0.1
bahiablanca|Bah\xEDa Blanca|Bahia Blanca|AR|-38.7183|-62.2663|12.9|0.1
posadas|Posadas||AR|-27.3671|-55.8961|12.9|0.09
corrientes|Corrientes||AR|-27.4692|-58.8306|12.9|0.09
antofagasta|Antofagasta||CL|-23.6509|-70.3975|12.9|0.1
iquique|Iquique||CL|-20.2133|-70.1503|12.9|0.09
laserena|La Serena||CL|-29.9027|-71.2519|12.9|0.1
puertomontt|Puerto Montt||CL|-41.4693|-72.9424|12.9|0.09
rancagua|Rancagua||CL|-34.1708|-70.7444|12.9|0.09
belem|Bel\xE9m|Belem|BR|-1.4558|-48.5039|12.8|0.13
saoluis|S\xE3o Lu\xEDs|Sao Luis|BR|-2.5307|-44.3068|12.9|0.12
maceio|Macei\xF3|Maceio|BR|-9.6659|-35.7352|12.9|0.1
joaopessoa|Jo\xE3o Pessoa|Joao Pessoa|BR|-7.1195|-34.845|12.9|0.1
teresina|Teresina||BR|-5.0892|-42.8016|12.9|0.1
cuiaba|Cuiab\xE1|Cuiaba|BR|-15.6014|-56.0979|12.9|0.11
campogrande|Campo Grande||BR|-20.4697|-54.6201|12.9|0.11
uberlandia|Uberl\xE2ndia|Uberlandia|BR|-18.9186|-48.2772|12.9|0.1
ribeiraopreto|Ribeir\xE3o Preto|Ribeirao Preto|BR|-21.1704|-47.8103|12.9|0.1
sorocaba|Sorocaba||BR|-23.5015|-47.4526|12.9|0.1
niteroi|Niter\xF3i|Niteroi|BR|-22.8832|-43.1037|13|0.045
florianopolis|Florian\xF3polis|Florianopolis|BR|-27.5954|-48.548|12.8|0.11
vitoria|Vit\xF3ria|Vitoria|BR|-20.3155|-40.3128|12.9|0.1
aracaju|Aracaju||BR|-10.9472|-37.0731|12.9|0.09
palmas|Palmas||BR|-10.2491|-48.3243|12.9|0.09
merida_mx|M\xE9rida|Merida|MX|20.9674|-89.5926|12.8|0.12
queretaro|Quer\xE9taro|Queretaro|MX|20.5888|-100.3899|12.8|0.11
toluca|Toluca||MX|19.2826|-99.6557|12.8|0.11
leon_mx|Le\xF3n|Leon|MX|21.125|-101.686|12.8|0.11
oaxaca|Oaxaca||MX|17.0732|-96.7266|12.9|0.1
veracruz|Veracruz||MX|19.1738|-96.1342|12.9|0.1
acapulco|Acapulco||MX|16.8531|-99.8237|12.8|0.11
chihuahua|Chihuahua||MX|28.6353|-106.0889|12.8|0.11
hermosillo|Hermosillo||MX|29.0729|-110.9559|12.8|0.11
sanluispotosi|San Luis Potos\xED|San Luis Potosi|MX|22.1565|-100.9855|12.8|0.1
torreon|Torre\xF3n|Torreon|MX|25.5428|-103.4068|12.8|0.1
flores_gt|Flores (Pet\xE9n)|Flores|GT|16.9333|-89.8833|13|0.1
sanpedro_bz|San Pedro (Cayo Ambergris)|San Pedro|BZ|17.9214|-87.9611|13.2|0.08
belmopan|Belmop\xE1n|Belmopan|BZ|17.25|-88.7667|13|0.11
roatan|Roat\xE1n|Roatan|HN|16.3167|-86.5333|13.2|0.08
laceiba|La Ceiba||HN|15.7597|-86.7822|13|0.1
comayagua|Comayagua||HN|14.45|-87.6333|13|0.1
limon_cr|Lim\xF3n|Limon|CR|9.99|-83.035|13|0.1
tambor_cr|Tambor||CR|9.735|-85.015|13.2|0.07
david_pa|David||PA|8.4333|-82.4333|13|0.09
bocas_pa|Bocas del Toro||PA|9.34|-82.242|13.2|0.08
colon_pa|Col\xF3n|Colon|PA|9.3592|-79.9014|13|0.09
riohato|R\xEDo Hato|Rio Hato|PA|8.3833|-80.1667|13.2|0.07
bluefields|Bluefields||NI|12.0131|-83.7644|13|0.09
cornisland|Corn Island||NI|12.1628|-83.0633|13.2|0.06
varadero|Varadero||CU|23.1567|-81.2444|12.8|0.13
holguin|Holgu\xEDn|Holguin|CU|20.8872|-76.2631|13|0.1
santiagodecuba|Santiago de Cuba||CU|20.0247|-75.8219|13|0.09
santaclara|Santa Clara||CU|22.4069|-79.9647|13|0.1
puntacana|Punta Cana||DO|18.5601|-68.3725|13|0.1
puertoplata|Puerto Plata||DO|19.7934|-70.6884|13|0.1
santiagodr|Santiago de los Caballeros|Santiago|DO|19.4517|-70.697|13|0.1
laromana|La Romana||DO|18.4269|-68.9728|13|0.08
elcatey|El Catey (Saman\xE1)|El Catey|DO|19.267|-69.742|13|0.09
aguadilla|Aguadilla||PR|18.4275|-67.1541|13|0.1
ponce|Ponce||PR|18.0111|-66.6141|13|0.09
montegobay|Montego Bay||JM|18.4762|-77.8939|13|0.1
tobago|Scarborough (Tobago)|Scarborough|TT|11.1833|-60.7333|13|0.1
bridgetown|Bridgetown||BB|13.1|-59.6167|13|0.1
nassau|Nassau||BS|25.06|-77.345|12.8|0.12
freeport|Freeport||BS|26.5333|-78.7|12.9|0.1
oranjestad|Oranjestad||AW|12.5167|-70.0333|13|0.08
willemstad|Willemstad||CW|12.1084|-68.9335|13|0.1
philipsburg|Philipsburg||SX|18.026|-63.0458|13|0.08
stjohns|Saint John\u2019s|St Johns|AG|17.1175|-61.8456|13|0.08
castries|Castries||LC|14.0101|-60.9875|13|0.08
stgeorges|Saint George\u2019s|St Georges|GD|12.0561|-61.7488|13|0.08
fortdefrance|Fort-de-France||MQ|14.6161|-61.0588|13|0.09
pointeapitre|Pointe-\xE0-Pitre|Pointe-a-Pitre|GP|16.2412|-61.5332|13|0.09
basseterre|Basseterre||KN|17.2955|-62.7242|13|0.07
kingstown|Kingstown||VC|13.16|-61.2248|13|0.08
georgetown_ky|George Town (Caim\xE1n)|George Town|KY|19.2866|-81.3744|13|0.09
providenciales|Providenciales||TC|21.78|-72.27|13|0.09
caphaitien|Cap-Ha\xEFtien|Cap-Haitien|HT|19.7578|-72.2013|13|0.09
dakar|Dakar||SN|14.7167|-17.4677|12.6|0.12
abidjan|Abiy\xE1n|Abidjan|CI|5.3599|-4.0083|12.6|0.14
bamako|Bamako||ML|12.6392|-8.0029|12.6|0.12
ouagadougou|Uagadug\xFA|Ouagadougou|BF|12.3714|-1.5197|12.6|0.12
conakry|Conakri|Conakry|GN|9.6412|-13.5784|12.6|0.11
freetown|Freetown||SL|8.4657|-13.2317|12.6|0.11
monrovia|Monrovia||LR|6.3156|-10.8074|12.6|0.11
cotonou|Coton\xFA|Cotonou|BJ|6.3703|2.3912|12.6|0.11
lome|Lom\xE9|Lome|TG|6.1725|1.2314|12.6|0.11
douala|Duala|Douala|CM|4.0511|9.7679|12.6|0.12
yaounde|Yaund\xE9|Yaounde|CM|3.848|11.5021|12.6|0.11
luanda|Luanda||AO|-8.839|13.2894|12.6|0.12
maputo|Maputo||MZ|-25.9692|32.5732|12.6|0.12
lusaka|Lusaka||ZM|-15.3875|28.3228|12.6|0.12
harare|Harare||ZW|-17.8252|31.0335|12.6|0.12
kigali|Kigali||RW|-1.9441|30.0619|12.6|0.11
ibadan|Ibad\xE1n|Ibadan|NG|7.3775|3.947|12.6|0.13
kano|Kano||NG|12.0022|8.592|12.6|0.12
portharcourt|Port Harcourt||NG|4.8156|7.0498|12.6|0.11
asmara|Asmara||ER|15.3229|38.9251|12.8|0.1
tashkent|Taskent|Tashkent|UZ|41.2995|69.2401|12.6|0.13
almaty|Almaty||KZ|43.222|76.8512|12.6|0.13
bishkek|Biskek|Bishkek|KG|42.8746|74.5698|12.6|0.11
dushanbe|Dusamb\xE9|Dushanbe|TJ|38.5598|68.787|12.6|0.11
dhaka|Daca|Dhaka|BD|23.8103|90.4125|12.6|0.14
colombo|Colombo||LK|6.9271|79.8612|12.6|0.12
kathmandu|Katmand\xFA|Kathmandu|NP|27.7172|85.324|12.6|0.11
karachi|Karachi||PK|24.8607|67.0011|12.6|0.15
lahore|Lahore||PK|31.5204|74.3587|12.6|0.13
islamabad|Islamabad||PK|33.6844|73.0479|12.6|0.12
yangon|Rang\xFAn|Yangon|MM|16.8409|96.1735|12.6|0.12
phnompenh|Nom Pen|Phnom Penh|KH|11.5564|104.9282|12.6|0.12
vientiane|Vienti\xE1n|Vientiane|LA|17.9757|102.6331|12.6|0.09
ulaanbaatar|Ul\xE1n Bator|Ulaanbaatar|MN|47.8864|106.9057|12.6|0.12
suva|Suva||FJ|-18.1416|178.4419|12.6|0.09
portmoresby|Port Moresby||PG|-9.4438|147.1803|12.6|0.1
noumea|Numea|Noumea|NC|-22.2758|166.458|12.6|0.09
papeete|Papeete||PF|-17.5516|-149.5585|12.6|0.08
apia|Apia||WS|-13.8507|-171.7514|12.8|0.08
portvila|Port Vila||VU|-17.7333|168.3273|12.8|0.08
hamiltonnz|Hamilton||NZ|-37.787|175.2793|12.8|0.09
astana|Astan\xE1|Astana|KZ|51.1694|71.4491|12.6|0.12
daressalaam|Dar es Salaam||TZ|-6.7924|39.2083|12.6|0.12
addisababa|Ad\xEDs Abeba|Addis Ababa|ET|8.9806|38.7578|12.6|0.12
khartoum|Jartum|Khartoum|SD|15.5007|32.5599|12.6|0.12
tripoli|Tr\xEDpoli|Tripoli|LY|32.8966|13.1938|12.6|0.12
antananarivo|Antananarivo||MG|-18.8792|47.5079|12.6|0.12
windhoek|Windhoek||NA|-22.5609|17.0658|12.8|0.1
gaborone|Gaborone||BW|-24.6282|25.9231|12.8|0.1
lilongwe|Lilongwe||MW|-13.9626|33.7741|12.8|0.1
mbabane|Mbabane||SZ|-26.3054|31.1367|12.8|0.09
maseru|Maseru||LS|-29.31|27.48|12.8|0.09
djibouti|Yibuti|Djibouti City|DJ|11.5721|43.1456|12.8|0.09
mogadishu|Mogadiscio|Mogadishu|SO|2.0469|45.3182|12.8|0.1
juba|Yuba|Juba|SS|4.8594|31.5713|12.8|0.09
ndjamena|Yamena|N'Djamena|TD|12.1348|15.0557|12.8|0.1
niamey|Niamey||NE|13.5126|2.1125|12.8|0.1
libreville|Libreville||GA|0.4162|9.4673|12.8|0.09
brazzaville|Brazzaville||CG|-4.2634|15.2429|12.8|0.1
kinshasa|Kinsasa|Kinshasa|CD|-4.4419|15.2663|12.6|0.12
bangui|Bangui||CF|4.3947|18.5582|12.8|0.09
malabo|Malabo||GQ|3.75|8.7833|12.8|0.09
saotome|Santo Tom\xE9|Sao Tome|ST|0.3302|6.7333|12.8|0.08
praia|Praia||CV|14.933|-23.5133|12.8|0.08
banjul|Banjul||GM|13.4549|-16.579|12.8|0.08
bissau|Bis\xE1u|Bissau|GW|11.8636|-15.5977|12.8|0.08
nouakchott|Nuakchot|Nouakchott|MR|18.0858|-15.9785|12.8|0.1
kabul|Kabul||AF|34.5553|69.2075|12.6|0.12
tehran|Teher\xE1n|Tehran|IR|35.6892|51.389|12.4|0.16
baghdad|Bagdad|Baghdad|IQ|33.3152|44.3661|12.6|0.12
muscat|Mascate|Muscat|OM|23.588|58.3829|12.8|0.1
kuwaitcity|Ciudad de Kuwait|Kuwait City|KW|29.3759|47.9774|12.8|0.1
manama|Manama||BH|26.2285|50.586|12.8|0.09
amman|Am\xE1n|Amman|JO|31.9454|35.9284|12.8|0.1
beirut|Beirut||LB|33.8938|35.5016|12.8|0.09
thimphu|Timbu|Thimphu|BT|27.4728|89.6393|12.8|0.09
male|Mal\xE9|Male|MV|4.1755|73.5093|13.2|0.06
bandarseribegawan|Bandar Seri Begawan||BN|4.9031|114.9398|12.8|0.09
dili|Dili||TL|-8.5586|125.5736|12.8|0.09
nuuk|Nuuk||GL|64.1814|-51.6941|12.8|0.08
anchorage|Anchorage||US|61.2181|-149.9003|12.6|0.12
juneau|Juneau||US|58.3019|-134.4197|12.8|0.09
fairbanks|Fairbanks||US|64.8378|-147.7164|12.8|0.09
southampton|Southampton||GB|50.904|-1.4043|13.2|0.09
portsmouth|Portsmouth||GB|50.7989|-1.0912|13.2|0.09
brighton|Brighton||GB|50.8225|-0.1372|13.2|0.09
oxford|Oxford||GB|51.752|-1.2577|13.2|0.09
cambridge|Cambridge||GB|52.2053|0.1218|13.2|0.09
york|York||GB|53.959|-1.0815|13.2|0.09
exeter|Exeter||GB|50.7236|-3.5275|13.2|0.09
plymouth|Plymouth||GB|50.3755|-4.1427|13.2|0.09
aberdeen|Aberdeen||GB|57.1497|-2.0943|13.2|0.09
inverness|Inverness||GB|57.4778|-4.2247|13.2|0.09
dundee|Dundee||GB|56.462|-2.9707|13.2|0.09
stirling|Stirling||GB|56.1166|-3.9369|13.2|0.09
limerick|Limerick||IE|52.6638|-8.6267|13.2|0.09
waterford|Waterford||IE|52.2593|-7.1101|13.2|0.09
kristiansand|Kristiansand||NO|58.1467|7.9956|13.2|0.09
aalborg|Aalborg||DK|57.0488|9.9217|13.2|0.09
linkoping|Link\xF6ping|Linkoping|SE|58.4109|15.6216|13.2|0.09
umea|Ume\xE5|Umea|SE|63.8258|20.263|13.2|0.09
lulea|Lule\xE5|Lulea|SE|65.5848|22.1567|13.2|0.09
kiruna|Kiruna||SE|67.8558|20.2253|13.2|0.09
oulu|Oulu||FI|65.0121|25.4651|13.2|0.09
rovaniemi|Rovaniemi||FI|66.5039|25.7294|13.2|0.09
jyvaskyla|Jyv\xE4skyl\xE4|Jyvaskyla|FI|62.2426|25.7473|13.2|0.09
kuopio|Kuopio||FI|62.8924|27.677|13.2|0.09
lahti|Lahti||FI|60.9827|25.6612|13.2|0.09
vaasa|Vaasa||FI|63.0951|21.6165|13.2|0.09
joensuu|Joensuu||FI|62.601|29.7636|13.2|0.09
lappeenranta|Lappeenranta||FI|61.0587|28.1887|13.2|0.09
porvoo|Porvoo||FI|60.3922|25.6651|13.2|0.09
kokkola|Kokkola||FI|63.8379|23.1309|13.2|0.09
santiagodecompostela2|Santiago de Compostela||ES|42.8805|-8.5457|13.2|0.1
pontevedra2|Pontevedra||ES|42.4336|-8.6446|13.2|0.09
lugo2|Lugo||ES|43.0121|-7.5559|13.2|0.09
ourense2|Ourense||ES|42.3358|-7.8639|13.2|0.09
gijon2|Gij\xF3n||ES|43.5322|-5.6611|13|0.11
aviles|Avil\xE9s||ES|43.557|-5.9245|13.2|0.08
torrelavega|Torrelavega||ES|43.3502|-4.0516|13.4|0.07
irun|Ir\xFAn||ES|43.339|-1.7896|13.4|0.07
getxo|Getxo||ES|43.35|-3.01|13.4|0.07
barakaldo|Barakaldo||ES|43.297|-2.992|13.4|0.07
pamplona2|Pamplona||ES|42.8125|-1.6458|13.2|0.09
estella|Estella||ES|42.6708|-2.0305|13.6|0.06
tudela|Tudela||ES|42.0655|-1.6059|13.4|0.07
huesca2|Huesca||ES|42.1401|-0.4087|13.4|0.07
teruel2|Teruel||ES|40.3456|-1.1065|13.4|0.07
calatayud|Calatayud||ES|41.353|-1.6436|13.6|0.06
soria2|Soria||ES|41.7636|-2.4649|13.4|0.07
segovia2|Segovia||ES|40.9429|-4.1088|13.4|0.07
avila2|\xC1vila||ES|40.6565|-4.7009|13.4|0.07
palencia2|Palencia||ES|42.0096|-4.5283|13.4|0.07
zamora2|Zamora||ES|41.5034|-5.7468|13.4|0.07
ponferrada|Ponferrada||ES|42.5466|-6.5909|13.4|0.07
cuenca2|Cuenca||ES|40.0704|-2.1374|13.4|0.07
guadalajara2|Guadalajara||ES|40.6333|-3.1667|13.2|0.08
talavera|Talavera de la Reina||ES|39.9635|-4.8308|13.4|0.07
puertollano|Puertollano||ES|38.687|-4.1078|13.4|0.07
tomelloso|Tomelloso||ES|39.16|-3.019|13.6|0.06
merida2|M\xE9rida||ES|38.9161|-6.3438|13.4|0.07
plasencia|Plasencia||ES|40.0312|-6.0884|13.4|0.07
donbenito|Don Benito||ES|38.9556|-5.8614|13.6|0.06
jaen2|Ja\xE9n||ES|37.7796|-3.7849|13.2|0.08
linares|Linares||ES|38.0939|-3.6364|13.4|0.07
ubeda|\xDAbeda||ES|38.0114|-3.3705|13.6|0.06
huelva2|Huelva||ES|37.2614|-6.9447|13.2|0.08
cadiz2|C\xE1diz||ES|36.5298|-6.2927|13.2|0.07
jerez2|Jerez de la Frontera||ES|36.685|-6.1261|13.2|0.08
fuengirola|Fuengirola||ES|36.539|-4.6247|13.4|0.06
estepona|Estepona||ES|36.4276|-5.1459|13.4|0.07
motril|Motril||ES|36.7467|-3.5163|13.4|0.07
elche2|Elche||ES|38.2655|-0.6984|13.2|0.08
orihuela|Orihuela||ES|38.0853|-0.9445|13.4|0.07
sagunto|Sagunto||ES|39.6797|-0.2786|13.4|0.07
torrent|Torrent||ES|39.437|-0.4648|13.4|0.07
paterna|Paterna||ES|39.502|-0.442|13.4|0.07
lleida2|Lleida||ES|41.6176|0.62|13.2|0.08
girona2|Girona||ES|41.9794|2.8214|13.2|0.08
figueres|Figueres||ES|42.2676|2.9613|13.4|0.07
vic|Vic||ES|41.9304|2.2546|13.4|0.07
igualada|Igualada||ES|41.5788|1.6172|13.6|0.06
tortosa|Tortosa||ES|40.8125|0.5216|13.4|0.07
hospitalet|L'Hospitalet de Llobregat||ES|41.3596|2.0997|13.2|0.08
badalona|Badalona||ES|41.4469|2.245|13.2|0.08
granollers|Granollers||ES|41.6079|2.2875|13.4|0.07
santcugat|Sant Cugat del Vall\xE8s||ES|41.4722|2.0864|13.4|0.07
cornella|Cornell\xE0 de Llobregat||ES|41.355|2.07|13.4|0.06
palma2|Palma||ES|39.5696|2.6502|13|0.1
mao|Ma\xF3||ES|39.8896|4.2658|13.4|0.07
eivissa|Eivissa|Ibiza|ES|38.9067|1.4206|13.4|0.07
laspalmas2|Las Palmas de Gran Canaria||ES|28.1235|-15.4363|13|0.1
santacruztenerife2|Santa Cruz de Tenerife||ES|28.4698|-16.2549|13|0.1
lalaguna|La Laguna||ES|28.4874|-16.3159|13.4|0.07
arrecife|Arrecife||ES|28.963|-13.5477|13.4|0.07
puertodelrosario|Puerto del Rosario||ES|28.5004|-13.8628|13.4|0.07
melilla2|Melilla||ES|35.2923|-2.9381|13.4|0.07
ceuta2|Ceuta||ES|35.8894|-5.3198|13.4|0.07
alcala|Alcal\xE1 de Henares||ES|40.4818|-3.3635|13.2|0.08
rivas|Rivas-Vaciamadrid||ES|40.3535|-3.531|13.4|0.07
aranjuez|Aranjuez||ES|40.0314|-3.6037|13.4|0.07
aveiro|Aveiro||PT|40.6405|-8.6538|13.4|0.07
setubal|Set\xFAbal||PT|38.5244|-8.8882|13.4|0.07
evora|\xC9vora||PT|38.5714|-7.9135|13.4|0.07
pontadelgada|Ponta Delgada||PT|37.7412|-25.6756|13.4|0.07
swansea|Swansea||GB|51.6214|-3.9436|13.2|0.08
norwich|Norwich||GB|52.6309|1.2974|13.2|0.08
leicester|Leicester||GB|52.6348|-1.1291|13|0.09
coventry|Coventry||GB|52.4068|-1.5197|13.2|0.08
derby|Derby||GB|52.9225|-1.4746|13.2|0.08
hull|Hull||GB|53.7676|-0.3274|13.2|0.08
middlesbrough|Middlesbrough||GB|54.5742|-1.235|13.4|0.07
sunderland|Sunderland||GB|54.9061|-1.3838|13.2|0.08
preston|Preston||GB|53.7632|-2.7031|13.2|0.08
blackpool|Blackpool||GB|53.8175|-3.0357|13.4|0.07
reading|Reading||GB|51.4543|-0.9781|13.2|0.08
miltonkeynes|Milton Keynes||GB|52.0406|-0.7594|13.2|0.08
northampton|Northampton||GB|52.2405|-0.9027|13.2|0.08
luton|Luton||GB|51.8787|-0.42|13.4|0.07
southend|Southend-on-Sea||GB|51.5459|0.7077|13.4|0.07
dijon|Dijon||FR|47.322|5.0415|13.2|0.08
angers|Angers||FR|47.4784|-0.5632|13.2|0.08
reims|Reims||FR|49.2583|4.0317|13.2|0.08
lehavre|Le Havre||FR|49.4944|0.1079|13.2|0.08
toulon|Toulon||FR|43.1242|5.928|13.2|0.08
clermontferrand|Clermont-Ferrand||FR|45.7772|3.087|13.2|0.08
amiens|Amiens||FR|49.8941|2.2958|13.4|0.07
limoges|Limoges||FR|45.8336|1.2611|13.4|0.07
tours|Tours||FR|47.3941|0.6848|13.2|0.08
metz|Metz||FR|49.1193|6.1757|13.2|0.08
besancon|Besan\xE7on||FR|47.2378|6.0241|13.4|0.07
perpignan|Perpignan||FR|42.6986|2.8954|13.4|0.07
orleans|Orl\xE9ans||FR|47.9029|1.9093|13.2|0.08
rouen|Rouen||FR|49.4432|1.0993|13.2|0.08
caen|Caen||FR|49.1829|-0.3707|13.2|0.08
nancy|Nancy||FR|48.6921|6.1844|13.2|0.08
brest|Brest||FR|48.3904|-4.4861|13.2|0.08
annecy|Annecy||FR|45.8992|6.1294|13.4|0.07
avignon|Avignon||FR|43.9493|4.8055|13.4|0.07
poitiers|Poitiers||FR|46.5802|0.3402|13.4|0.07
larochelle|La Rochelle||FR|46.1603|-1.1511|13.4|0.07
lubeck|L\xFCbeck||DE|53.8655|10.6866|13.2|0.08
rostock|Rostock||DE|54.0924|12.0991|13.2|0.08
potsdam|Potsdam||DE|52.4009|13.0591|13.2|0.08
erfurt|Erfurt||DE|50.9848|11.0299|13.2|0.08
kassel|Kassel||DE|51.3127|9.4797|13.2|0.08
wiesbaden|Wiesbaden||DE|50.0782|8.2398|13.2|0.08
mainz|Maguncia|Mainz|DE|49.9929|8.2473|13.2|0.08
saarbrucken|Saarbr\xFCcken||DE|49.2402|6.9969|13.2|0.08
heidelberg|Heidelberg||DE|49.3988|8.6724|13.2|0.08
ulm|Ulm||DE|48.4011|9.9876|13.4|0.07
regensburg|Ratisbona|Regensburg|DE|49.0195|12.0975|13.2|0.08
wurzburg|Wurzburgo|W\xFCrzburg|DE|49.7913|9.9534|13.2|0.08
gottingen|Gotinga|G\xF6ttingen|DE|51.5413|9.9158|13.4|0.07
osnabruck|Osnabr\xFCck||DE|52.2799|8.0472|13.2|0.08
bielefeld|Bielefeld||DE|52.0302|8.5325|13.2|0.08
munster|M\xFCnster||DE|51.9607|7.6261|13.2|0.08
aachen|Aquisgr\xE1n|Aachen|DE|50.7753|6.0839|13.2|0.08
wuppertal|Wuppertal||DE|51.2562|7.1508|13.2|0.08
bochum|Bochum||DE|51.4818|7.2162|13.2|0.08
duisburg|Duisburgo|Duisburg|DE|51.4344|6.7623|13.2|0.08
mannheim|Mannheim||DE|49.4875|8.466|13.2|0.08
augsburg|Augsburgo|Augsburg|DE|48.3705|10.8978|13.2|0.08
padova|Padua||IT|45.4064|11.8768|13.2|0.08
trieste|Trieste||IT|45.6495|13.7768|13.2|0.08
brescia|Brescia||IT|45.5416|10.2118|13.2|0.08
parma|Parma||IT|44.8015|10.3279|13.2|0.08
modena|M\xF3dena|Modena|IT|44.6471|10.9252|13.2|0.08
reggioemilia|Reggio Emilia||IT|44.6989|10.6312|13.4|0.07
perugia|Perugia||IT|43.1107|12.3908|13.2|0.08
livorno|Livorno||IT|43.5485|10.3106|13.2|0.08
ravenna|R\xE1vena|Ravenna|IT|44.4184|12.2035|13.4|0.07
cagliari|Cagliari||IT|39.2238|9.1217|13.2|0.08
salerno|Salerno||IT|40.6824|14.7681|13.2|0.08
taranto|Tarento|Taranto|IT|40.4644|17.247|13.2|0.08
ancona|Ancona||IT|43.6158|13.5189|13.4|0.07
pescara|Pescara||IT|42.4618|14.2161|13.4|0.07
udine|\xDAdine|Udine|IT|46.0711|13.2346|13.4|0.07
trento|Trento||IT|46.0748|11.1217|13.4|0.07
bolzano|Bolzano||IT|46.4983|11.3548|13.4|0.07
siena|Siena||IT|43.3188|11.3308|13.4|0.07
pisa|Pisa||IT|43.7228|10.4017|13.4|0.07
lucca|Luca|Lucca|IT|43.843|10.5053|13.4|0.07
almere|Almere||NL|52.3508|5.2647|13.2|0.08
enschede|Enschede||NL|52.2215|6.8937|13.2|0.08
haarlem|Haarlem||NL|52.3874|4.6462|13.2|0.08
leiden|Leiden||NL|52.1601|4.497|13.2|0.08
dordrecht|Dordrecht||NL|51.8133|4.6901|13.4|0.07
ghent|Gante|Ghent|BE|51.0543|3.7174|13|0.09
bruges|Brujas|Bruges|BE|51.2093|3.2247|13.2|0.08
namur|Namur||BE|50.4674|4.8719|13.4|0.07
leuven|Lovaina|Leuven|BE|50.8798|4.7005|13.2|0.08
mons|Mons||BE|50.4542|3.9567|13.4|0.07
aalst|Aalst||BE|50.936|4.0397|13.4|0.07
mechelen|Malinas|Mechelen|BE|51.0259|4.4775|13.4|0.07
hasselt|Hasselt||BE|50.9307|5.3378|13.4|0.07
winterthur|Winterthur||CH|47.5001|8.7241|13.2|0.08
lucerne|Lucerna|Lucerne|CH|47.0502|8.3093|13.2|0.08
stgallen|San Galo|St. Gallen|CH|47.4245|9.3767|13.2|0.08
lugano|Lugano||CH|46.0037|8.9511|13.2|0.08
biel|Biel/Bienne||CH|47.1368|7.2468|13.4|0.07
thun|Thun||CH|46.758|7.628|13.4|0.07
klagenfurt|Klagenfurt||AT|46.6247|14.3053|13.4|0.07
villach|Villach||AT|46.6111|13.8558|13.4|0.07
wels|Wels||AT|48.1596|14.0289|13.4|0.07
stpolten|Sankt P\xF6lten||AT|48.2047|15.6256|13.4|0.07
gothenburg|Gotemburgo|Gothenburg|SE|57.7089|11.9746|12.8|0.1
norrkoping|Norrk\xF6ping||SE|58.5877|16.1924|13.2|0.08
boras|Bor\xE5s||SE|57.721|12.9401|13.4|0.07
espoo|Espoo||FI|60.2055|24.6559|13|0.09
vantaa|Vantaa||FI|60.2934|25.0378|13.2|0.08
pori|Pori||FI|61.4851|21.7972|13.4|0.07
gdynia|Gdynia||PL|54.5189|18.5305|13.2|0.08
czestochowa|Cz\u0119stochowa||PL|50.8118|19.1203|13.2|0.08
radom|Radom||PL|51.4027|21.1471|13.2|0.08
zielonagora|Zielona G\xF3ra||PL|51.9356|15.5062|13.4|0.07
ceskebudejovice|\u010Cesk\xE9 Bud\u011Bjovice||CZ|48.9747|14.4743|13.2|0.08
hradec|Hradec Kr\xE1lov\xE9||CZ|50.2104|15.8252|13.4|0.07
usti|\xDAst\xED nad Labem||CZ|50.6611|14.0531|13.4|0.07
pardubice|Pardubice||CZ|50.0343|15.7812|13.4|0.07
zlin|Zl\xEDn||CZ|49.2265|17.6706|13.4|0.07
banskabystrica|Bansk\xE1 Bystrica||SK|48.7395|19.1535|13.4|0.07
nitra|Nitra||SK|48.3069|18.0863|13.4|0.07
trnava|Trnava||SK|48.3774|17.5883|13.4|0.07
pecs|P\xE9cs||HU|46.0727|18.2323|13.2|0.08
kecskemet|Kecskem\xE9t||HU|46.8964|19.6897|13.4|0.07
nyiregyhaza|Ny\xEDregyh\xE1za||HU|47.9495|21.7244|13.4|0.07
szekesfehervar|Sz\xE9kesfeh\xE9rv\xE1r||HU|47.186|18.4221|13.4|0.07
ploiesti|Ploie\u0219ti||RO|44.9367|26.0129|13.2|0.08
oradea|Oradea||RO|47.0465|21.9189|13.2|0.08
arad|Arad||RO|46.1866|21.3123|13.4|0.07
sibiu|Sibiu||RO|45.7983|24.1256|13.4|0.07
targumures|T\xE2rgu Mure\u0219||RO|46.5386|24.5575|13.4|0.07
starazagora|Stara Zagora||BG|42.4258|25.6345|13.4|0.07
pleven|Pleven||BG|43.417|24.6167|13.4|0.07
pula|Pula||HR|44.8666|13.8496|13.4|0.07
dubrovnik|Dubrovnik||HR|42.6507|18.0944|13.4|0.07
subotica|Subotica||RS|46.1003|19.6649|13.4|0.07
banjaluka|Banja Luka||BA|44.7722|17.191|13.2|0.08
tuzla|Tuzla||BA|44.5384|18.6765|13.4|0.07
zenica|Zenica||BA|44.2034|17.9077|13.4|0.07
mostar|Mostar||BA|43.3438|17.8078|13.4|0.07
durres|Durr\xEBs||AL|41.3236|19.4547|13.4|0.07
vlore|Vlor\xEB||AL|40.4661|19.4897|13.4|0.07
ioannina|Io\xE1nina|Ioannina|GR|39.665|20.8537|13.4|0.07
chania|La Canea|Chania|GR|35.5138|24.018|13.4|0.07
kalamata|Kalamata||GR|37.0389|22.1142|13.4|0.07
limassol|Limasol|Limassol|CY|34.7071|33.0226|13.2|0.08
larnaca|L\xE1rnaca|Larnaca|CY|34.9003|33.6232|13.4|0.07
akureyri|Akureyri||IS|65.6885|-18.1262|13.4|0.07
siauliai|\u0160iauliai||LT|55.9349|23.3137|13.4|0.07
panevezys|Panev\u0117\u017Eys||LT|55.7348|24.3575|13.4|0.07
liepaja|Liep\u0101ja||LV|56.5047|21.0108|13.4|0.07
jelgava|Jelgava||LV|56.6511|23.7214|13.4|0.07
narva|Narva||EE|59.3797|28.1791|13.4|0.07
vinnytsia|V\xEDnnytsia|Vinnytsia|UA|49.2331|28.4682|13.2|0.08
ivano|Ivano-Frankivsk||UA|48.9226|24.7111|13.2|0.08
chernihiv|Chern\xEDgiv|Chernihiv|UA|51.4982|31.2893|13.2|0.08
sumy|Sumy||UA|50.9077|34.7981|13.2|0.08
kherson|Jers\xF3n|Kherson|UA|46.6354|32.6169|13.2|0.08
gomel|G\xF3mel|Gomel|BY|52.4345|30.9754|13|0.09
vitebsk|V\xEDtebsk|Vitebsk|BY|55.1904|30.2049|13|0.09
grodno|Grodno||BY|53.6694|23.8131|13.2|0.08
brestby|Brest||BY|52.0976|23.7341|13.2|0.08
mogilev|Moguilev|Mogilev|BY|53.9168|30.3449|13.2|0.08
leonmx|Le\xF3n||MX|21.125|-101.686|13|0.09
meridamx|M\xE9rida||MX|20.9674|-89.5926|13|0.09
tepic|Tepic||MX|21.5042|-104.8946|13.4|0.07
coatzacoalcos|Coatzacoalcos||MX|18.1507|-94.4143|13.4|0.07
saltillo|Saltillo||MX|25.4232|-101.0053|13.2|0.08
reynosa|Reynosa||MX|26.0509|-98.3008|13.2|0.08
matamoros|Matamoros||MX|25.869|-97.5027|13.4|0.07
nuevolaredo|Nuevo Laredo||MX|27.4763|-99.5164|13.4|0.07
tampico|Tampico||MX|22.2331|-97.8611|13.2|0.08
ensenada|Ensenada||MX|31.8667|-116.5964|13.4|0.07
lapazmx|La Paz||MX|24.1426|-110.3128|13.4|0.07
loscabos|Los Cabos||MX|23.0545|-109.7085|13.2|0.08
managua2|Managua||NI|12.1149|-86.2362|13|0.09
leonni2|Le\xF3n||NI|12.434|-86.878|13.4|0.07
sansalvador2|San Salvador||SV|13.6929|-89.2182|13|0.09
liberia|Liberia||CR|10.6346|-85.4407|13.4|0.07
panamacity|Ciudad de Panam\xE1|Panama City|PA|8.9824|-79.5199|12.8|0.1
colon|Col\xF3n||PA|9.3547|-79.9016|13.4|0.07
santiagocuba|Santiago de Cuba||CU|20.0247|-75.8297|13.2|0.08
santaclaracuba|Santa Clara||CU|22.4066|-79.9647|13.4|0.07
puertorico|San Juan||PR|18.4655|-66.1057|13|0.09
mayaguez|Mayag\xFCez||PR|18.2013|-67.1452|13.4|0.07
paramaribo2|Paramaribo||SR|5.852|-55.2038|13.4|0.07
cucuta2|C\xFAcuta||CO|7.8891|-72.4967|13.2|0.08
ibague2|Ibagu\xE9||CO|4.4389|-75.2322|13.2|0.08
santamarta2|Santa Marta||CO|11.2408|-74.199|13.2|0.08
villavicencio|Villavicencio||CO|4.142|-73.6266|13.2|0.08
armenia|Armenia||CO|4.5339|-75.6811|13.4|0.07
quibdo|Quibd\xF3||CO|5.6923|-76.6582|13.6|0.06
leticia|Leticia||CO|-4.2153|-69.9406|13.6|0.06
sanandres|San Andr\xE9s||CO|12.5567|-81.7049|13.6|0.06
cuencaec|Cuenca||EC|-2.9006|-79.0045|13.2|0.08
manta|Manta||EC|-0.9677|-80.7089|13.4|0.07
lojaec|Loja||EC|-3.9931|-79.2042|13.4|0.07
iquitos|Iquitos||PE|-3.7491|-73.2538|13.2|0.08
valenciave|Valencia||VE|10.1621|-68.0077|13|0.09
meridave|M\xE9rida||VE|8.5897|-71.1561|13.4|0.07
barcelona_ve|Barcelona||VE|10.1349|-64.6862|13.4|0.07
lapazbo|La Paz||BO|-16.4897|-68.1193|12.8|0.1
santacruzbo|Santa Cruz de la Sierra||BO|-17.8146|-63.1561|12.8|0.1
potosi|Potos\xED||BO|-19.5723|-65.755|13.4|0.07
salto|Salto||UY|-31.3833|-57.9667|13.4|0.07
cordobaar|C\xF3rdoba||AR|-31.4201|-64.1888|12.8|0.1
corrientes2|Corrientes||AR|-27.4692|-58.8306|13.2|0.08
posadas2|Posadas||AR|-27.3671|-55.8961|13.2|0.08
neuquen2|Neuqu\xE9n||AR|-38.9516|-68.0591|13.2|0.08
bahia|Bah\xEDa Blanca||AR|-38.7196|-62.2724|13.2|0.08
parana|Paran\xE1||AR|-31.7413|-60.5116|13.2|0.08
sanjuanar|San Juan||AR|-31.5375|-68.5364|13.2|0.08
sanjuanar2|San Luis||AR|-33.3017|-66.3378|13.4|0.07
riogallegos|R\xEDo Gallegos||AR|-51.623|-69.2168|13.4|0.07
trelew|Trelew||AR|-43.2489|-65.3051|13.4|0.07
viedma|Viedma||AR|-40.8135|-62.9967|13.4|0.07
santarosa|Santa Rosa||AR|-36.6167|-64.2833|13.4|0.07
larioja|La Rioja||AR|-29.4131|-66.8558|13.4|0.07
rancagua2|Rancagua||CL|-34.1708|-70.7444|13.2|0.08
coyhaique|Coyhaique||CL|-45.5712|-72.0685|13.6|0.06
losangelescl|Los \xC1ngeles||CL|-37.4697|-72.3537|13.4|0.07
curico|Curic\xF3||CL|-34.9828|-71.2394|13.4|0.07
riodejaneiro|R\xEDo de Janeiro|Rio de Janeiro|BR|-22.9068|-43.1729|12.5|0.12
manaus2|Manaos|Manaus|BR|-3.119|-60.0217|12.8|0.1
goiania2|Goi\xE2nia||BR|-16.6869|-49.2648|12.8|0.1
saoluis2|S\xE3o Lu\xEDs||BR|-2.5387|-44.2825|13|0.09
maceio2|Macei\xF3||BR|-9.6498|-35.7089|13|0.09
natal2|Natal||BR|-5.7945|-35.211|13|0.09
teresina2|Teresina||BR|-5.0892|-42.8016|13|0.09
joaopessoa2|Jo\xE3o Pessoa||BR|-7.1195|-34.845|13|0.09
aracaju2|Aracaju||BR|-10.9472|-37.0731|13|0.09
campogrande2|Campo Grande||BR|-20.4697|-54.6201|13|0.09
cuiaba2|Cuiab\xE1||BR|-15.6014|-56.0979|13|0.09
palmas2|Palmas||BR|-10.2491|-48.3243|13.2|0.08
sorocaba2|Sorocaba||BR|-23.5015|-47.4526|13.2|0.08
ribeiraopreto2|Ribeir\xE3o Preto||BR|-21.1775|-47.8103|13.2|0.08
uberlandia2|Uberl\xE2ndia||BR|-18.9186|-48.2772|13.2|0.08
caxias|Duque de Caxias||BR|-22.7856|-43.3117|13.2|0.08
maceio3|Feira de Santana||BR|-12.2664|-38.9663|13.2|0.08
niteroi2|Niter\xF3i||BR|-22.8833|-43.1036|13.2|0.08
saoluis3|S\xE3o Jos\xE9 dos Campos||BR|-23.2237|-45.9009|13.2|0.08
ribeiraodasneves|Ribeir\xE3o das Neves||BR|-19.7673|-44.0869|13.4|0.07
itabuna2|Itabuna||BR|-14.7876|-39.2781|13.6|0.06
saojosedoriopreto|S\xE3o Jos\xE9 do Rio Preto||BR|-20.8113|-49.3758|13.2|0.08
diadema|Diadema||BR|-23.6864|-46.6228|13.4|0.07
jundiai|Jundia\xED||BR|-23.1857|-46.8978|13.2|0.08
piracicaba|Piracicaba||BR|-22.7253|-47.6492|13.2|0.08
bauru|Bauru||BR|-22.3246|-49.0294|13.2|0.08
saovicente|S\xE3o Vicente||BR|-23.9631|-46.3919|13.4|0.07
guaruj\xE1|Guaruj\xE1||BR|-23.9935|-46.2564|13.4|0.07
praiagrande|Praia Grande||BR|-24.0058|-46.4022|13.4|0.07
taubate|Taubat\xE9||BR|-23.0264|-45.5553|13.4|0.07
limeira|Limeira||BR|-22.5647|-47.4017|13.4|0.07
franca|Franca||BR|-20.5386|-47.4008|13.4|0.07
presidenteprudente|Presidente Prudente||BR|-22.1211|-51.3933|13.4|0.07
aracatuba|Ara\xE7atuba||BR|-21.2089|-50.4321|13.4|0.07
macau|Macao|Macau|MO|22.1987|113.5439|13.2|0.07
andorra|Andorra la Vieja|Andorra la Vella|AD|42.5063|1.5218|13.2|0.07
monaco|M\xF3naco|Monaco|MC|43.7384|7.4246|13.4|0.05
sanmarino|San Marino||SM|43.9421|12.4578|13.2|0.06
vaduz|Vaduz||LI|47.141|9.5215|13.2|0.06
gibraltar|Gibraltar||GI|36.1408|-5.3536|13.4|0.05
kaunas|Kaunas||LT|54.8985|23.9036|12.8|0.11
klaipeda|Klaip\u0117da|Klaipeda|LT|55.7033|21.1443|12.8|0.11
daugavpils|Daugavpils||LV|55.8747|26.5362|12.8|0.11
tartu|Tartu||EE|58.378|26.729|12.8|0.11
parnu|P\xE4rnu|Parnu|EE|58.3859|24.4971|12.8|0.11
nis|Ni\u0161|Nis|RS|43.3209|21.8958|12.8|0.11
kragujevac|Kragujevac||RS|44.0128|20.9114|12.8|0.11
zilina|\u017Dilina|Zilina|SK|49.2231|18.7403|12.8|0.11
presov|Pre\u0161ov|Presov|SK|48.9984|21.2393|12.8|0.11
celje|Celje||SI|46.2397|15.2677|12.8|0.11
koper|Koper||SI|45.5481|13.7302|12.8|0.11
budva|Budva||ME|42.2864|18.84|13.2|0.07
ohrid|Ohrid||MK|41.1231|20.8016|13.2|0.07
bitola|Bitola||MK|41.0314|21.3403|12.8|0.11
balti|B\u0103l\u021Bi|Balti|MD|47.7539|27.9184|12.8|0.11
gyumri|Gyumri||AM|40.7894|43.8475|12.8|0.11
batumi|Batumi||GE|41.6168|41.6367|12.8|0.11
kutaisi|Kutaisi||GE|42.2679|42.6946|12.8|0.11
ganja|Ganja||AZ|40.6828|46.3606|12.8|0.11
sumqayit|Sumqay\u0131t|Sumqayit|AZ|40.5897|49.6686|12.8|0.11
maastricht|Maastricht||NL|50.8514|5.691|12.8|0.11
arnhem|Arnhem||NL|51.9851|5.8987|12.8|0.11
nijmegen|Nijmegen||NL|51.8425|5.8528|12.8|0.11
breda|Breda||NL|51.5719|4.7683|12.8|0.11
tilburg|Tilburg||NL|51.5555|5.0913|12.8|0.11
leeuwarden|Leeuwarden||NL|53.2012|5.7999|12.8|0.11
zwolle|Zwolle||NL|52.5168|6.083|12.8|0.11
helsingborg|Helsingborg||SE|56.0465|12.6945|12.8|0.11
jonkoping|J\xF6nk\xF6ping|Jonkoping|SE|57.7826|14.1618|12.8|0.11
orebro|\xD6rebro|Orebro|SE|59.2753|15.2134|12.8|0.11
vasteras|V\xE4ster\xE5s|Vasteras|SE|59.6099|16.5448|12.8|0.11
drammen|Drammen||NO|59.7441|10.2045|12.8|0.11
fredrikstad|Fredrikstad||NO|59.2181|10.9298|12.8|0.11
alesund|\xC5lesund|Alesund|NO|62.4722|6.1495|12.8|0.11
bodo|Bod\xF8|Bodo|NO|67.2804|14.4049|12.8|0.11
esbjerg|Esbjerg||DK|55.4765|8.4594|12.8|0.11
randers|Randers||DK|56.4607|10.0364|12.8|0.11
heraklion|Heracli\xF3n|Heraklion|GR|35.3387|25.1442|12.8|0.11
larissa|Larisa|Larissa|GR|39.639|22.4191|12.8|0.11
volos|Volos||GR|39.361|22.9425|12.8|0.11
rhodes|Rodas|Rhodes|GR|36.4349|28.2176|12.8|0.11
corfu|Corf\xFA|Corfu|GR|39.6243|19.9217|12.8|0.11
brasov|Bra\u0219ov|Brasov|RO|45.6579|25.6012|12.8|0.11
constanta|Constanza|Constanta|RO|44.1598|28.6348|12.8|0.11
craiova|Craiova||RO|44.3302|23.7949|12.8|0.11
galati|Gala\u021Bi|Galati|RO|45.4353|28.008|12.8|0.11
burgas|Burgas||BG|42.5048|27.4626|12.8|0.11
ruse|Ruse||BG|43.8356|25.9657|12.8|0.11
stara-zagora|Stara Zagora||BG|42.4258|25.6345|12.8|0.11
rijeka|Rijeka||HR|45.3271|14.4422|12.8|0.11
osijek|Osijek||HR|45.5549|18.6955|12.8|0.11
zadar|Zadar||HR|44.1194|15.2314|12.8|0.11
debrecen2|P\xE9cs|Pecs|HU|46.0727|18.2323|12.8|0.11
gyor|Gy\u0151r|Gyor|HU|47.6875|17.6504|12.8|0.11
miskolc|Miskolc||HU|48.1035|20.7784|12.8|0.11
olomouc|Olomouc||CZ|49.5938|17.2509|12.8|0.11
liberec|Liberec||CZ|50.7663|15.0543|12.8|0.11
ceske-budejovice|\u010Cesk\xE9 Bud\u011Bjovice|Ceske Budejovice|CZ|48.9747|14.4743|12.8|0.11
bydgoszcz|Bydgoszcz||PL|53.1235|18.0084|12.8|0.11
lublin|Lublin||PL|51.2465|22.5684|12.8|0.11
bialystok|Bia\u0142ystok|Bialystok|PL|53.1325|23.1688|12.8|0.11
rzeszow|Rzesz\xF3w|Rzeszow|PL|50.0412|21.9991|12.8|0.11
torun|Toru\u0144|Torun|PL|53.0138|18.5984|12.8|0.11
kielce|Kielce||PL|50.8661|20.6286|12.8|0.11
olsztyn|Olsztyn||PL|53.7784|20.4942|12.8|0.11
opole|Opole||PL|50.6751|17.9213|12.8|0.11
zielona-gora|Zielona G\xF3ra|Zielona Gora|PL|51.9356|15.5062|12.8|0.11
gorzow|Gorz\xF3w Wielkopolski|Gorzow Wielkopolski|PL|52.7368|15.2288|12.8|0.11
khmelnytskyi|Jmelnitski|Khmelnytskyi|UA|49.423|26.9871|12.8|0.11
zhytomyr|Zhyt\xF3myr|Zhytomyr|UA|50.2547|28.6587|12.8|0.11
cherkasy|Cherkasy||UA|49.4444|32.0598|12.8|0.11
poltava|Poltava||UA|49.5883|34.5514|12.8|0.11
mykolaiv|Mykolaiv||UA|46.975|31.9946|12.8|0.11
ternopil|Tern\xF3pil|Ternopil|UA|49.5535|25.5948|12.8|0.11
ivano-frankivsk|Ivano-Frankivsk||UA|48.9226|24.7111|12.8|0.11
lutsk|Lutsk||UA|50.7472|25.3254|12.8|0.11
uzhhorod|Uzhhorod||UA|48.6208|22.2879|12.8|0.11
chernivtsi|Chernivts\xED|Chernivtsi|UA|48.2917|25.9403|12.8|0.11
rivne|Rivne||UA|50.6199|26.2516|12.8|0.11
kropyvnytskyi|Kropivnitski|Kropyvnytskyi|UA|48.5079|32.2623|12.8|0.11
zaporizhzhia|Zaporiyia|Zaporizhzhia|UA|47.8388|35.1396|12.8|0.11
kryvyi-rih|Kriv\xF3i Rog|Kryvyi Rih|UA|47.9105|33.3918|12.8|0.11
dnipro|Dnipr\xF3|Dnipro|UA|48.4647|35.0462|12.8|0.11
moscow|Mosc\xFA|Moscow|RU|55.7558|37.6173|12.6|0.14
saintpetersburg|San Petersburgo|Saint Petersburg|RU|59.9343|30.3351|12.6|0.14
kazan|Kaz\xE1n|Kazan|RU|55.7887|49.1221|12.6|0.14
novosibirsk|Novosibirsk||RU|55.0084|82.9357|12.6|0.14
yekaterinburg|Ekaterimburgo|Yekaterinburg|RU|56.8389|60.6454|12.6|0.14
nizhnynovgorod|Nizhni N\xF3vgorod|Nizhny Novgorod|RU|56.2965|43.9361|12.6|0.14
samara|Samara||RU|53.1959|50.1002|12.6|0.14
omsk|Omsk||RU|54.9885|73.3242|12.6|0.14
chelyabinsk|Cheli\xE1binsk|Chelyabinsk|RU|55.1644|61.4368|12.6|0.14
ufa|Uf\xE1|Ufa|RU|54.7388|55.9721|12.6|0.14
krasnoyarsk|Krasnoyarsk||RU|56.0153|92.8932|12.6|0.14
voronezh|Vor\xF3nezh|Voronezh|RU|51.672|39.1843|12.6|0.14
perm|Perm||RU|58.0105|56.2502|12.6|0.14
volgograd|Volgogrado|Volgograd|RU|48.708|44.5133|12.6|0.14
krasnodar|Krasnodar||RU|45.0355|38.9753|12.6|0.14
saratov|Sar\xE1tov|Saratov|RU|51.5924|46.0348|12.6|0.14
tyumen|Tium\xE9n|Tyumen|RU|57.1522|65.5272|12.6|0.14
izhevsk|Izhevsk||RU|56.8527|53.2115|12.6|0.14
irkutsk|Irkutsk||RU|52.2864|104.2807|12.6|0.14
khabarovsk|Jab\xE1rovsk|Khabarovsk|RU|48.4802|135.0719|12.6|0.14
vladivostok|Vladivostok||RU|43.1155|131.8855|12.6|0.14
yaroslavl|Yaroslavl||RU|57.6261|39.8845|12.6|0.14
sochi|Sochi||RU|43.5855|39.7231|12.6|0.14
kaliningrad|Kaliningrado|Kaliningrad|RU|54.7104|20.4522|12.6|0.14
murmansk|M\xFArmansk|Murmansk|RU|68.9585|33.0827|12.6|0.14
yakutsk|Yakutsk||RU|62.0355|129.6755|12.6|0.14
tolyatti|Toliatti|Tolyatti|RU|53.5303|49.3461|12.6|0.14
barnaul|Barna\xFAl|Barnaul|RU|53.3548|83.7698|12.6|0.14
tomsk|Tomsk||RU|56.4846|84.9476|12.6|0.14
orenburg|Oremburgo|Orenburg|RU|51.7682|55.0968|12.6|0.14
bursa|Bursa||TR|40.1885|29.061|12.8|0.11
adana|Adana||TR|37|35.3213|12.8|0.11
gaziantep|Gaziantep||TR|37.0662|37.3833|12.8|0.11
konya|Konya||TR|37.8746|32.4932|12.8|0.11
mersin|Mersin||TR|36.8121|34.6415|12.8|0.11
kayseri|Kayseri||TR|38.7205|35.4826|12.8|0.11
eskisehir|Eski\u015Fehir|Eskisehir|TR|39.7767|30.5206|12.8|0.11
samsun|Samsun||TR|41.2928|36.3313|12.8|0.11
trabzon|Trabzon||TR|41.0027|39.7168|12.8|0.11
diyarbakir|Diyarbak\u0131r|Diyarbakir|TR|37.9144|40.2306|12.8|0.11
mashhad|Mashhad||IR|36.2605|59.6168|12.8|0.11
isfahan|Isfah\xE1n|Isfahan|IR|32.6546|51.668|12.8|0.11
shiraz|Shiraz||IR|29.5918|52.5837|12.8|0.11
tabriz|Tabriz||IR|38.08|46.2919|12.8|0.11
basra|Basora|Basra|IQ|30.5085|47.7804|12.8|0.11
erbil|Erbil||IQ|36.1901|44.0094|12.8|0.11
mosul|Mosul||IQ|36.3566|43.1645|12.8|0.11
mecca|La Meca|Mecca|SA|21.3891|39.8579|12.8|0.11
medina|Medina||SA|24.5247|39.5692|12.8|0.11
dammam|Dammam||SA|26.4207|50.0888|12.8|0.11
khobar|Jobar|Khobar|SA|26.2172|50.1971|12.8|0.11
sharjah|Sharjah||AE|25.3463|55.4209|12.8|0.11
ajman|Ajman||AE|25.4052|55.5136|12.8|0.11
alain|Al Ain||AE|24.2075|55.7447|12.8|0.11
salalah|Salalah||OM|17.0151|54.0924|12.8|0.11
sohar|Sohar||OM|24.346|56.7075|12.8|0.11
aqaba|Aqaba||JO|29.5321|35.0063|12.8|0.11
irbid|Irbid||JO|32.5556|35.85|12.8|0.11
tripoli_lb|Tr\xEDpoli|Tripoli|LB|34.4367|35.8497|12.8|0.11
sidon|Sid\xF3n|Sidon|LB|33.5575|35.3715|12.8|0.11
haifa|Haifa||IL|32.794|34.9896|12.8|0.11
beersheba|Beerseba|Beersheba|IL|31.2525|34.7915|12.8|0.11
nazareth|Nazaret|Nazareth|IL|32.7021|35.2978|12.8|0.11
gaza|Gaza||PS|31.5017|34.4668|12.8|0.11
ramallah|Ramala|Ramallah|PS|31.9038|35.2034|12.8|0.11
nablus|Nablus||PS|32.2211|35.2544|12.8|0.11
hebron|Hebr\xF3n|Hebron|PS|31.5326|35.0998|12.8|0.11
shymkent|Shymkent||KZ|42.3417|69.5901|12.8|0.11
aktobe|Aktob\xE9|Aktobe|KZ|50.2839|57.167|12.8|0.11
karaganda|Karagand\xE1|Karaganda|KZ|49.8066|73.0855|12.8|0.11
atyrau|Atirau|Atyrau|KZ|47.1164|51.9238|12.8|0.11
samarkand|Samarcanda|Samarkand|UZ|39.6542|66.9597|12.8|0.11
bukhara|Bujar\xE1|Bukhara|UZ|39.7747|64.4286|12.8|0.11
namangan|Namang\xE1n|Namangan|UZ|41.0011|71.6683|12.8|0.11
osh|Osh||KG|40.5283|72.7985|12.8|0.11
khujand|Juyand|Khujand|TJ|40.2827|69.6223|12.8|0.11
ashgabat|Asjabad|Ashgabat|TM|37.9601|58.3261|12.8|0.11
herat|Herat||AF|34.3529|62.204|12.8|0.11
kandahar|Kandahar||AF|31.6289|65.7372|12.8|0.11
faisalabad|Faisalabad||PK|31.4504|73.135|12.8|0.11
rawalpindi|Rawalpindi||PK|33.5651|73.0169|12.8|0.11
multan|Mult\xE1n|Multan|PK|30.1575|71.5249|12.8|0.11
peshawar|Peshawar||PK|34.0151|71.5249|12.8|0.11
quetta|Quetta||PK|30.1798|66.975|12.8|0.11
hyderabad_pk|Hyderabad||PK|25.396|68.3578|12.8|0.11
chittagong|Chittagong||BD|22.3569|91.7832|12.8|0.11
khulna|Khulna||BD|22.8456|89.5403|12.8|0.11
rajshahi|Rajshahi||BD|24.3745|88.6042|12.8|0.11
sylhet|Sylhet||BD|24.9045|91.8699|12.8|0.11
pokhara|Pokhara||NP|28.2096|83.9856|12.8|0.11
lalitpur|Lalitpur||NP|27.6588|85.3247|12.8|0.11
kandy|Kandy||LK|7.2906|80.6337|12.8|0.11
galle|Galle||LK|6.0535|80.221|12.8|0.11
jaffna|Jaffna||LK|9.6615|80.0255|12.8|0.11
lucknow|Lucknow||IN|26.8467|80.9462|12.8|0.12
kanpur|Kanpur||IN|26.4499|80.3319|12.8|0.12
nagpur|Nagpur||IN|21.1458|79.0882|12.8|0.12
indore|Indore||IN|22.7196|75.8577|12.8|0.12
bhopal|Bhopal||IN|23.2599|77.4126|12.8|0.12
patna|Patna||IN|25.5941|85.1376|12.8|0.12
vadodara|Vadodara||IN|22.3072|73.1812|12.8|0.12
surat|Surat||IN|21.1702|72.8311|12.8|0.12
kochi|Kochi||IN|9.9312|76.2673|12.8|0.12
coimbatore|Coimbatore||IN|11.0168|76.9558|12.8|0.12
madurai|Madurai||IN|9.9252|78.1198|12.8|0.12
visakhapatnam|Visakhapatnam||IN|17.6868|83.2185|12.8|0.12
vijayawada|Vijayawada||IN|16.5062|80.648|12.8|0.12
thiruvananthapuram|Thiruvananthapuram||IN|8.5241|76.9366|12.8|0.12
mysuru|Mysuru||IN|12.2958|76.6394|12.8|0.12
nashik|Nashik||IN|19.9975|73.7898|12.8|0.12
rajkot|Rajkot||IN|22.3039|70.8022|12.8|0.12
agra|Agra||IN|27.1767|78.0081|12.8|0.12
varanasi|Varanasi||IN|25.3176|82.9739|12.8|0.12
meerut|Meerut||IN|28.9845|77.7064|12.8|0.12
ghaziabad|Ghaziabad||IN|28.6692|77.4538|12.8|0.12
noida|Noida||IN|28.5355|77.391|12.8|0.12
gurugram|Gurugram||IN|28.4595|77.0266|12.8|0.12
ludhiana|Ludhiana||IN|30.9009|75.8573|12.8|0.12
amritsar|Amritsar||IN|31.634|74.8723|12.8|0.12
chandigarh|Chandigarh||IN|30.7333|76.7794|12.8|0.12
dehradun|Dehradun||IN|30.3165|78.0322|12.8|0.12
guwahati|Guwahati||IN|26.1445|91.7362|12.8|0.12
bhubaneswar|Bhubaneswar||IN|20.2961|85.8245|12.8|0.12
raipur|Raipur||IN|21.2514|81.6296|12.8|0.12
ranchi|Ranchi||IN|23.3441|85.3096|12.8|0.12
jodhpur|Jodhpur||IN|26.2389|73.0243|12.8|0.12
udaipur|Udaipur||IN|24.5854|73.7125|12.8|0.12
kozhikode|Kozhikode||IN|11.2588|75.7804|12.8|0.12
salem|Salem||IN|11.6643|78.146|12.8|0.12
tiruchirappalli|Tiruchirappalli||IN|10.7905|78.7047|12.8|0.12
warangal|Warangal||IN|17.9689|79.5941|12.8|0.12
mangaluru|Mangaluru||IN|12.9141|74.856|12.8|0.12
hubballi|Hubballi||IN|15.3647|75.124|12.8|0.12
belagavi|Belagavi||IN|15.8497|74.4977|12.8|0.12
chengdu|Chengdu||CN|30.5728|104.0668|12.6|0.14
wuhan|Wuhan||CN|30.5928|114.3055|12.6|0.14
xian|Xi'an||CN|34.3416|108.9398|12.6|0.14
nanjing|Nank\xEDn|Nanjing|CN|32.0603|118.7969|12.6|0.14
tianjin|Tianjin||CN|39.3434|117.3616|12.6|0.14
chongqing|Chongqing||CN|29.4316|106.9123|12.6|0.14
hangzhou|Hangzhou||CN|30.2741|120.1551|12.6|0.14
suzhou|Suzhou||CN|31.299|120.5853|12.6|0.14
changsha|Changsha||CN|28.2282|112.9388|12.6|0.14
zhengzhou|Zhengzhou||CN|34.7466|113.6254|12.6|0.14
qingdao|Qingdao||CN|36.0671|120.3826|12.6|0.14
dalian|Dalian||CN|38.914|121.6147|12.6|0.14
xiamen|Xiamen||CN|24.4798|118.0894|12.6|0.14
kunming|Kunming||CN|25.0389|102.7183|12.6|0.14
harbin|Harbin||CN|45.8038|126.5349|12.6|0.14
shenyang|Shenyang||CN|41.8057|123.4315|12.6|0.14
jinan|Jinan||CN|36.6512|117.1201|12.6|0.14
hefei|Hefei||CN|31.8206|117.2272|12.6|0.14
fuzhou|Fuzhou||CN|26.0745|119.2965|12.6|0.14
nanchang|Nanchang||CN|28.682|115.8579|12.6|0.14
guiyang|Guiyang||CN|26.647|106.6302|12.6|0.14
nanning|Nanning||CN|22.817|108.3665|12.6|0.14
taiyuan|Taiyuan||CN|37.8706|112.5489|12.6|0.14
shijiazhuang|Shijiazhuang||CN|38.0428|114.5149|12.6|0.14
changchun|Changchun||CN|43.8868|125.3245|12.6|0.14
lanzhou|Lanzhou||CN|36.0611|103.8343|12.6|0.14
urumqi|Urumqi||CN|43.8256|87.6168|12.6|0.14
hohhot|Hohhot||CN|40.8426|111.7492|12.6|0.14
yinchuan|Yinchuan||CN|38.4872|106.2309|12.6|0.14
xining|Xining||CN|36.6171|101.7782|12.6|0.14
lhasa|Lhasa||CN|29.6525|91.1721|12.6|0.14
haikou|Haikou||CN|20.044|110.1999|12.6|0.14
sanya|Sanya||CN|18.2528|109.5119|12.6|0.14
ningbo|Ningbo||CN|29.8683|121.544|12.6|0.14
wuxi|Wuxi||CN|31.4912|120.3119|12.6|0.14
dongguan|Dongguan||CN|23.0207|113.7518|12.6|0.14
foshan|Foshan||CN|23.0215|113.1214|12.6|0.14
zhuhai|Zhuhai||CN|22.271|113.5767|12.6|0.14
wenzhou|Wenzhou||CN|27.9939|120.6994|12.6|0.14
luoyang|Luoyang||CN|34.6197|112.454|12.6|0.14
xuzhou|Xuzhou||CN|34.2044|117.2858|12.6|0.14
tangshan|Tangshan||CN|39.6309|118.1802|12.6|0.14
baotou|Baotou||CN|40.6572|109.8403|12.6|0.14
yantai|Yantai||CN|37.4638|121.4479|12.6|0.14
nantong|Nantong||CN|31.9802|120.8943|12.6|0.14
yangzhou|Yangzhou||CN|32.3942|119.4129|12.6|0.14
shaoxing|Shaoxing||CN|30.0303|120.5802|12.6|0.14
quanzhou|Quanzhou||CN|24.8741|118.6757|12.6|0.14
huizhou|Huizhou||CN|23.1115|114.4162|12.6|0.14
guilin|Guilin||CN|25.2736|110.2902|12.6|0.14
liuzhou|Liuzhou||CN|24.3264|109.4281|12.6|0.14
yokohama|Yokohama||JP|35.4437|139.638|12.8|0.11
kobe|Kobe||JP|34.6901|135.1956|12.8|0.11
sendai|Sendai||JP|38.2682|140.8694|12.8|0.11
hiroshima|Hiroshima||JP|34.3853|132.4553|12.8|0.11
kitakyushu|Kitakyushu||JP|33.8834|130.8752|12.8|0.11
chiba|Chiba||JP|35.6074|140.1065|12.8|0.11
saitama|Saitama||JP|35.8617|139.6455|12.8|0.11
kawasaki|Kawasaki||JP|35.5308|139.703|12.8|0.11
shizuoka|Shizuoka||JP|34.9756|138.3828|12.8|0.11
okayama|Okayama||JP|34.6551|133.9195|12.8|0.11
kumamoto|Kumamoto||JP|32.8032|130.7079|12.8|0.11
kagoshima|Kagoshima||JP|31.5602|130.5581|12.8|0.11
niigata|Niigata||JP|37.9161|139.0364|12.8|0.11
hamamatsu|Hamamatsu||JP|34.7108|137.7261|12.8|0.11
nara|Nara||JP|34.6851|135.8048|12.8|0.11
kanazawa|Kanazawa||JP|36.5613|136.6562|12.8|0.11
daegu|Daegu||KR|35.8714|128.6014|12.8|0.11
daejeon|Daejeon||KR|36.3504|127.3845|12.8|0.11
gwangju|Gwangju||KR|35.1595|126.8526|12.8|0.11
ulsan|Ulsan||KR|35.5384|129.3114|12.8|0.11
suwon|Suwon||KR|37.2636|127.0286|12.8|0.11
seongnam|Seongnam||KR|37.4201|127.1265|12.8|0.11
jeju|Jeju||KR|33.4996|126.5312|12.8|0.11
taichung|Taichung||TW|24.1477|120.6736|12.8|0.11
tainan|Tainan||TW|22.9999|120.2269|12.8|0.11
taoyuan|Taoyuan||TW|24.9937|121.301|12.8|0.11
hsinchu|Hsinchu||TW|24.8138|120.9675|12.8|0.11
pyongyang|Pionyang|Pyongyang|KP|39.0392|125.7543|12.8|0.11
bandung|Bandung||ID|-6.9175|107.6191|12.8|0.11
medan|Medan||ID|3.5952|98.6722|12.8|0.11
semarang|Semarang||ID|-6.9667|110.4167|12.8|0.11
makassar|Makassar||ID|-5.1477|119.4327|12.8|0.11
palembang|Palembang||ID|-2.9761|104.7754|12.8|0.11
denpasar|Denpasar||ID|-8.6705|115.2126|12.8|0.11
yogyakarta|Yogyakarta||ID|-7.7956|110.3695|12.8|0.11
batam|Batam||ID|1.1301|104.0529|12.8|0.11
johor-bahru|Johor Bahru||MY|1.4927|103.7414|12.8|0.11
ipoh|Ipoh||MY|4.5975|101.0901|12.8|0.11
kuching|Kuching||MY|1.5497|110.3592|12.8|0.11
kotakinabalu|Kota Kinabalu||MY|5.9804|116.0735|12.8|0.11
malacca|Malaca|Malacca|MY|2.1896|102.2501|12.8|0.11
davao|D\xE1vao|Davao|PH|7.1907|125.4553|12.8|0.11
quezoncity|Quezon City||PH|14.676|121.0437|12.8|0.11
iloilo|Iloilo||PH|10.7202|122.5621|12.8|0.11
bacolod|Bacolod||PH|10.6407|122.9689|12.8|0.11
cagayan|Cagay\xE1n de Oro|Cagayan de Oro|PH|8.4542|124.6319|12.8|0.11
zamboanga|Zamboanga||PH|6.9214|122.079|12.8|0.11
haiphong|Haiphong||VN|20.8449|106.6881|12.8|0.11
hue|Hue||VN|16.4637|107.5909|12.8|0.11
nhatrang|Nha Trang||VN|12.2388|109.1967|12.8|0.11
cantho|Can Tho||VN|10.0452|105.7469|12.8|0.11
dalat|Da Lat||VN|11.9404|108.4583|12.8|0.11
pattaya|Pattaya||TH|12.9236|100.8825|12.8|0.11
phuket|Phuket||TH|7.8804|98.3923|12.8|0.11
khonkaen|Khon Kaen||TH|16.4322|102.8236|12.8|0.11
hatyai|Hat Yai||TH|7.0086|100.4747|12.8|0.11
udonthani|Udon Thani||TH|17.4138|102.7872|12.8|0.11
mandalay|Mandalay||MM|21.9588|96.0891|12.8|0.11
naypyidaw|Naipyid\xF3|Naypyidaw|MM|19.7633|96.0785|12.8|0.11
siemreap|Siem Reap||KH|13.3633|103.8564|12.8|0.11
battambang|Battambang||KH|13.0957|103.2022|12.8|0.11
luangprabang|Luang Prabang||LA|19.8833|102.1333|12.8|0.11
savannakhet|Savannakhet||LA|16.5566|104.7522|12.8|0.11
canberra|Canberra||AU|-35.2809|149.13|12.8|0.1
goldcoast|Gold Coast||AU|-28.0167|153.4|12.8|0.1
newcastle_au|Newcastle||AU|-32.9267|151.7789|12.8|0.1
wollongong|Wollongong||AU|-34.4278|150.8931|12.8|0.1
hobart|Hobart||AU|-42.8821|147.3272|12.8|0.1
darwin|Darwin||AU|-12.4634|130.8456|12.8|0.1
cairns|Cairns||AU|-16.9203|145.771|12.8|0.1
townsville|Townsville||AU|-19.259|146.8169|12.8|0.1
geelong|Geelong||AU|-38.1499|144.3617|12.8|0.1
sunshinecoast|Sunshine Coast||AU|-26.65|153.0667|12.8|0.1
dunedin|Dunedin||NZ|-45.8742|170.5036|12.8|0.1
tauranga|Tauranga||NZ|-37.6878|176.1651|12.8|0.1
palmerstonnorth|Palmerston North||NZ|-40.3523|175.6082|12.8|0.1
nelson|Nelson||NZ|-41.2706|173.284|12.8|0.1
rotorua|Rotorua||NZ|-38.1368|176.2497|12.8|0.1
newplymouth|New Plymouth||NZ|-39.0556|174.0752|12.8|0.1
invercargill|Invercargill||NZ|-46.4132|168.3538|12.8|0.1
nukualofa|Nukualofa|Nuku'alofa|TO|-21.1393|-175.2018|12.8|0.1
honiara|Honiara||SB|-9.4456|159.9729|12.8|0.1
tarawa|Tarawa||KI|1.4268|173.0217|12.8|0.1
majuro|Majuro||MH|7.1164|171.2835|12.8|0.1
palikir|Palikir||FM|6.9248|158.1611|12.8|0.1
ngeru|Ngerulmud||PW|7.5006|134.6242|12.8|0.1
funafuti|Funafuti||TV|-8.5209|179.1988|12.8|0.1
yaren|Yaren||NR|-0.5477|166.9209|12.8|0.1
giza|Guiza|Giza|EG|30.0131|31.2089|12.8|0.11
luxor|Luxor||EG|25.6872|32.6396|12.8|0.11
aswan|Asu\xE1n|Aswan|EG|24.0889|32.8998|12.8|0.11
portsaid|Port Said||EG|31.2653|32.3019|12.8|0.11
ismailia|Ismail\xEDa|Ismailia|EG|30.5965|32.2715|12.8|0.11
hurghada|Hurghada||EG|27.2579|33.8116|12.8|0.11
sharm|Sharm el-Sheij|Sharm El Sheikh|EG|27.9158|34.33|12.8|0.11
benin-city|Ciudad de Ben\xEDn|Benin City|NG|6.335|5.603|12.8|0.11
kaduna|Kaduna||NG|10.5105|7.4165|12.8|0.11
enugu|Enugu||NG|6.5244|7.5086|12.8|0.11
jos|Jos||NG|9.9285|8.8921|12.8|0.11
ilorin|Ilorin||NG|8.4799|4.5418|12.8|0.11
maiduguri|Maiduguri||NG|11.8311|13.151|12.8|0.11
zaria|Zaria||NG|11.0855|7.7199|12.8|0.11
aba|Aba||NG|5.1216|7.3668|12.8|0.11
onisha|Onitsha||NG|6.1667|6.7833|12.8|0.11
warri|Warri||NG|5.5167|5.75|12.8|0.11
sokoto|Sokoto||NG|13.0622|5.2339|12.8|0.11
calabar|Calabar||NG|4.9757|8.3417|12.8|0.11
cape-town2|Puerto Elizabeth|Gqeberha|ZA|-33.9608|25.6022|12.8|0.11
bloemfontein|Bloemfontein||ZA|-29.0852|26.1596|12.8|0.11
eastlondon|East London||ZA|-33.0153|27.9116|12.8|0.11
pietermaritzburg|Pietermaritzburg||ZA|-29.6006|30.3794|12.8|0.11
polokwane|Polokwane||ZA|-23.9045|29.4689|12.8|0.11
nelspruit|Mbombela||ZA|-25.4753|30.9694|12.8|0.11
kimberley|Kimberley||ZA|-28.7282|24.7499|12.8|0.11
rustenburg|Rustenburg||ZA|-25.6676|27.2421|12.8|0.11
fes|Fez|Fes|MA|34.0181|-5.0078|12.8|0.11
tangier|T\xE1nger|Tangier|MA|35.7595|-5.834|12.8|0.11
agadir|Agadir||MA|30.4278|-9.5981|12.8|0.11
meknes|Mequinez|Meknes|MA|33.8935|-5.5473|12.8|0.11
oujda|Uchda|Oujda|MA|34.6867|-1.9114|12.8|0.11
kenitra|Kenitra||MA|34.261|-6.5802|12.8|0.11
tetouan|Tetu\xE1n|Tetouan|MA|35.5889|-5.3626|12.8|0.11
sfax|Sfax||TN|34.7406|10.7603|12.8|0.11
sousse|Susa|Sousse|TN|35.8256|10.6369|12.8|0.11
monastir|Monastir||TN|35.7643|10.8113|12.8|0.11
oran|Or\xE1n|Oran|DZ|35.6969|-0.6331|12.8|0.11
constantine|Constantina|Constantine|DZ|36.365|-6.6147|12.8|0.11
annaba|Annaba||DZ|36.9|7.7667|12.8|0.11
blida|Blida||DZ|36.47|2.83|12.8|0.11
setif|S\xE9tif|Setif|DZ|36.19|5.41|12.8|0.11
benghazi|Bengasi|Benghazi|LY|32.1193|20.0868|12.8|0.11
misrata|Misrata||LY|32.3874|15.0919|12.8|0.11
omdurman|Omdurman||SD|15.6445|32.4777|12.8|0.11
portsudan|Puerto Sud\xE1n|Port Sudan|SD|19.6158|37.2164|12.8|0.11
hargeisa|Hargeisa||SO|9.5624|44.077|12.8|0.11
djibouti-city|Yibuti|Djibouti City|DJ|11.5721|43.1456|12.8|0.11
addis2|Dire Dawa||ET|9.6009|41.8501|12.8|0.11
mekelle|Mekelle||ET|13.4967|39.4753|12.8|0.11
gondar|Gondar||ET|12.603|37.4521|12.8|0.11
hawassa|Hawassa||ET|7.05|38.4667|12.8|0.11
bahirdar|Bahir Dar||ET|11.5742|37.3614|12.8|0.11
kumasi|Kumasi||GH|6.6885|-1.6244|12.8|0.11
tamale|Tamale||GH|9.4008|-0.8393|12.8|0.11
takoradi|Takoradi||GH|4.8845|-1.7554|12.8|0.11
cape-coast|Cabo Costa|Cape Coast|GH|5.1053|-1.2466|12.8|0.11
bouake|Bouak\xE9|Bouake|CI|7.6908|-5.0305|12.8|0.11
yamoussoukro|Yamusukro|Yamoussoukro|CI|6.8276|-5.2893|12.8|0.11
kankan|Kankan||GN|10.3854|-9.306|12.8|0.11
thies|Thi\xE8s|Thies|SN|14.7886|-16.926|12.8|0.11
saintlouis|San Luis|Saint-Louis|SN|16.0326|-16.4818|12.8|0.11
bamako2|Sikasso||ML|11.3176|-5.6665|12.8|0.11
timbuktu|Tombuct\xFA|Timbuktu|ML|16.7666|-3.0026|12.8|0.11
bobo|Bobo-Dioulasso||BF|11.1772|-4.2979|12.8|0.11
garoua|Garoua||CM|9.3017|13.3921|12.8|0.11
bafoussam|Bafoussam||CM|5.4781|10.4176|12.8|0.11
pointe-noire|Pointe-Noire||CG|-4.7692|11.8635|12.8|0.11
lubumbashi|Lubumbashi||CD|-11.6876|27.5026|12.8|0.11
mbuji-mayi|Mbuji-Mayi||CD|-6.136|23.5898|12.8|0.11
goma|Goma||CD|-1.6792|29.2228|12.8|0.11
bukavu|Bukavu||CD|-2.5123|28.848|12.8|0.11
huambo|Huambo||AO|-12.7761|15.7392|12.8|0.11
lubango|Lubango||AO|-14.917|13.4925|12.8|0.11
benguela|Benguela||AO|-12.5763|13.4055|12.8|0.11
kitwe|Kitwe||ZM|-12.8024|28.2132|12.8|0.11
ndola|Ndola||ZM|-12.9587|28.6366|12.8|0.11
livingstone|Livingstone||ZM|-17.8419|25.8543|12.8|0.11
bulawayo|Bulawayo||ZW|-20.1325|28.6265|12.8|0.11
mutare|Mutare||ZW|-18.9707|32.6709|12.8|0.11
walvisbay|Walvis Bay||NA|-22.9576|14.5053|12.8|0.11
swakopmund|Swakopmund||NA|-22.6786|14.5278|12.8|0.11
francistown|Francistown||BW|-21.17|27.5077|12.8|0.11
maun|Maun||BW|-19.9833|23.4167|12.8|0.11
toamasina|Toamasina||MG|-18.1492|49.4023|12.8|0.11
antsirabe|Antsirabe||MG|-19.8659|47.0333|12.8|0.11
mahajanga|Mahajanga||MG|-15.7167|46.3167|12.8|0.11
portlouis|Port Louis||MU|-20.1609|57.5012|12.8|0.11
victoria|Victoria||SC|-4.6191|55.4513|12.8|0.11
moroni|Moroni||KM|-11.7172|43.2473|12.8|0.11
beira|Beira||MZ|-19.8436|34.8389|12.8|0.11
nampula|Nampula||MZ|-15.1165|39.2666|12.8|0.11
matola|Matola||MZ|-25.9622|32.4589|12.8|0.11
quelimane|Quelimane||MZ|-17.8786|36.8883|12.8|0.11
dodoma|Dodoma||TZ|-6.163|35.7516|12.8|0.11
mwanza|Mwanza||TZ|-2.5164|32.9175|12.8|0.11
arusha|Arusha||TZ|-3.3869|36.683|12.8|0.11
mbeya|Mbeya||TZ|-8.9094|33.4608|12.8|0.11
zanzibar|Zanz\xEDbar|Zanzibar City|TZ|-6.1659|39.2026|12.8|0.11
mbarara|Mbarara||UG|-0.6072|30.6545|12.8|0.11
gulu|Gulu||UG|2.7746|32.299|12.8|0.11
jinja|Jinja||UG|0.4479|33.2026|12.8|0.11
kisumu|Kisumu||KE|-0.0917|34.768|12.8|0.11
nakuru|Nakuru||KE|-0.3031|36.08|12.8|0.11
eldoret|Eldoret||KE|0.5143|35.2698|12.8|0.11
thika|Thika||KE|-1.0332|37.0693|12.8|0.11
bujumbura|Buyumbura|Bujumbura|BI|-3.3614|29.3599|12.8|0.11
libreville2|Port-Gentil||GA|-0.7193|8.7815|12.8|0.11
malabo2|Bata||GQ|1.8639|9.7651|12.8|0.11
praia2|Mindelo||CV|16.89|-24.995|12.8|0.11
banjul2|Serekunda||GM|13.4383|-16.6792|12.8|0.11
bissau2|Bafat\xE1|Bafata|GW|12.1667|-14.6667|12.8|0.11
nouadhibou|Nuadib\xFA|Nouadhibou|MR|20.9343|-17.0347|12.8|0.11
sacramento|Sacramento||US|38.5816|-121.4944|12.8|0.11
sanjose_us|San Jos\xE9|San Jose|US|37.3387|-121.8853|12.8|0.11
sandiego2|Fresno||US|36.7378|-119.7871|12.8|0.11
tucson|Tucson||US|32.2226|-110.9747|12.8|0.11
albuquerque|Albuquerque||US|35.0844|-106.6504|12.8|0.11
elpaso|El Paso||US|31.7619|-106.485|12.8|0.11
oklahomacity|Oklahoma City||US|35.4676|-97.5164|12.8|0.11
tulsa|Tulsa||US|36.154|-95.9928|12.8|0.11
wichita|Wichita||US|37.6872|-97.3301|12.8|0.11
kansascity|Kansas City||US|39.0997|-94.5786|12.8|0.11
stlouis|San Luis|St. Louis|US|38.627|-90.1994|12.8|0.11
memphis|Memphis||US|35.1495|-90.049|12.8|0.11
nashville|Nashville||US|36.1627|-86.7816|12.8|0.11
louisville|Louisville||US|38.2527|-85.7585|12.8|0.11
indianapolis|Indian\xE1polis|Indianapolis|US|39.7684|-86.1581|12.8|0.11
columbus|Columbus||US|39.9612|-82.9988|12.8|0.11
cincinnati|Cincinnati||US|39.1031|-84.512|12.8|0.11
cleveland|Cleveland||US|41.4993|-81.6944|12.8|0.11
pittsburgh|Pittsburgh||US|40.4406|-79.9959|12.8|0.11
buffalo|Buffalo||US|42.8864|-78.8784|12.8|0.11
rochester|Rochester||US|43.1566|-77.6088|12.8|0.11
albany|Albany||US|42.6526|-73.7562|12.8|0.11
providence|Providence||US|41.824|-71.4128|12.8|0.11
hartford|Hartford||US|41.7658|-72.6734|12.8|0.11
newhaven|New Haven||US|41.3083|-72.9279|12.8|0.11
richmond|Richmond||US|37.5407|-77.436|12.8|0.11
norfolk|Norfolk||US|36.8508|-76.2859|12.8|0.11
charlotte|Charlotte||US|35.2271|-80.8431|12.8|0.11
raleigh|Raleigh||US|35.7796|-78.6382|12.8|0.11
greensboro|Greensboro||US|36.0726|-79.792|12.8|0.11
columbia|Columbia||US|34.0007|-81.0348|12.8|0.11
charleston|Charleston||US|32.7765|-79.9311|12.8|0.11
savannah|Savannah||US|32.0809|-81.0912|12.8|0.11
jacksonville|Jacksonville||US|30.3322|-81.6557|12.8|0.11
orlando|Orlando||US|28.5383|-81.3792|12.8|0.11
tampa|Tampa||US|27.9506|-82.4572|12.8|0.11
fortlauderdale|Fort Lauderdale||US|26.1224|-80.1373|12.8|0.11
westpalmbeach|West Palm Beach||US|26.7153|-80.0534|12.8|0.11
keywest|Cayo Hueso|Key West|US|24.5551|-81.78|12.8|0.11
neworleans|Nueva Orleans|New Orleans|US|29.9511|-90.0715|12.8|0.11
batonrouge|Baton Rouge||US|30.4515|-91.1546|12.8|0.11
littlerock|Little Rock||US|34.7465|-92.2896|12.8|0.11
jackson_ms|Jackson||US|32.2988|-90.1848|12.8|0.11
birmingham_us|Birmingham||US|33.5186|-86.8104|12.8|0.11
huntsville|Huntsville||US|34.7304|-86.5861|12.8|0.11
montgomery|Montgomery||US|32.3792|-86.3077|12.8|0.11
knoxville|Knoxville||US|35.9606|-83.9207|12.8|0.11
chattanooga|Chattanooga||US|35.0456|-85.3097|12.8|0.11
lexington|Lexington||US|38.0406|-84.5037|12.8|0.11
dayton|Dayton||US|39.7589|-84.1916|12.8|0.11
akron|Akron||US|41.0814|-81.519|12.8|0.11
grandrapids|Grand Rapids||US|42.9634|-85.6681|12.8|0.11
milwaukee|Milwaukee||US|43.0389|-87.9065|12.8|0.11
madison|Madison||US|43.0731|-89.4012|12.8|0.11
desmoines|Des Moines||US|41.5868|-93.625|12.8|0.11
omaha|Omaha||US|41.2565|-95.9345|12.8|0.11
lincoln|Lincoln||US|40.8136|-96.7026|12.8|0.11
siouxfalls|Sioux Falls||US|43.5499|-96.7003|12.8|0.11
fargo|Fargo||US|46.8772|-96.7898|12.8|0.11
bismarck|Bismarck||US|46.8083|-100.7837|12.8|0.11
billings|Billings||US|45.7833|-108.5007|12.8|0.11
boise|Boise||US|43.615|-116.2023|12.8|0.11
spokane|Spokane||US|47.6588|-117.426|12.8|0.11
tacoma|Tacoma||US|47.2529|-122.4443|12.8|0.11
eugene|Eugene||US|44.0521|-123.0868|12.8|0.11
salem_us|Salem||US|44.9429|-123.0351|12.8|0.11
reno|Reno||US|39.5296|-119.8138|12.8|0.11
saltlakecity|Salt Lake City||US|40.7608|-111.891|12.8|0.11
coloradosprings|Colorado Springs||US|38.8339|-104.8214|12.8|0.11
boulder|Boulder||US|40.015|-105.2705|12.8|0.11
flagstaff|Flagstaff||US|35.1982|-111.6513|12.8|0.11
santafe|Santa Fe||US|35.687|-105.9378|12.8|0.11
austin2|San Antonio||US|29.4241|-98.4936|12.8|0.11
damascus|Damasco|Damascus|SY|33.5138|36.2765|12.8|0.12
sanaa|San\xE1|Sanaa|YE|15.3694|44.191|12.8|0.12
erzurum|Erzurum||TR|39.9043|41.2679|13|0.1
lorca|Lorca||ES|37.6719|-1.6996|13.6|0.07
alcoy|Alcoy||ES|38.7058|-0.4739|13.8|0.06
elda|Elda||ES|38.4776|-0.7908|13.8|0.06
lalinea|La L\xEDnea de la Concepci\xF3n|La Linea de la Concepcion|ES|36.1613|-5.3481|13.8|0.06
mijas|Mijas||ES|36.5958|-4.6373|13.4|0.08
benalmadena|Benalm\xE1dena|Benalmadena|ES|36.5995|-4.5258|13.8|0.06
torremolinos|Torremolinos||ES|36.622|-4.4996|13.8|0.06
velezmalaga|V\xE9lez-M\xE1laga|Velez-Malaga|ES|36.7783|-4.1006|13.6|0.07
ronda|Ronda||ES|36.7421|-5.1666|13.8|0.06
antequera|Antequera||ES|37.0194|-4.5613|13.8|0.06
almunecar|Almu\xF1\xE9car|Almunecar|ES|36.7342|-3.6899|13.8|0.06
roquetas|Roquetas de Mar||ES|36.7643|-2.6152|13.6|0.07
elejido|El Ejido||ES|36.7759|-2.8147|13.6|0.07
nijar|N\xEDjar|Nijar|ES|36.9656|-2.207|13.8|0.06
adra|Adra||ES|36.7485|-3.0203|13.8|0.06
huercalovera|Hu\xE9rcal-Overa|Huercal-Overa|ES|37.3898|-1.9445|13.8|0.06
vera|Vera||ES|37.2487|-1.8695|13.8|0.06
mojacar|Moj\xE1car|Mojacar|ES|37.1396|-1.8513|13.8|0.06
garrucha|Garrucha||ES|37.1817|-1.8215|14|0.05
carboneras|Carboneras||ES|36.9969|-1.8964|13.8|0.06
santacruzlapalma|Santa Cruz de La Palma||ES|28.6837|-17.7646|13.8|0.06
losllanos|Los Llanos de Aridane||ES|28.6586|-17.9156|13.8|0.06
arona|Arona||ES|28.099|-16.6807|13.6|0.07
adeje|Adeje||ES|28.1214|-16.7258|13.6|0.07
granadilla|Granadilla de Abona||ES|28.1224|-16.577|13.8|0.06
laorotava|La Orotava||ES|28.3903|-16.5233|13.8|0.06
puertocruz|Puerto de la Cruz||ES|28.4164|-16.5442|13.8|0.06
losrealejos|Los Realejos||ES|28.3737|-16.5816|13.8|0.06
icod|Icod de los Vinos||ES|28.3676|-16.7194|13.8|0.06
telde|Telde||ES|27.9948|-15.4185|13.6|0.07
santalucia|Santa Luc\xEDa de Tirajana|Santa Lucia de Tirajana|ES|27.9106|-15.5396|13.8|0.06
sbt|San Bartolom\xE9 de Tirajana|San Bartolome de Tirajana|ES|27.9254|-15.5735|13.8|0.06
arucas|Arucas||ES|28.1185|-15.5233|13.8|0.06
ingenio|Ingenio||ES|27.9206|-15.4448|13.8|0.06
aguimes|Ag\xFCimes|Aguimes|ES|27.9064|-15.4468|13.8|0.06
mogan|Mog\xE1n|Mogan|ES|27.883|-15.7655|13.8|0.06
galdar|G\xE1ldar|Galdar|ES|28.1453|-15.6504|13.8|0.06
fortworth|Fort Worth||US|32.7555|-97.3308|12.8|0.11
corpuschristi|Corpus Christi||US|27.8006|-97.3964|12.8|0.11
lubbock|Lubbock||US|33.5779|-101.8552|12.8|0.11
amarillo|Amarillo||US|35.1982|-101.8313|12.8|0.11
midland|Midland||US|31.9973|-102.0779|12.8|0.11
laredo|Laredo||US|27.5306|-99.5068|12.8|0.11
mcallen|McAllen||US|26.2034|-98.23|12.8|0.11
brownsville|Brownsville||US|25.9303|-97.4842|12.8|0.11
galveston|Galveston||US|29.3013|-94.7977|12.8|0.11
victoria_ca|Victoria||CA|48.4284|-123.3656|12.8|0.11
kelowna|Kelowna||CA|49.888|-119.496|12.8|0.11
saskatoon|Saskatoon||CA|52.1332|-106.67|12.8|0.11
regina|Regina||CA|50.4452|-104.6189|12.8|0.11
halifax|Halifax||CA|44.6488|-63.5752|12.8|0.11
stjohns_ca|St. John's||CA|47.5615|-52.7126|12.8|0.11
fredericton|Fredericton||CA|45.9636|-66.6431|12.8|0.11
moncton|Moncton||CA|46.0878|-64.7782|12.8|0.11
charlottetown|Charlottetown||CA|46.2382|-63.1311|12.8|0.11
whitehorse|Whitehorse||CA|60.7212|-135.0568|12.8|0.11
yellowknife|Yellowknife||CA|62.454|-114.3718|12.8|0.11
iqaluit|Iqaluit||CA|63.7467|-68.517|12.8|0.11
hamilton_ca|Hamilton||CA|43.2557|-79.8711|12.8|0.11
kitchener|Kitchener||CA|43.4516|-80.4925|12.8|0.11
london_ca|London||CA|42.9849|-81.2453|12.8|0.11
windsor|Windsor||CA|42.3149|-83.0364|12.8|0.11
kingston_ca|Kingston||CA|44.2312|-76.486|12.8|0.11
sherbrooke|Sherbrooke||CA|45.4042|-71.8929|12.8|0.11
troisrivieres|Trois-Rivi\xE8res|Trois-Rivieres|CA|46.3432|-72.5421|12.8|0.11
saguenay|Saguenay||CA|48.428|-71.0685|12.8|0.11
gatineau|Gatineau||CA|45.4765|-75.7013|12.8|0.11
levis|L\xE9vis|Levis|CA|46.8033|-71.1779|12.8|0.11
longueuil|Longueuil||CA|45.5312|-73.5185|12.8|0.11
juarez|Ciudad Ju\xE1rez|Ciudad Juarez|MX|31.7386|-106.487|12.8|0.11
mexicali|Mexicali||MX|32.6245|-115.4523|12.8|0.11
culiacan|Culiac\xE1n|Culiacan|MX|24.7994|-107.3938|12.8|0.11
mazatlan|Mazatl\xE1n|Mazatlan|MX|23.2494|-106.4111|12.8|0.11
losmochis|Los Mochis||MX|25.7905|-108.9859|12.8|0.11
durango|Durango||MX|24.0277|-104.6532|12.8|0.11
zacatecas|Zacatecas||MX|22.7709|-102.5832|12.8|0.11
aguascalientes|Aguascalientes||MX|21.8853|-102.2916|12.8|0.11
morelia|Morelia||MX|19.706|-101.195|12.8|0.11
tuxtla|Tuxtla Guti\xE9rrez|Tuxtla Gutierrez|MX|16.7516|-93.1029|12.8|0.11
villahermosa|Villahermosa||MX|17.9895|-92.9475|12.8|0.11
campeche|Campeche||MX|19.8301|-90.5349|12.8|0.11
chetumal|Chetumal||MX|18.5001|-88.2961|12.8|0.11
playadelcarmen|Playa del Carmen||MX|20.6296|-87.0739|12.8|0.11
tulum|Tulum||MX|20.2114|-87.4654|12.8|0.11
cozumel|Cozumel||MX|20.4229|-86.9223|12.8|0.11
pachuca|Pachuca||MX|20.1011|-98.7591|12.8|0.11
cuernavaca|Cuernavaca||MX|18.9242|-99.2216|12.8|0.11
xalapa|Xalapa||MX|19.5438|-96.9102|12.8|0.11
oaxaca2|Puerto Vallarta||MX|20.6534|-105.2253|12.8|0.11
manzanillo|Manzanillo||MX|19.1138|-104.3386|12.8|0.11
ixtapa|Ixtapa-Zihuatanejo||MX|17.6384|-101.5517|12.8|0.11
huatulco|Huatulco||MX|15.7698|-96.1319|12.8|0.11
sanmiguel|San Miguel de Allende||MX|20.9153|-100.7439|12.8|0.11
guanajuato|Guanajuato||MX|21.019|-101.2574|12.8|0.11
granada_ni|Granada||NI|11.9344|-85.956|12.8|0.11
santaanasv|Santa Ana||SV|13.9942|-89.5597|12.8|0.11
sanmiguel_sv|San Miguel||SV|13.4833|-88.1833|12.8|0.11
tegucigalpa2|San Pedro Sula||HN|15.5042|-88.025|12.8|0.11
guatemala2|Antigua Guatemala||GT|14.5586|-90.7295|12.8|0.11
quetzaltenango2|Huehuetenango||GT|15.3197|-91.476|12.8|0.11
belmopan2|San Ignacio||BZ|17.1566|-89.069|12.8|0.11
panama2|Boquete||PA|8.78|-82.43|12.8|0.11
sanjose2|Heredia||CR|9.9985|-84.1199|12.8|0.11
alajuela|Alajuela||CR|10.0162|-84.2116|12.8|0.11
cartago_cr|Cartago||CR|9.8644|-83.9194|12.8|0.11
puntarenas|Puntarenas||CR|9.9763|-84.8384|12.8|0.11
nicoya|Nicoya||CR|10.1439|-85.4536|12.8|0.11
havana2|Trinidad||CU|21.8017|-79.984|12.8|0.11
cienfuegos|Cienfuegos||CU|22.1496|-80.4463|12.8|0.11
camaguey|Camag\xFCey|Camaguey|CU|21.3926|-77.9053|12.8|0.11
santiago_cu|Baracoa||CU|20.3467|-74.495|12.8|0.11
santodomingo2|La Romana||DO|18.4273|-68.9728|12.8|0.11
santiagodo|San Francisco de Macor\xEDs|San Francisco de Macoris|DO|19.3009|-70.2527|12.8|0.11
sanjuan2|Mayag\xFCez|Mayaguez|PR|18.2013|-67.1452|12.8|0.11
arecibo|Arecibo||PR|18.4725|-66.7157|12.8|0.11
kingston2|Ocho R\xEDos|Ocho Rios|JM|18.407|-77.1031|12.8|0.11
negril|Negril||JM|18.268|-78.3472|12.8|0.11
nassau2|Freeport||BS|26.5316|-78.6956|12.8|0.11
bridgetown2|Speightstown||BB|13.2513|-59.6419|12.8|0.11
castries2|Rodney Bay||LC|14.0786|-60.9496|12.8|0.11
stjohns2|English Harbour||AG|17.0089|-61.7667|12.8|0.11
cayenne2|Kourou||GF|5.1597|-52.6503|12.8|0.11
georgetown2|Linden||GY|5.997|-58.307|12.8|0.11
caracas2|Barcelona||VE|10.1362|-64.6861|12.8|0.11
merida_ve|M\xE9rida|Merida|VE|8.5897|-71.1561|12.8|0.11
sancristobal|San Crist\xF3bal|San Cristobal|VE|7.7669|-72.225|12.8|0.11
ciudadguayana|Ciudad Guayana||VE|8.322|-62.711|12.8|0.11
cumana|Cuman\xE1|Cumana|VE|10.4535|-64.1825|12.8|0.11
puntofijo|Punto Fijo||VE|11.709|-70.2064|12.8|0.11
maturin|Matur\xEDn|Maturin|VE|9.7457|-63.1832|12.8|0.11
bogota2|Villavicencio||CO|4.142|-73.6266|12.8|0.11
neiva|Neiva||CO|2.9273|-75.2819|12.8|0.11
pasto|Pasto||CO|1.2136|-77.2811|12.8|0.11
popayan|Popay\xE1n|Popayan|CO|2.4448|-76.6147|12.8|0.11
armenia_co|Armenia||CO|4.5339|-75.6811|12.8|0.11
monteria|Monter\xEDa|Monteria|CO|8.7479|-75.8814|12.8|0.11
sincelejo|Sincelejo||CO|9.3047|-75.3978|12.8|0.11
valledupar|Valledupar||CO|10.4631|-73.2532|12.8|0.11
riohacha|Riohacha||CO|11.5444|-72.9072|12.8|0.11
tunja|Tunja||CO|5.5353|-73.3678|12.8|0.11
cartagena2|San Andr\xE9s|San Andres|CO|12.5847|-81.7006|12.8|0.11
quito2|Manta||EC|-0.9677|-80.7089|12.8|0.11
portoviejo|Portoviejo||EC|-1.0546|-80.4544|12.8|0.11
machala|Machala||EC|-3.2581|-79.9554|12.8|0.11
riobamba|Riobamba||EC|-1.664|-78.6546|12.8|0.11
ibarra|Ibarra||EC|0.3392|-78.1223|12.8|0.11
esmeraldas|Esmeraldas||EC|0.9682|-79.6517|12.8|0.11
galapagos|Puerto Ayora||EC|-0.7392|-90.3035|12.8|0.11
lima2|Iquitos||PE|-3.7437|-73.2516|12.8|0.11
pucallpa|Pucallpa||PE|-8.3791|-74.5539|12.8|0.11
tacna|Tacna||PE|-18.0066|-70.2463|12.8|0.11
ica|Ica||PE|-14.0678|-75.7286|12.8|0.11
huancayo|Huancayo||PE|-12.0651|-75.2049|12.8|0.11
puno|Puno||PE|-15.8402|-70.0219|12.8|0.11
juliaca|Juliaca||PE|-15.4904|-70.1333|12.8|0.11
ayacucho|Ayacucho||PE|-13.1631|-74.2236|12.8|0.11
cajamarca|Cajamarca||PE|-7.1638|-78.5003|12.8|0.11
tarapoto|Tarapoto||PE|-6.4825|-76.3727|12.8|0.11
santiago2|La Serena||CL|-29.9027|-71.252|12.8|0.11
coquimbo|Coquimbo||CL|-29.9533|-71.3395|12.8|0.11
talca|Talca||CL|-35.4264|-71.6554|12.8|0.11
chillan|Chill\xE1n|Chillan|CL|-36.6066|-72.1034|12.8|0.11
losangeles_cl|Los \xC1ngeles|Los Angeles|CL|-37.4697|-72.3537|12.8|0.11
osorno|Osorno||CL|-40.5739|-73.1335|12.8|0.11
valdivia|Valdivia||CL|-39.8142|-73.2459|12.8|0.11
puntaarenas|Punta Arenas||CL|-53.1638|-70.9171|12.8|0.11
calama|Calama||CL|-22.4544|-68.9294|12.8|0.11
copiapo|Copiap\xF3|Copiapo|CL|-27.3668|-70.3323|12.8|0.11
arica|Arica||CL|-18.4783|-70.3126|12.8|0.11
iquique2|Alto Hospicio||CL|-20.2695|-70.1167|12.8|0.11
buenosaires2|Bah\xEDa Blanca|Bahia Blanca|AR|-38.7196|-62.2724|12.8|0.11
bariloche|Bariloche||AR|-41.1335|-71.3103|12.8|0.11
ushuaia|Ushuaia||AR|-54.8019|-68.303|12.8|0.11
comodoro|Comodoro Rivadavia||AR|-45.8641|-67.4966|12.8|0.11
puertomadryn|Puerto Madryn||AR|-42.7692|-65.0385|12.8|0.11
resistencia|Resistencia||AR|-27.4514|-58.9867|12.8|0.11
formosa|Formosa||AR|-26.1849|-58.1731|12.8|0.11
jujuy|San Salvador de Jujuy||AR|-24.1858|-65.2995|12.8|0.11
santiagodelestero|Santiago del Estero||AR|-27.7951|-64.2615|12.8|0.11
sanjuan_ar|San Juan||AR|-31.5375|-68.5364|12.8|0.11
sanluis_ar|San Luis||AR|-33.3017|-66.3378|12.8|0.11
catamarca|Catamarca||AR|-28.4696|-65.7852|12.8|0.11
larioja_ar|La Rioja||AR|-29.4131|-66.8558|12.8|0.11
riocuarto|R\xEDo Cuarto|Rio Cuarto|AR|-33.1232|-64.3493|12.8|0.11
parana_ar|Paran\xE1|Parana|AR|-31.7413|-60.5115|12.8|0.11
santafe_ar|Santa Fe||AR|-31.6333|-60.7|12.8|0.11
concordia|Concordia||AR|-31.3929|-58.0209|12.8|0.11
tandil|Tandil||AR|-37.3217|-59.1332|12.8|0.11
olavarria|Olavarr\xEDa|Olavarria|AR|-36.8927|-60.3225|12.8|0.11
junin|Jun\xEDn|Junin|AR|-34.5853|-60.9464|12.8|0.11
pergamino|Pergamino||AR|-33.8892|-60.5737|12.8|0.11
montevideo2|Maldonado||UY|-34.9082|-54.9575|12.8|0.11
colonia|Colonia del Sacramento||UY|-34.4627|-57.8408|12.8|0.11
paysandu|Paysand\xFA|Paysandu|UY|-32.3214|-58.0756|12.8|0.11
rivera|Rivera||UY|-30.9053|-55.5508|12.8|0.11
asuncion2|San Lorenzo||PY|-25.3397|-57.5089|12.8|0.11
luque|Luque||PY|-25.2672|-57.4876|12.8|0.11
capiata|Capiat\xE1|Capiata|PY|-25.357|-57.446|12.8|0.11
lambare|Lambar\xE9|Lambare|PY|-25.3469|-57.606|12.8|0.11
fernando|Fernando de la Mora||PY|-25.3233|-57.5354|12.8|0.11
lapaz2|Potos\xED|Potosi|BO|-19.5897|-65.7534|12.8|0.11
sucre2|Tarija||BO|-21.5355|-64.7296|12.8|0.11
oruro2|Trinidad||BO|-14.8333|-64.9|12.8|0.11
cobija|Cobija||BO|-11.0267|-68.7692|12.8|0.11
riberalta|Riberalta||BO|-10.9833|-66.1|12.8|0.11
saopaulo2|Campinas||BR|-22.9056|-47.0608|12.8|0.11
santos|Santos||BR|-23.9618|-46.3322|12.8|0.11
saojosedoscampos|S\xE3o Jos\xE9 dos Campos|Sao Jose dos Campos|BR|-23.2198|-45.8916|12.8|0.11
maua|Mau\xE1|Maua|BR|-23.6687|-46.4613|12.8|0.11
osasco|Osasco||BR|-23.5329|-46.7918|12.8|0.11
guarulhos|Guarulhos||BR|-23.4538|-46.5333|12.8|0.11
saobernardo|S\xE3o Bernardo do Campo|Sao Bernardo do Campo|BR|-23.6914|-46.555|12.8|0.11
santoandre|Santo Andr\xE9|Santo Andre|BR|-23.6639|-46.5383|12.8|0.11
novaiguacu|Nova Igua\xE7u|Nova Iguacu|BR|-22.7592|-43.4511|12.8|0.11
duquedecaxias|Duque de Caxias||BR|-22.7856|-43.3117|12.8|0.11
saogoncalo|S\xE3o Gon\xE7alo|Sao Goncalo|BR|-22.8268|-43.0634|12.8|0.11
belfordroxo|Belford Roxo||BR|-22.7642|-43.3994|12.8|0.11
campos|Campos dos Goytacazes||BR|-21.7545|-41.3244|12.8|0.11
petropolis|Petr\xF3polis|Petropolis|BR|-22.5112|-43.1779|12.8|0.11
voltaredonda|Volta Redonda||BR|-22.5231|-44.1042|12.8|0.11
macae|Maca\xE9|Macae|BR|-22.3708|-41.7869|12.8|0.11
cabofrio|Cabo Frio||BR|-22.8794|-42.0186|12.8|0.11
juizdefora|Juiz de Fora||BR|-21.7642|-43.3503|12.8|0.11
contagem|Contagem||BR|-19.9317|-44.0539|12.8|0.11
betim|Betim||BR|-19.9678|-44.1983|12.8|0.11
montesclaros|Montes Claros||BR|-16.7282|-43.8578|12.8|0.11
uberaba|Uberaba||BR|-19.7478|-47.9319|12.8|0.11
governadorvaladares|Governador Valadares||BR|-18.8505|-41.9495|12.8|0.11
ipatinga|Ipatinga||BR|-19.4683|-42.5367|12.8|0.11
vitoria_br|Vit\xF3ria|Vitoria|BR|-20.3155|-40.3128|12.8|0.11
vilavelha|Vila Velha||BR|-20.3297|-40.2925|12.8|0.11
serra_es|Serra||BR|-20.1211|-40.3072|12.8|0.11
londrina|Londrina||BR|-23.3045|-51.1696|12.8|0.11
maringa|Maring\xE1|Maringa|BR|-23.4205|-51.9331|12.8|0.11
pontagrossa|Ponta Grossa||BR|-25.0916|-50.1668|12.8|0.11
cascavel|Cascavel||BR|-24.9555|-53.4552|12.8|0.11
fozdoiguacu|Foz do Igua\xE7u|Foz do Iguacu|BR|-25.5163|-54.5854|12.8|0.11
joinville|Joinville||BR|-26.3044|-48.8456|12.8|0.11
blumenau|Blumenau||BR|-26.9194|-49.0661|12.8|0.11
saojose_sc|S\xE3o Jos\xE9|Sao Jose|BR|-27.6136|-48.6366|12.8|0.11
criciuma|Crici\xFAma|Criciuma|BR|-28.6775|-49.3699|12.8|0.11
caxiasdosul|Caxias do Sul||BR|-29.1678|-51.1794|12.8|0.11
pelotas|Pelotas||BR|-31.7719|-52.3425|12.8|0.11
canoas|Canoas||BR|-29.9178|-51.1836|12.8|0.11
santamaria|Santa Maria||BR|-29.6842|-53.8069|12.8|0.11
gravatai|Gravata\xED|Gravatai|BR|-29.9442|-50.9919|12.8|0.11
novohamburgo|Novo Hamburgo||BR|-29.6783|-51.1304|12.8|0.11
aparecida|Aparecida de Goi\xE2nia|Aparecida de Goiania|BR|-16.8233|-49.2439|12.8|0.11
anapolis|An\xE1polis|Anapolis|BR|-16.3281|-48.9534|12.8|0.11
rioverde|Rio Verde||BR|-17.7983|-50.9264|12.8|0.11
varzeagrande|V\xE1rzea Grande|Varzea Grande|BR|-15.6467|-56.1325|12.8|0.11
dourados|Dourados||BR|-22.2231|-54.812|12.8|0.11
araguaina|Aragua\xEDna|Araguaina|BR|-7.1922|-48.2042|12.8|0.11
portovelho|Porto Velho||BR|-8.7608|-63.8999|12.8|0.11
riobranco|Rio Branco||BR|-9.9754|-67.8249|12.8|0.11
macapa|Macap\xE1|Macapa|BR|0.0349|-51.0694|12.8|0.11
boavista|Boa Vista||BR|2.8235|-60.6758|12.8|0.11
santarem|Santar\xE9m|Santarem|BR|-2.4431|-54.7083|12.8|0.11
maraba|Marab\xE1|Maraba|BR|-5.3686|-49.1178|12.8|0.11
ananindeua|Ananindeua||BR|-1.3656|-48.3722|12.8|0.11
campinagrande|Campina Grande||BR|-7.2306|-35.8811|12.8|0.11
feiradesantana|Feira de Santana||BR|-12.2733|-38.9556|12.8|0.11
vitoriaconquista|Vit\xF3ria da Conquista|Vitoria da Conquista|BR|-14.8619|-40.8445|12.8|0.11
cama\xE7ari|Cama\xE7ari||BR|-12.6975|-38.3243|12.8|0.11
itabuna|Itabuna||BR|-14.7856|-39.2803|12.8|0.11
jaboatao|Jaboat\xE3o dos Guararapes|Jaboatao dos Guararapes|BR|-8.1128|-35.0149|12.8|0.11
olinda|Olinda||BR|-7.9994|-34.843|12.8|0.11
paulista|Paulista||BR|-7.9406|-34.8731|12.8|0.11
caruaru|Caruaru||BR|-8.2837|-35.9761|12.8|0.11
petrolina|Petrolina||BR|-9.3891|-40.503|12.8|0.11
caucaia|Caucaia||BR|-3.7361|-38.6531|12.8|0.11
juazeirodonorte|Juazeiro do Norte||BR|-7.2131|-39.3153|12.8|0.11
mossoro|Mossor\xF3|Mossoro|BR|-5.1875|-37.3441|12.8|0.11
parnamirim|Parnamirim||BR|-5.9156|-35.2628|12.8|0.11
imperatriz|Imperatriz||BR|-5.5264|-47.4917|12.8|0.11
saojosedoribamar|S\xE3o Jos\xE9 de Ribamar|Sao Jose de Ribamar|BR|-2.5619|-44.0553|12.8|0.11
timon|Timon||BR|-5.0942|-42.8361|12.8|0.11
parnaiba|Parna\xEDba|Parnaiba|BR|-2.9055|-41.7734|12.8|0.11
picos|Picos||BR|-7.0769|-41.4669|12.8|0.11
goyang|Goyang||KR|37.6584|126.832|12.4|0.16
yongin|Yongin||KR|37.2411|127.1776|12.4|0.16
ansan|Ansan||KR|37.3219|126.8309|12.6|0.14
namyangju|Namyangju||KR|37.636|127.2165|12.4|0.16
hwaseong|Hwaseong||KR|37.1996|126.8312|12.4|0.18
paju|Paju||KR|37.76|126.78|12.4|0.18
gimpo|Gimpo||KR|37.6152|126.7156|12.6|0.14
bucheon|Bucheon||KR|37.5034|126.766|12.8|0.11
jeonju|Jeonju||KR|35.8242|127.148|12.6|0.14
cheongju|Cheongju||KR|36.6424|127.489|12.6|0.14
cheonan|Cheonan||KR|36.8151|127.1139|12.6|0.14
pohang|Pohang||KR|36.019|129.3435|12.6|0.14
changwon|Changwon||KR|35.2279|128.6811|12.4|0.16
thane|Thane||IN|19.2183|72.9781|12.6|0.14
faridabad|Faridabad||IN|28.4089|77.3178|12.6|0.14
kalyan|Kalyan-Dombivli||IN|19.2403|73.1305|12.6|0.14
prayagraj|Prayagraj||IN|25.4358|81.8463|12.6|0.14
jabalpur|Jabalpur||IN|23.1815|79.9864|12.6|0.14
gwalior|Gwalior||IN|26.2183|78.1828|12.6|0.14
kota|Kota||IN|25.2138|75.8648|12.6|0.14
bareilly|Bareilly||IN|28.367|79.4304|12.6|0.14
aligarh|Aligarh||IN|27.88|78.088|12.8|0.11
moradabad|Moradabad||IN|28.8386|78.7733|12.8|0.11
solapur|Solapur||IN|17.6599|75.9064|12.6|0.14
gorakhpur|Gorakhpur||IN|26.7606|83.3732|12.6|0.14
dhanbad|Dhanbad||IN|23.7957|86.4304|12.6|0.14
aurangabad|Aurangabad||IN|19.8762|75.3433|12.6|0.14
srinagar|Srinagar||IN|34.0837|74.7973|12.6|0.14
tiruppur|Tiruppur||IN|11.1085|77.3411|12.6|0.14
guntur|Guntur||IN|16.3067|80.4365|12.6|0.14
pavia|Pav\xEDa|Pavia|IT|45.1847|9.1582|13|0.1
messina|Mesina|Messina|IT|38.1938|15.554|12.8|0.11
piacenza|Piacenza||IT|45.0526|9.7029|13|0.1
como|Como||IT|45.8081|9.0852|12.8|0.11
bergamo|B\xE9rgamo|Bergamo|IT|45.6983|9.6773|12.8|0.11
foggia|Foggia||IT|41.4622|15.5446|12.8|0.11
rimini|R\xEDmini|Rimini|IT|44.0594|12.5684|12.8|0.11
ferrara|Ferrara||IT|44.8381|11.6198|12.8|0.11
colmar|Colmar||FR|48.0794|7.3585|13|0.1
mulhouse|Mulhouse||FR|47.7508|7.3359|12.8|0.11
carcassonne|Carcasona|Carcassonne|FR|43.213|2.3491|13|0.1
evreux|\xC9vreux|Evreux|FR|49.027|1.1517|13|0.1
menton|Menton||FR|43.7745|7.4975|13|0.1
saintpierre-reunion|Saint-Pierre (Reuni\xF3n)|Saint-Pierre (Reunion)|RE|-21.3419|55.4781|12.8|0.11
bekasi|Bekasi||ID|-6.2349|106.9896|12.6|0.14
navimumbai|Navi Mumbai||IN|19.0368|73.0158|12.6|0.14
depok|Depok||ID|-6.4|106.8186|12.6|0.14
tangerang|Tangerang||ID|-6.1781|106.63|12.6|0.14
jiangmen|Jiangmen||CN|22.5833|113.0833|12.6|0.14
qingyuan|Qingyuan||CN|23.7|113.0333|12.6|0.14
tirunelveli|Tirunelveli||IN|8.7274|77.6838|12.6|0.14
tangerangdelsur|Tangerang del Sur|South Tangerang|ID|-6.2886|106.7179|12.6|0.14
neijiang|Neijiang||CN|29.5835|105.0622|12.6|0.14
zhuzhou|Zhuzhou||CN|27.8333|113.15|12.6|0.14
bogor|Bogor||ID|-6.5944|106.7892|12.6|0.14
esenyurt|Esenyurt||TR|41.027|28.6773|12.8|0.12
jalandhar|Jalandhar||IN|31.3256|75.5792|12.8|0.12
yibin|Yibin||CN|28.7593|104.6399|12.8|0.12
mirabhayandar|Mira-Bhayandar||IN|19.3016|72.8511|12.8|0.12
shahalam|Shah Alam||MY|3.0851|101.5328|12.8|0.12
sagamihara|Sagamihara||JP|35.5671|139.2417|12.8|0.12
mississauga|Mississauga||CA|43.5789|-79.6583|12.8|0.12
subangjaya|Subang Jaya||MY|3.0438|101.5806|12.8|0.12
puducherry|Puducherry||IN|11.9338|79.8298|12.8|0.12
brampton|Brampton||CA|43.6834|-79.7663|12.8|0.12
soacha|Soacha||CO|4.5794|-74.2168|12.8|0.12
bhilai|Bhilai||IN|21.2092|81.4285|12.8|0.12
cuttack|Cuttack||IN|20.465|85.8793|12.8|0.12
sangli|Sangli||IN|16.8544|74.5642|12.8|0.12
baltimore|Baltimore||US|39.2904|-76.6122|12.8|0.12
hachioji|Hachioji||JP|35.6558|139.3239|12.8|0.12
jammu|Jammu||IN|32.7353|74.8617|12.8|0.12
iskandarputeri|Iskandar Puteri||MY|1.3932|103.6232|12.8|0.12
surrey|Surrey||CA|49.1063|-122.8251|12.8|0.12
puentealto|Puente Alto||CL|-33.6117|-70.5758|12.8|0.12
bokaro|Bokaro||IN|23.6693|86.1516|12.8|0.12
nanded|Nanded||IN|19.1602|77.315|12.8|0.12
kolhapur|Kolhapur||IN|16.6956|74.2317|12.8|0.12
kuantan|Kuantan||MY|3.8077|103.326|12.8|0.12
nellore|Nellore||IN|14.4499|79.987|12.8|0.12
sungaipetani|Sungai Petani||MY|5.647|100.4877|12.8|0.12
kalaburagi|Kalaburagi||IN|17.3358|76.8376|12.8|0.12
ajmer|Ajmer||IN|26.4521|74.6387|12.8|0.12
pasirgudang|Pasir Gudang||MY|1.462|103.9053|12.8|0.12
gimhae|Gimhae||KR|35.2342|128.8811|12.8|0.12
himeji|Himeji||JP|34.8167|134.7|12.8|0.12
erode|Erode||IN|11.3428|77.7274|12.8|0.12
utsunomiya|Utsunomiya||JP|36.5667|139.8833|12.8|0.12
loni|Loni||IN|28.7514|77.2902|12.8|0.12
siliguri|Siliguri||IN|26.71|88.4285|12.8|0.12
ujjain|Ujjain||IN|23.1824|75.7764|12.8|0.12
matsuyama|Matsuyama||JP|33.8392|132.7657|12.8|0.12
tuenmun|Tuen Mun||HK|22.3917|113.9716|12.8|0.12
asansol|Asansol||IN|23.6833|86.9833|12.8|0.12
ruiru|Ruiru||KE|-1.1466|36.9609|12.8|0.11
kurashiki|Kurashiki||JP|34.5833|133.7667|12.8|0.11
bhatpara|Bhatpara||IN|22.8664|88.4011|12.8|0.11
uijeongbu|Uijeongbu||KR|37.7415|127.0474|12.8|0.11
oita|Oita||JP|33.2333|131.6|12.8|0.11
longbeach|Long Beach||US|33.767|-118.1892|12.8|0.11
mesa|Mesa||US|33.4223|-111.8226|12.8|0.11
sib|Sib|Seeb|OM|23.6703|58.1891|12.8|0.11
fukuyama|Fukuyama||JP|34.4833|133.3667|12.8|0.11
virginiabeach|Virginia Beach||US|36.8529|-75.978|12.8|0.11
fujisawa|Fujisawa||JP|35.3493|139.4767|12.8|0.11
kashiwa|Kashiwa||JP|35.8622|139.9773|12.8|0.11
machida|Machida||JP|35.5403|139.4508|12.8|0.11
toyota|Toyota||JP|35.0833|137.15|12.8|0.11
takamatsu|Takamatsu||JP|34.3333|134.05|12.8|0.11
toyama|Toyama||JP|36.7|137.2167|12.8|0.11
yokosuka|Yokosuka||JP|35.2836|139.6672|12.8|0.11
nagasaki|Nagasaki||JP|32.75|129.8833|12.8|0.11
hirakata|Hirakata||JP|34.8135|135.6491|12.8|0.11
gumi|Gumi||KR|36.1136|128.336|12.8|0.11
gifu|Gifu||JP|35.4229|136.7604|12.8|0.11
sejong|Sejong||KR|36.5924|127.2922|12.8|0.11
samutprakan|Samut Prakan||TH|13.5976|100.5972|12.8|0.11
arlington|Arlington (Texas)||US|32.7357|-97.1081|12.8|0.11
okazaki|Okazaki||JP|34.95|137.1667|12.8|0.11
ichinomiya|Ichinomiya||JP|35.3|136.8|12.8|0.11
toyohashi|Toyohashi||JP|34.7667|137.3833|12.8|0.11
takasaki|Takasaki||JP|36.3333|139.0167|12.8|0.11
seremban|Seremban||MY|2.7297|101.9381|12.8|0.11
nagano|Nagano||JP|36.65|138.1833|12.8|0.11
itaquaquecetuba|Itaquaquecetuba||BR|-23.4861|-46.3483|12.8|0.11
pyeongtaek|Pyeongtaek||KR|36.9947|127.0889|12.8|0.11
alanya|Alanya||TR|36.5438|31.9998|12.8|0.11
keelung|Keelung||TW|25.1309|121.7409|12.8|0.11
manukau|Manukau||NZ|-36.9928|174.8799|12.8|0.11
yangsan|Yangsan||KR|35.342|129.0336|12.8|0.11
iwaki|Iwaki||JP|37.05|140.8833|12.8|0.11
kawagoe|Kawagoe||JP|35.9086|139.4853|12.8|0.11
anaheim|Anaheim||US|33.8353|-117.9145|12.8|0.11
costacentral|Costa Central|Central Coast|AU|-33.4298|151.3714|12.8|0.11
avadi|Avadi||IN|13.1147|80.1098|12.8|0.11
logan|Logan|Logan City|AU|-27.6392|153.1094|12.8|0.11
tokorozawa|Tokorozawa||JP|35.7992|139.469|12.8|0.11
markham|Markham||CA|43.8668|-79.2663|12.8|0.11
wonju|Wonju||KR|37.3514|127.9453|12.8|0.11
kochi-jp|Kochi||JP|33.55|133.5333|12.8|0.11
koriyama|Koriyama||JP|37.4|140.3833|12.8|0.11
mogidascruzes|Mogi das Cruzes||BR|-23.5228|-46.1883|12.8|0.11
kikuyu|Kikuyu||KE|-1.2463|36.6629|12.8|0.11
vaughan|Vaughan||CA|43.8361|-79.4983|12.8|0.11
marnelavallee|Marne-la-Vall\xE9e||FR|48.8358|2.6424|12.8|0.11
naha|Naha||JP|26.213|127.6785|12.8|0.11
nuevocairo|Nuevo Cairo|New Cairo|EG|30.03|31.47|12.8|0.11
akita|Akita||JP|39.7167|140.1167|12.8|0.11
jinju|Jinju||KR|35.1928|128.0847|12.8|0.11
iksan|Iksan||KR|35.9439|126.9544|12.8|0.11
yokkaichi|Yokkaichi||JP|34.9667|136.6167|12.8|0.11
akashi|Akashi||JP|34.6552|135.0069|12.8|0.11
kurume|Kurume||JP|33.3167|130.5167|12.8|0.11
aomori|Aomori||JP|40.8167|140.7333|12.8|0.11
barasat|Barasat||IN|22.7215|88.482|12.8|0.11
fukushima|Fukushima||JP|37.75|140.4667|12.8|0.11
kariega|Kariega||ZA|-33.7556|25.4007|12.8|0.11
henderson|Henderson (Nevada)||US|36.0397|-114.9819|12.8|0.11
chuncheon|Chuncheon||KR|37.883|127.7289|12.8|0.11
plano|Plano||US|33.0198|-96.6989|12.8|0.11
gebze|Gebze||TR|40.8028|29.4307|12.8|0.11
sumare|Sumar\xE9|Sumare|BR|-22.8219|-47.2669|12.8|0.11
suncheon|Suncheon||KR|34.9505|127.4878|12.8|0.11
hakodate|Hakodate||JP|41.7758|140.7367|12.8|0.11
tsu|Tsu||JP|34.7333|136.5167|12.8|0.11
kakogawa|Kakogawa||JP|34.7694|134.829|12.8|0.11
mito|Mito||JP|36.35|140.45|12.8|0.11
yeosu|Yeosu||KR|34.7606|127.6621|12.8|0.11
mokpo|Mokpo||KR|34.8128|126.3918|12.8|0.11
tokushima|Tokushima||JP|34.0667|134.5667|12.8|0.11
gunsan|Gunsan||KR|35.9786|126.7114|12.8|0.11
wolverhampton|Wolverhampton||GB|52.5855|-2.123|12.8|0.11
chiayi|Chiayi||TW|23.4792|120.4489|12.8|0.11
fuchu|Fuch\u016B|Fuchu|JP|35.6745|139.4822|12.8|0.11
fukui|Fukui||JP|36.0644|136.2226|12.8|0.11
monchengladbach|M\xF6nchengladbach|Moenchengladbach|DE|51.1854|6.4417|12.8|0.11
chandler|Chandler||US|33.3062|-111.8413|12.8|0.11
hiratsuka|Hiratsuka||JP|35.3278|139.3373|12.8|0.11
stokeontrent|Stoke-on-Trent||GB|53.0042|-2.1854|12.8|0.11
durham|Durham (Carolina del Norte)|Durham (North Carolina)|US|35.994|-78.8986|12.8|0.11
irvine|Irvine||US|33.6695|-117.8231|12.8|0.11
indaiatuba|Indaiatuba||BR|-23.0884|-47.2119|12.8|0.11
cotia|Cotia||BR|-23.6039|-46.9192|12.8|0.11
maracanau|Maracana\xFA|Maracanau|BR|-3.8767|-38.6256|12.8|0.11
saintdenis|Saint-Denis (Reuni\xF3n)|Saint-Denis (Reunion)|RE|-20.8823|55.4504|13.0|0.09
mamoudzou|Mamoudzou||YT|-12.7823|45.2288|13.2|0.08
sainthelier|Saint Helier (Jersey)||JE|49.188|-2.1049|13.2|0.08
douglas|Douglas (Isla de Man)|Douglas (Isle of Man)|IM|54.15|-4.4833|13.2|0.08
roseau|Roseau||DM|15.3017|-61.3881|13.2|0.08
saintpeterport|Saint Peter Port (Guernsey)||GG|49.4598|-2.5353|13.2|0.08
avarua|Avarua||CK|-21.2075|-159.7755|13.2|0.08
torshavn|T\xF3rshavn|Torshavn|FO|62.0097|-6.7716|13.2|0.08
basseterre-gp|Basse-Terre||GP|15.9971|-61.7321|13.2|0.08
mariehamn|Mariehamn||AX|60.0973|19.9348|13.2|0.08
hamilton|Hamilton (Bermudas)|Hamilton (Bermuda)|BM|32.2949|-64.783|13.2|0.08`,F=V.split(`
`).map(a=>{let[e,o,t,r,i,s,n,l]=a.split("|");return K(e,o,t||o,r,Number(i),Number(s),Number(n),Number(l))}),la={photonMinIntervalMs:350,overpassMinIntervalMs:4e3,liveFeedMinIntervalMs:8e3};var pa=(a,e=document)=>Array.from(e.querySelectorAll(a));function H(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Z(a,e,o){return Math.min(o,Math.max(e,a))}function da(a,e=300){let o,t=(...r)=>{clearTimeout(o),o=setTimeout(()=>a(...r),e)};return t.cancel=()=>clearTimeout(o),t}function ca(a,e=200){let o=0,t=null;return(...r)=>{let i=Date.now(),s=e-(i-o);s<=0?(clearTimeout(t),t=null,o=i,a(...r)):t||(t=setTimeout(()=>{o=Date.now(),t=null,a(...r)},s))}}function J(a,e){let t=u=>u*Math.PI/180,r=t(e[1]-a[1]),i=t(e[0]-a[0]),s=t(a[1]),n=t(e[1]),l=Math.sin(r/2)**2+Math.cos(s)*Math.cos(n)*Math.sin(i/2)**2;return 2*6371e3*Math.asin(Math.sqrt(l))}function Y(a,e){let o=i=>i*Math.PI/180,t=Math.sin(o(e[0]-a[0]))*Math.cos(o(e[1])),r=Math.cos(o(a[1]))*Math.sin(o(e[1]))-Math.sin(o(a[1]))*Math.cos(o(e[1]))*Math.cos(o(e[0]-a[0]));return Math.atan2(t,r)*180/Math.PI}function ba(a,e){return(Y(a,e)+360)%360}var x=new Map;function G(a,e,o){if(typeof indexedDB>"u")return Promise.resolve(null);let t=`${a}@${e}`;if(x.has(t))return x.get(t);let r=new Promise(i=>{let s=indexedDB.open(a,e);s.onupgradeneeded=()=>{try{o&&o(s.result)}catch{}},s.onsuccess=()=>i(s.result),s.onerror=()=>i(null)});return x.set(t,r),r}function ha(a){let e=[],o="",t=!1;for(let r=0;r<a.length;r+=1){let i=a[r];t?i==='"'?a[r+1]==='"'?(o+='"',r+=1):t=!1:o+=i:i==='"'?t=!0:i===","?(e.push(o),o=""):o+=i}return e.push(o),e}function ma(a,e){return(e-a+540)%360-180}function ga(a,e){let o=1/0;for(let t=0;t<e.length-1;t+=1)o=Math.min(o,_(a,e[t],e[t+1]));return e.length===1&&(o=J(a,e[0])),o}function _(a,e,o){let t=(e[1]+o[1])/2*(Math.PI/180),r=Math.cos(t)*111320,i=110540,s=(e[0]-a[0])*r,n=(e[1]-a[1])*i,l=(o[0]-a[0])*r,u=(o[1]-a[1])*i,b=l-s,p=u-n,v=b*b+p*p,m=v?-(s*b+n*p)/v:0;m=Z(m,0,1);let g=s+m*b,L=n+m*p;return Math.hypot(g,L)}function q(a,e=5){let o=[],t=0,r=0,i=0,s=Math.pow(10,e);for(;t<a.length;){let n,l=0,u=0;do n=a.charCodeAt(t++)-63,u|=(n&31)<<l,l+=5;while(n>=32);let b=u&1?~(u>>1):u>>1;r+=b,l=0,u=0;do n=a.charCodeAt(t++)-63,u|=(n&31)<<l,l+=5;while(n>=32);let p=u&1?~(u>>1):u>>1;i+=p,o.push([i/s,r/s])}return o}function Ca(a){return a?Array.isArray(a)?a:a.points?q(a.points,a.precision||7):a.coordinates?a.coordinates.map(e=>[e[0],e[1]]):[]:[]}function W(a){let e=0,o=String(a||"x");for(let r=0;r<o.length;r+=1)e=(e*31+o.charCodeAt(r))%360;return`hsl(${(e*7+195)%360} 82% 58%)`}function fa(a){let o=W(a).match(/hsl\((\d+) (\d+)% (\d+)%\)/);return o?X(Number(o[1]),Number(o[2]),Number(o[3])):"#38bdf8"}function X(a,e,o){e/=100,o/=100;let t=n=>(n+a/30)%12,r=e*Math.min(o,1-o),i=n=>o-r*Math.max(-1,Math.min(t(n)-3,Math.min(9-t(n),1))),s=n=>Math.round(255*n).toString(16).padStart(2,"0");return`#${s(i(0))}${s(i(8))}${s(i(4))}`}function Ta(a,e="es"){if(!a)return"\u2013";let o=a instanceof Date?a:new Date(a);return Number.isNaN(o.getTime())?"\u2013":o.toLocaleTimeString(e==="en"?"en-GB":"es-ES",{hour:"2-digit",minute:"2-digit"})}function va(a,e="es"){return a?new Date(a).toLocaleString(e==="en"?"en-GB":"es-ES",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"\u2013"}function Sa(a,e="es"){let o=Math.max(0,Math.round(Number.isFinite(a)?a:0)),t=Math.round(o/60);if(t<60)return`${t} min`;let r=Math.floor(t/60),i=t%60;return i?`${r} h ${i} min`:`${r} h`}function Ma(a,e="es"){let o=Math.max(0,Number.isFinite(a)?a:0);return o<950?`${Math.round(o/10)*10} m`:`${(o/1e3).toFixed(o<1e4?1:0)} km`}function ya(a,e="es"){if(!a)return"\u2013";let o=Math.max(0,Math.round((Date.now()-a)/1e3));return o<45?e==="en"?"now":"ahora":o<3600?`${Math.round(o/60)} min`:`${Math.round(o/3600)} h`}function ka(a="id"){return`${a}-${Math.random().toString(36).slice(2,9)}${Date.now().toString(36).slice(-3)}`}function Ra(){return navigator.onLine!==!1}function Aa(a=30){try{let e=window.Android,t=(Array.isArray(a)?a:[a]).map(r=>Math.max(0,Math.round(Number(r)||0)));e&&e.vibratePattern?e.vibratePattern(t.join(",")):e&&e.vibrate?e.vibrate(t[0]||30):navigator.vibrate&&navigator.vibrate(a)}catch{}}function Ba(a,e="info",o=2e3){let t=document.getElementById("toasts");t||(t=document.createElement("div"),t.id="toasts",document.body.appendChild(t));let r=document.createElement("div");r.className=`toast toast-${e}`,r.innerHTML=`<span class="toast-dot"></span><span>${H(a)}</span>`,t.appendChild(r),requestAnimationFrame(()=>r.classList.add("show"));let i=Math.min(2e3,Math.max(900,Number(o)||2e3)),s=setTimeout(()=>{r.classList.remove("show"),setTimeout(()=>r.remove(),300)},i);for(r._timer=s;t.children.length>3;)t.firstElementChild.remove()}function Pa(a,e=20,o=""){let t=P[a]||P.dot;return`<svg class="icon ${o}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`}function Na(a,e=34){let o=P[a]||P.arrowUp;return`<svg class="icon maneuver-icon" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${o}</svg>`}var P={ticket:'<path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2.5 2.5 0 0 0 0 5v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2.5 2.5 0 0 0 0-5Z"/><path d="M13 5v2M13 11v2M13 17v2"/>',qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v.01M14 21v.01M18 18h3v3h-3z"/>',map:'<path d="M9 3 3 5v16l6-2 6 2 6-2V3l-6 2-6-2Z"/><path d="M9 3v16M15 5v16"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h6a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h7"/>',star:'<path d="m12 3 2.8 5.9 6.2.8-4.6 4.4 1.2 6.4L12 17.6 6.4 20.5l1.2-6.4L3 9.7l6.2-.8L12 3Z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.6-4 4.3-6 8-6s6.4 2 8 6"/>',locate:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="8"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',chevronRight:'<path d="m9 6 6 6-6 6"/>',chevronLeft:'<path d="m15 6-6 6 6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronUp:'<path d="m6 15 6-6 6 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M8 17v2M16 17v2M8 8h8"/>',tram:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M9 21l3-4 3 4M9 7h6"/>',metro:'<circle cx="12" cy="12" r="9"/><path d="M7 16V8l5 6 5-6v8"/>',rail:'<rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 20l3-4 3 4M8 7h8"/>',ferry:'<path d="M4 14h16l-2 5H6l-2-5Z"/><path d="M7 14V8h10v6M12 4v4"/>',walk:'<circle cx="13" cy="4" r="2"/><path d="m11 21 2-6-2-3 1-4 3 3 3 1M9 21l3-6M7 12l3-3"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h4l3-6M6 17l3-5h6M14 7h3"/>',car:'<path d="M5 16V9l2-4h10l2 4v7"/><path d="M3 16h18v3H3v-3ZM7 19v2M17 19v2"/>',trolleybus:'<rect x="4" y="7" width="16" height="10" rx="3"/><path d="M4 13h16M8 17v2M16 17v2M9 7 6 3M15 7l3-4M4 3h16"/>',monorail:'<rect x="5" y="4" width="14" height="12" rx="3"/><path d="M5 11h14M12 16v5M8 21h8"/>',cable:'<path d="M3 5l18-2M12 4v4"/><rect x="7" y="8" width="10" height="9" rx="2"/><path d="M7 12h10"/>',funicular:'<path d="M3 20 21 5"/><rect x="8" y="8" width="9" height="8" rx="2" transform="rotate(-38 12.5 12)"/>',coach:'<rect x="3" y="5" width="18" height="12" rx="3"/><path d="M3 12h18M7 17v2M17 17v2M7 9h10"/>',minibus:'<rect x="5" y="6" width="14" height="11" rx="3"/><path d="M5 12h14M8 17v2M16 17v2"/>',taxi:'<path d="M5 16V9l2-4h10l2 4v7"/><path d="M3 16h18v3H3v-3ZM7 19v2M17 19v2"/><rect x="9" y="2" width="6" height="3" rx="1"/>',bikeshare:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h4l3-6M6 17l3-5h6M14 7h3"/><circle cx="12" cy="5" r="2"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',arrowUp:'<path d="M12 20V5M6 11l6-6 6 6"/>',arrowRight:'<path d="M4 12h16M14 6l6 6-6 6"/>',arrowLeft:'<path d="M20 12H4M10 6l-6 6 6 6"/>',turnLeft:'<path d="M17 21V11a4 4 0 0 0-4-4H6"/><path d="m10 3-4 4 4 4"/>',turnRight:'<path d="M7 21V11a4 4 0 0 1 4-4h7"/><path d="m14 3 4 4-4 4"/>',uturn:'<path d="M7 21V9a5 5 0 0 1 10 0v7"/><path d="m13 12 4 4 4-4"/>',slightLeft:'<path d="M16 21c0-6-1.5-9.5-6-13"/><path d="m4 11 6-3-1 6.5"/>',slightRight:'<path d="M8 21c0-6 1.5-9.5 6-13"/><path d="m20 11-6-3 1 6.5"/>',sharpLeft:'<path d="M19 21V13L8 5"/><path d="m13 2-5 3 3 5"/>',sharpRight:'<path d="M5 21V13l11-8"/><path d="m11 2 5 3-3 5"/>',roundabout:'<path d="M18.5 9a7.5 7.5 0 1 0 2 5.5"/><path d="M21 3v6h-6"/>',roundaboutCcw:'<path d="M5.5 9a7.5 7.5 0 1 1-2 5.5"/><path d="M3 3v6h6"/>',merge:'<path d="M6 21v-5a5 5 0 0 1 3-4.6L12 9"/><path d="M18 21V9"/><path d="m7 7 5-4 5 4"/>',depart:'<circle cx="12" cy="19.5" r="2.2" fill="currentColor" stroke="none"/><path d="M12 16V5"/><path d="m7 10 5-5 5 5"/>',boardArrow:'<path d="M12 15V4"/><path d="m7 9 5-5 5 5"/><path d="M4 20h16"/>',alightArrow:'<path d="M12 3v11"/><path d="m7 9 5 5 5-5"/><path d="M4 20h16"/>',nav:'<path d="M3 11 21 3l-8 18-2-8-8-2Z"/>',alert:'<path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',refresh:'<path d="M20 8A8 8 0 0 0 5 6L3 8M3 16a8 8 0 0 0 15 2l2-2"/><path d="M3 4v4h4M21 20v-4h-4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.4 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.4-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z"/>',shield:'<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',download:'<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',trash:'<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>',logout:'<path d="M15 4h4v16h-4M11 8l4 4-4 4M15 12H4"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M3 3l18 18M10.6 6.2A10 10 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3 3.6M6.5 7.5A17 17 0 0 0 2 12s3.5 6 10 6a10 10 0 0 0 4-.8"/>',home:'<path d="m3 11 9-8 9 8"/><path d="M6 10v10h12V10"/>',work:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',sparkles:'<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z"/><path d="m18 15 .9 2.1 2.1.9-2.1.9L18 21l-.9-2.1-2.1-.9 2.1-.9L18 15Z"/>',dot:'<circle cx="12" cy="12" r="3"/>',expand:'<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M21 16v5h-5"/>',share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.6 6.8-4.2M8.6 13.4l6.8 4.2"/>',wifiOff:'<path d="m2 2 20 20M8.5 16.5a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 3.5-2.2M15.5 10.7a10 10 0 0 1 3.5 2.2M2.5 9.5a15 15 0 0 1 4-2.3M17.5 7.2a15 15 0 0 1 4 2.3M12 20h.01"/>',flag:'<path d="M5 21V4M5 4h11l-1.5 4L16 12H5"/>',swap:'<path d="M7 4v13M4 14l3 3 3-3M17 20V7M14 10l3-3 3 3"/>',filter:'<path d="M3 5h18l-7 8v6l-4-2v-4L3 5Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',thermometer:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z"/><path d="M12 9v6"/>',gauge:'<path d="M4 15a8 8 0 1 1 16 0"/><path d="M12 15l4.2-4.2"/><circle cx="12" cy="15" r="1.4"/>',auto:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>',check:'<path d="m5 12 4.5 4.5L19 7"/>',volume:'<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',volumeOff:'<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="m17 9 5 6M22 9l-5 6"/>',vibrate:'<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4 8v8M2 10v4M20 8v8M22 10v4"/>',bell:'<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',bellOff:'<path d="M18 9a6 6 0 0 0-9.3-5.1M6 9c0 5-2 6-2 6h13"/><path d="M10 20a2 2 0 0 0 4 0M3 3l18 18"/>',pin:'<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',flag2:'<path d="M5 21V4h9l-1 3 1 3H5M14 4h5l-1 3 1 3h-5"/>',transfer:'<path d="M4 7h13l-3-3M20 17H7l3 3"/>',facebook:'<path d="M14.6 8.4h2.3V5.6h-2.4c-2.2 0-3.5 1.3-3.5 3.4v1.7H8.6v2.9h2.4V21h3.2v-7.4h2.3l.4-2.9h-2.7V9.2c0-.5.2-.8.9-.8Z" fill="currentColor" stroke="none"/>',instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none"/>',tiktok:'<path d="M14.5 3.5c.4 2 1.7 3.3 3.8 3.5v2.6a6.4 6.4 0 0 1-3.7-1.3v5.4a5.4 5.4 0 1 1-5.4-5.4c.3 0 .7 0 1 .1v2.7a2.7 2.7 0 1 0 1.9 2.6V3.5h2.4Z" fill="currentColor" stroke="none"/>',x:'<path d="M4 3.5h4.2l4.4 6 5-6H20l-6.5 7.8L20.6 21h-4.2l-4.8-6.5L6 21H3.4l6.9-8.3L4 3.5Z" fill="currentColor" stroke="none"/>',threads:'<path d="M12.6 21c-4.6 0-7.6-3-7.6-8.8C5 6.3 8.1 3 12.4 3c3.6 0 6 1.8 6.9 4.8l-2 .6C16.6 6.4 14.9 5 12.5 5 9.4 5 7.2 7.5 7.2 12.2c0 4.7 2.1 6.9 5.4 6.9 2.3 0 3.7-1.2 3.7-2.7 0-1.3-1-2.2-2.8-2.2-1.9 0-3.2 1-3.2 2.4 0 1 .8 1.7 1.9 1.7.8 0 1.5-.4 1.7-1.1l1.9.5c-.5 1.5-1.9 2.5-3.7 2.5-2.2 0-3.9-1.4-3.9-3.4 0-2.5 2.2-4.3 5.3-4.3 2.9 0 4.8 1.6 4.8 4 0 .4 0 .8-.1 1.1 1 .6 1.5 1.5 1.5 2.6 0 2.4-2.2 4.3-5.7 4.3Z" fill="currentColor" stroke="none"/>',link:'<path d="M10 13a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7L11 6.3"/><path d="M14 11a4 4 0 0 0-5.7 0L5.7 13.6a4 4 0 0 0 5.7 5.7l1.6-1.6"/>',busStop:'<rect x="6" y="3" width="12" height="12" rx="2"/><path d="M6 9h12M9 15v3M15 15v3"/>',plane:'<path d="M12 2c1.4 2 1.4 5.6 1.4 7.6l7 4.4v2l-7-2v4.6l2.6 1.8v1.6L12 21l-4 1v-1.6L10.6 18v-4.6l-7 2v-2l7-4.4C10.6 7.6 10.6 4 12 2Z"/>',flight:'<path d="M12 2c1.4 2 1.4 5.6 1.4 7.6l7 4.4v2l-7-2v4.6l2.6 1.8v1.6L12 21l-4 1v-1.6L10.6 18v-4.6l-7 2v-2l7-4.4C10.6 7.6 10.6 4 12 2Z"/>',ship:'<path d="M4 15h16l-2 5H6l-2-5Z"/><path d="M7 15V9h10v6M12 5v4"/>',cube:'<path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z"/><path d="M3 7l9 5 9-5M12 12v10"/>',key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l3 3"/>',arrowDown:'<path d="M12 4v16M6 14l6 6 6-6"/>'};var h=new Map,$="tl-cache",k="responses",D=null,U=()=>(D||(D=G($,1,a=>{a.objectStoreNames.contains(k)||a.createObjectStore(k)})),D);function Da(a,e){let o=h.get(a);return o?Date.now()-o.at<e?o.value:(h.delete(a),null):null}function Q(a,e){if(h.delete(a),h.set(a,{at:Date.now(),value:e}),h.size>600){let o=Date.now();for(let[t,r]of h){if(h.size<=600)break;o-r.at>24*3600*1e3&&h.delete(t)}for(;h.size>600;)h.delete(h.keys().next().value)}}async function aa(a){try{let e=await U();return e?await new Promise(o=>{let r=e.transaction(k,"readonly").objectStore(k).get(a);r.onsuccess=()=>o(r.result||null),r.onerror=()=>o(null)}):null}catch{return null}}async function ea(a,e){try{let o=await U();if(!o)return;o.transaction(k,"readwrite").objectStore(k).put(e,a)}catch{}}var N="";function oa(){if(N)return N;try{let a=typeof window<"u"?window.Android:null,e=a&&a.proxyToken?String(a.proxyToken()||""):"";e&&(N=e)}catch{}return N}function I(a){if(S.localProxy&&/^https?:/.test(a)){let e=oa();return`${S.localProxy}${encodeURIComponent(a)}`+(e?`&t=${encodeURIComponent(e)}`:"")}return a}var E=new Map;function M(a,e={}){let o=e.method||"GET";if(o!=="GET"||e.signal||e.validators||e.onValidators||e.body!=null)return z(a,e);let t=`${o} ${a}|${JSON.stringify(e.headers||{})}|${e.as||"json"}`,r=E.get(t);if(r)return r;let i=z(a,e).finally(()=>{E.get(t)===i&&E.delete(t)});return E.set(t,i),i}async function z(a,e={}){let{as:o="json",timeout:t=22e3,headers:r={},cacheMs:i=0,useProxy:s=!0,retries:n=1,signal:l,method:u="GET",body:b,validators:p=null,onValidators:v=null}=e,m="";if(b!=null){let d=typeof b=="string"?b:JSON.stringify(b);if(d.length<=400)m=d;else{let f=2166136261;for(let R=0;R<d.length;R+=1)f^=d.charCodeAt(R),f=Math.imul(f,16777619);m=`#${(f>>>0).toString(36)}:${d.length}`}}let g=`${u} ${a}${m?`|${m}`:""}`,L=Date.now();if(i&&h.has(g)){let d=h.get(g);if(L-d.at<i)return d.value;h.delete(g)}let j=s?I(a):a,B;for(let d=0;d<=n;d+=1){let f=new AbortController,R=setTimeout(()=>f.abort(),t),O=()=>f.abort();l&&l.addEventListener("abort",O,{once:!0});try{let C={...r};p&&p.etag&&(C["If-None-Match"]=p.etag),p&&p.lastModified&&(C["If-Modified-Since"]=p.lastModified);let c=await fetch(j,{method:u,headers:C,body:b,signal:f.signal,cache:"no-store"});if(v)try{v({etag:c.headers.get("etag")||p&&p.etag||"",lastModified:c.headers.get("last-modified")||p&&p.lastModified||""})}catch{}if(c.status===304&&p)return null;if(!c.ok){let y=new Error(`HTTP ${c.status}`);y.status=c.status;let A=c.headers.get("retry-after");if(A){let w=Number(A);y.retryAfterMs=Number.isFinite(w)?w*1e3:Math.max(0,Date.parse(A)-Date.now())}throw y}let T;return o==="json"?T=await c.json():o==="text"||o==="xml"?T=await c.text():T=await c.arrayBuffer(),i&&(Q(g,T),i>6e4&&ea(g,{at:Date.now(),value:o==="buffer"?null:T})),T}catch(C){if(B=C,l&&l.aborted)throw C;let c=C&&C.status,T=!(c>=400&&c<500&&c!==429);if(d<n&&T){let y=(c===429||c===503)&&C.retryAfterMs?Math.min(C.retryAfterMs,3e4):500*(d+1);await new Promise(A=>setTimeout(A,y+Math.random()*250))}else if(d<n)break}finally{clearTimeout(R),l&&l.removeEventListener("abort",O)}}if(o!=="buffer"){let d=await aa(g);if(d&&d.value)return d.value}throw new Error(`${B&&B.message?B.message:"network"} \xB7 ${a}`)}async function Oa(a,e,o={}){let t=typeof e=="string"?e:JSON.stringify(e),r=o.headers||{},i=r["Content-Type"]||"application/json";if(S.localProxy){let s=`${I(a)}&method=POST&ct=${encodeURIComponent(i)}&body=${encodeURIComponent(t)}`;return M(s,{as:"json",timeout:o.timeout||2e4,retries:0})}return M(a,{as:"json",method:"POST",headers:{...r,"Content-Type":i},body:t,timeout:o.timeout||2e4,retries:0,useProxy:!1})}function wa(a,e={}){return M(a,{...e,as:"json"})}function Ga(a,e={}){return M(a,{...e,as:"text"})}function za(a,e={}){return M(a,{...e,as:"buffer",retries:e.retries??0})}async function Ua(a,{timeout:e=4e4,minElements:o=0}={}){let t=[S.overpass,...S.overpassMirrors||[]],r=[...new Set(t.filter(Boolean))],i=null;for(let s of r)try{if(S.localProxy){let l=await M(`${s}?data=${encodeURIComponent(a)}`,{headers:{"User-Agent":"Rutivo/1.4 (open-source transit app)"},timeout:e,cacheMs:3e5,retries:0});if(o&&(!Array.isArray(l&&l.elements)||l.elements.length<o)){i=new Error("overpass sin resultados");continue}return l}let n=await M(s,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded","User-Agent":"Rutivo/1.4 (open-source transit app)"},body:`data=${encodeURIComponent(a)}`,timeout:e,cacheMs:300*1e3,retries:0,useProxy:!1});if(o&&(!Array.isArray(n&&n.elements)||n.elements.length<o)){i=new Error("overpass sin resultados");continue}return n}catch(n){i=n}throw i||new Error("overpass")}function Ia(a,e){let o=0,t=0,r=Promise.resolve();return function(s){t+=1,e&&e(t);let n=r.then(async()=>{let l=Math.max(0,a-(Date.now()-o));l&&await new Promise(u=>setTimeout(u,l)),o=Date.now();try{return await s()}finally{t-=1,e&&e(t)}});return r=n.catch(()=>{}),n}}export{ta as a,ra as b,ia as c,S as d,na as e,sa as f,F as g,la as h,pa as i,H as j,da as k,ca as l,J as m,ba as n,G as o,ha as p,ma as q,ga as r,q as s,Ca as t,fa as u,Ta as v,va as w,Sa as x,Ma as y,ya as z,ka as A,Ra as B,Aa as C,Ba as D,Pa as E,Na as F,Da as G,Q as H,M as I,Oa as J,wa as K,Ga as L,za as M,Ua as N,Ia as O};

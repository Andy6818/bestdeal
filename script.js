const cartBtn = document.getElementById("cart-btn");

const showHideCartSpan = document.getElementById("show-hide-cart");

const cartContainer = document.getElementById("cart-container");


let isCartShowing = false;

cartBtn.addEventListener("click", () => {
  isCartShowing = !isCartShowing;
  showHideCartSpan.textContent = isCartShowing ? "Hide" : "Show";
  cartContainer.style.display = isCartShowing ? "block" : "none";
});


// 1. Sample Product Data
    const products = [
      { id: 1, name: "usb cable for iphone item:#0001", available:"available", description: "(6pack x $1.75each)", price: 10.50, img: "image/3.jpg" },

      { id: 2, name: "Cable for iphone / samsung item:#0002", available: "assort color: black, red, blue,sirver",description: "(6pack x $2.75each)", price: 16.50, img: "image/008.jpg" },

      { id: 3, name: "type-c to iphone item#0003", available: "available", description: "(6pack x $1.75each)",price: 10.50, img: "image/026.jpg" },

      { id: 4, name: "usb to type-c cable for iphone / samsung item:#0004",available: "available", description: "(6pack x $1.75each)",price: 10.50, img: "image/036.jpg" },


       { id: 5, name: "car holder item:#0005",available: "available",description: "(6pack x $3.50each)", price: 21.00, img: "image/37.jpg" },


      { id: 6, name: "headphone for samsung / iphone item:#0006",available: "assort color: black,white", description: "(6pack x $2.75each)",price: 16.50, img: "image/043.jpg" },

      { id: 7, name: "3-in-1 car holder item:#0007", available: "available", description: "(1pack x $6.50each)",price: 6.50, img: "image/92.jpg" },

      { id: 8, name: "bicycle holder item:#0008",available: "available",description: "(1pack x $5.75each)", price: 5.75, img: "image/105.jpg" },
      
      { id: 9, name: "usb to iphone cable for iphone item:#0009",available: "available", description: "(6pack x $1.75each)",price: 10.50, img: "image/108.jpg" },

      { id: 10, name: "10ft type-c to type-c for iphone / samsung item:#0010",available: "assort color: black, red, blue,sirver",description: "(6pack x $2.00each)", price: 12.00, img: "image/121.jpg" },

      { id: 11, name: "2-in-1 usb to iphone item:#0011",available: "available",description: "(6pack x $2.75each)", price: 16.50, img: "image/122.jpg" },

      { id: 12, name: "type-c to iphone item:#0012",available: "available",description: "(6pack x $1.75each)", price: 10.00, img: "image/125.jpg" },


       { id: 13, name: "usb to micro-usb cable(old styles)item:#0013", available: "available",description: "(6pack x $1.75each)",price: 10.50, img: "image/126.jpg" },

      { id: 14, name: "usb to iphone item:#0014", available: "assort color: black, red, blue,sirver", description: "(6pack x $2.75each)",price: 16.50, img: "image/131.jpg" },

      { id: 15, name: "type-c to iphone item:#0015",available: "assort color: black, red, blue,sirver", description: "(6pack x $2.75each)",price: 16.50, img: "image/145.jpg" },

      { id: 16, name: "powerbank for iphone / samsung item:#0016",available: "available",description: "(1pack x $12.00each)", price: 12.00, img: "image/151.jpg" },
      
      { id: 17, name: "2-in-1 car charger for samsung item:#0017", available: "available",description: "(6pack x $3.50each)",price: 21.00, img: "image/221.jpg" },

      { id: 18, name: "car holder item:#0018",available: "available",description: "(6pack x $3.50each)", price: 21.00, img: "image/305.jpg" },

      { id: 19, name: "10ft usb to type-c item:#0019",available: "assort color: black, red, blue,sirver",description: "(6pack x $2.00each)", price: 12.00, img: "image/629.jpg" },

      { id: 20, name: "phone stand item:#0020", available: "available",description: "(6pack x $2.75each)",price: 16.50, img: "image/655.jpg" },
      
      { id: 21, name: "10ft usb to iphone cable item:#0021",available: "assort color: black, red, blue,sirver", description: "(6pack x $2.00each)",price: 12.00, img: "image/703.jpg" },

      { id: 22, name: "phone holder(magnet)item:#0022",available: "available", description: "(6pack x $2.75each)",price: 16.50, img: "image/708.jpg" },


  { id: 23, name: "stand for phone item:#0023",available: "available" , description: "(1pack x $3.5each)", price: 3.5, img: "image/730.jpg" },


     { id: 24, name: "Car charger / car FM Player 18 item:#0024", available: "available", description: "(1pack x $5.75each)", price: 5.75, img: "image/755.jpg" },     

   
      
      
      { id: 25, name: "type-c to type-c cable for iphone / samsung item:#0025",available: "available", description: "(6pack x $1.75each)", price: 10.50, img: "image/942.jpg" },

      { id: 26, name: "usb to type-c for samsung / iphone item:#0026", available: "assort color: black, red, blue,sirver" ,description: "(6pack x $2.75)", price: 16.50, img: "image/2945.jpg" },

      { id: 27, name: "type-c to type-c for iphone / samsung item:#0027",available: "assort color: black, red, blue,sirver", description: "(6pack x $2.75)", price: 16.50, img: "image/3221.jpg" },

      { id: 28, name: "usb to iphone cable  item:#0028",available: "assort color: black, red, blue,sirver", description: "(6pack x $2.75)",  price: 16.50, img: "image/3304.jpg" },
      
      { id: 29, name: "type-c to iphone item:#0029",available: "assort color: black, red, blue,sirver", description: "(6pack x $2.75)",  price:16.50 , img: "image/3317.jpg" },

      { id: 30, name: "type-c to iphone item:#0030",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/3448.jpg" },

      { id: 31, name: "stand for ipad item#0031", available: "available", description: "(1pack x $13.75)", price: 13.75, img: "image/3613.jpg" },

      { id: 32, name: "stand for phone item:#0032", available: "available", description: "(6pack x $2.75)", price: 16.50, img: "image/3626.jpg" },
      
      { id: 33, name: "stand for phohne item:#0033", available: "available", description: "(6pack x $2.75)", price: 16.50, img: "image/3719.jpg" },

      { id: 34, name: "car phone holder item:#0034",available: "available", description: "(1pack x $5.75)",  price: 5.75, img: "image/3743.jpg" },

      { id: 35, name: "car phone holder item:#0035", available: "available", description: "(1pack x $5.50)", price: 5.50, img: "image/3841.jpg" },

      { id: 36, name: "car phone holder item:#0036", available: "available", description: "(1pack x $5.50)", price: 5.50, img: "image/3852.jpg" },
      
      { id: 37, name: "bicycle phone holder item:#0037",available: "available", description: "(1pack x $5.75)",  price: 5.75, img: "image/3910.jpg" },

      { id: 38, name: "car phone holder item:#0038",available: "available", description: "(1pack x $4.50)",  price: 4.50, img: "image/4002.jpg" },

      { id: 39, name: "stand for phone item:#0039", available: "available", description: "(1pack x $3.75)", price: 3.75, img: "image/4015.jpg" },

      { id: 40, name: "car phone holder item:#0040",available: "available", description: "(1pack x $5.75)",  price: 5.75, img: "image/4927.jpg" },
      
      { id: 41, name: "car phone holder item:#0041",available: "available", description: "(1pack x $2.75)",  price: 2.75, img: "image/60940.jpg" },

      { id: 42, name: "car phone holder item:#0042",available: "available", description: "(1pack x $4.75)",  price: 4.75, img: "image/61001.jpg" },

      { id: 43, name: "Car ipad holder item:#0043", available: "available", description: "(1pack x $6.75)", price: 6.75, img: "image/61035.jpg" },

      { id: 44, name: "car phone holder(magnet) item:#0044", available: "available", description: "(1pack x $5.75)", price: 5.75, img: "image/61058.jpg" },
      
      { id: 45, name: "aux adapter headphone item:#0045",available: "closeout deal", description: "(6pack x $1.50)",  price: 9.00, img: "image/61206.jpg" },

      { id: 46, name: "aux adapter headphone item:#0046",available: "closeout deal", description: "(6pack x $1.50)",  price: 9.00, img: "image/61258.jpg" },

      { id: 47, name: "aux adapter headphone item:#0047", available: "closeout deal", description: "(6pack x $1.75)", price: 10.50, img: "image/61610.jpg" },
      
      { id: 48, name: "aux adapter headphone item:#0048",available: "closeout deal", description: "(6pack x $1.75)",  price: 10.50, img: "image/61646.jpg" },

      { id: 49, name: "aux adapter headphone for iphone5/6, ipad, item:#0049",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/61737.jpg" },

      { id: 50, name: "type-c headphone for samsung /iphone item:#0050", available: "available", description: "(6pack x $2.75)", price: 16.50, img: "image/83655.jpg" },

      { id: 51, name: "type-c headphone for iphone / samsung item:#0051",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/83746.jpg" },
      
      { id: 52, name: "Cable for iphone/samsung32 item:#0052", available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/83810.jpg" },

      { id: 53, name: "Cable for iphone33 item:#0053",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/83852.jpg" },

      { id: 54, name: "Car charger34 item:#0054",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/83925.jpg" },

      { id: 55, name: "Cable for samsung/iphone35 item:#0055",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/83942.jpg" },
      
      { id: 56, name: "Cable for iphone/samsung36 item:#0056",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/85612.jpg" },

      { id: 57, name: "Cable for iphone37 item:#0057",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/90012.jpg" },

      { id: 58, name: "Car charger38 item:#0058",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/90210.jpg" },

      { id: 59, name: "Cable for samsung/iphon39e item:#0059",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/161455.jpg" },

       { id: 60, name: "Cable for samsung/iphone35 item:#0060",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/20261211015459.jpg" },
      
      { id: 61, name: "Cable for iphone/samsung36 item:#0061",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/20261211015808.jpg" },

      { id: 62, name: "Cable for iphone37 item:#0062",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/20261211020044.jpg" },

      { id: 63, name: "Car charger38 item:#0063",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/20261211020509.jpg" },

      { id: 64, name: "Cable for samsung/iphon39e item:#0064",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/52563679109175484.jpg" },
      
      { id: 65, name: "Cable for iphone25 item:#0065",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/61563333493934674.jpg" },

      { id: 66, name: "Car charger26 item:#0066",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/84191708755414562.jpg" },

      { id: 67, name: "Cable for samsung/iphone27 item:#0067",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/92481208257628188.jpg" },
      
      { id: 68, name: "Cable for iphone/samsung28 item:#0068",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/116561031549947765.jpg" },

      { id: 69, name: "Cable for iphone29 item:#0069",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/135213148648749621.jpg" },

      { id: 70, name: "Car charger30 item:#0070",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/228684572861224948.jpg" },

      { id: 71, name: "Cable for samsung/iphone31 item:#0071",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/228721672197811303.jpg" },
      
      { id: 72, name: "Cable for iphone/samsung32 item:#0072",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/332157990790598148.jpg" },

      { id: 73, name: "Cable for iphone33 item:#0073",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/457127086646792947.jpg" },

      { id: 74, name: "Car charger34 item:#0074", available: "available", description: "(6pack x $2.75)",price: 2.75, img: "image/477365945971819599.jpg" },

      { id: 75, name: "Cable for samsung/iphone35 item:#0075",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/489481706763026631.jpg" },
      
      { id: 76, name: "Cable for iphone/samsung36 item:#0076",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/516348569439060579.jpg" },

      { id: 77, name: "Cable for iphone37 item:#0077",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/538699412069421816.jpg" },

      { id: 78, name: "Car charger38 item:#0078",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/548138901269441236.jpg" },

      { id: 79, name: "Cable for samsung/iphon39e item:#0079",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/612527160976303556.jpg" },

      
       { id: 81, name: "Cable for samsung/iphone35 item:#0080",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/612645259954560356.jpg" },
      
      { id: 82, name: "Cable for iphone/samsung36 item:#0081",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/615080506491404062.jpg" },

      { id: 83, name: "Cable for iphone37 item:#0083",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/643790331897706916.jpg" },

      { id: 84, name: "Car charger38 item:#0084",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/657249286470942757.jpg" },

      { id: 85, name: "Cable for samsung/iphon39e item:#0085",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/676991999928315748.jpg" },
      
      { id: 86, name: "Cable for iphone25 item:#0086",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/682534779329802860.jpg" },

      { id: 87, name: "Car charger26 item:#0087",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/694031776488681348.jpg" },

      { id: 88, name: "Cable for samsung/iphone27 item:#0088",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/700918598865540423.jpg" },
      
      { id: 89, name: "Cable for iphone/samsung28 item:#0089",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/713129823745568880.jpg" },

      { id: 90, name: "Cable for iphone29 item:#0090",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/729691531661959807.jpg" },

      { id: 91, name: "Car charger30 item:#0091",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/737525619831699159.jpg" },

      { id: 92, name: "Cable for samsung/iphone31 item:#0092",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/737642027021983287.jpg" },
      
      { id: 93, name: "Cable for iphone/samsung32 item:#0093",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/752870950520643393.jpg" },

      { id: 94, name: "Cable for iphone33 item:#0094",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/766963916393292994.jpg" },

      { id: 95, name: "Car charger34 item:#0095", available: "available", description: "(6pack x $2.75)",price: 2.75, img: "image/768007915190635867.jpg" },

      { id: 96, name: "Cable for samsung/iphone35 item:#0096",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/774859840914899219.jpg" },
      
      { id: 97, name: "Cable for iphone/samsung36 item:#0097",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/777605558751964230.jpg" },

      { id: 98, name: "Cable for iphone37 item:#0098",available: "available", description: "(6pack x $2.75)", price: 1.75, img: "image/792979392688950469.jpg" },

      { id: 99, name: "Car charger38 item:#0099", available: "available", description: "(6pack x $2.75)",price: 2.75, img: "image/797752377017717926.jpg" },

      { id: 100, name: "Cable for samsung/iphon39e item:#0100",available: "available", description: "(6pack x $2.75)", price: 2.75, img: "image/819429340465253643.jpg" },

      { id: 101, name: "Cable for iphone/samsung32 item:#0101", price: 2.75, img: "image/5115.jpg" },

      { id: 102, name: "Cable for iphone33 item:#0102", price: 1.75, img: "image/5136.jpg" },

      { id: 103, name: "Car charger34 item:#0103", price: 2.75, img: "image/5145.jpg" },

      { id: 104, name: "Cable for samsung/iphone35 item:#0104", price: 2.75, img: "image/5224.jpg" },
      
      { id: 105, name: "Cable for iphone/samsung36 item:#0105", price: 2.75, img: "image/5831.jpg" },

      { id: 106, name: "Cable for iphone37 item:#0105", price: 1.75, img: "image/33641.jpg" },

      { id: 107, name: "Car charger38 item:#0106", price: 2.75, img: "image/33641.jpg" },

      { id: 108, name: "Car charger38 item:#0107", price: 2.75, img: "image/40225.jpg" },

     { id: 109, name: "Car charger38 item:#0108", price: 2.75, img: "image/40855.jpg" },
     
      { id: 110, name: "Car charger30 item:#0109", price: 2.75, img: "image/55551.jpg" },

      { id: 111, name: "Cable for samsung/iphone31 item:#0110", price: 2.75, img: "image/55552 (2).jpg" },
      
      { id: 112, name: "Cable for iphone/samsung32 item:#0112", price: 2.75, img: "image/55552.JPG" },

      { id: 113, name: "Cable for iphone33 item:#0113", price: 1.75, img: "image/55553.jpg" },

      { id: 114, name: "Car charger34 item:#0115", price: 2.75, img: "image/55554.jpg" },

      { id: 115, name: "Cable for samsung/iphone35 item:#0116", price: 2.75, img: "image/55555.jpg" },
      
      { id: 116, name: "Cable for iphone/samsung36 item:#0117", price: 2.75, img: "image/55556.jpg" },

      { id: 117, name: "Cable for iphone37 item:#0118", price: 1.75, img: "image/55557.jpg" },

      { id:118, name: "Car charger38 item:#0119", price: 2.75, img: "image/55558.jpg" },

      { id: 119, name: "Cable for samsung/iphon39e item:#0120", price: 2.75, img: "image/55559.jpg" },

       { id: 120, name: "Cable for samsung/iphone35 item:#0121", price: 2.75, img: "image/55560.jpg" },
      
      { id: 121, name: "Cable for iphone/samsung36 item:#0122", price: 2.75, img: "image/60912.jpg" },

      { id: 122, name: "Cable for iphone37 item:#0123", price: 1.75, img: "image/60940.jpg" },

      { id: 123, name: "Car charger38 item:#0124", price: 2.75, img: "image/61001.jpg" },

      { id: 124, name: "Cable for samsung/iphon39e item:#0125", price: 2.75, img: "image/61035.jpg" },
      
      { id: 125, name: "Cable for iphone25 item:#0126", price: 1.75, img: "image/61058.jpg" },

      { id: 126, name: "Car charger26 item:#0127", price: 2.75, img: "image/61147.jpg" },

      { id: 127, name: "Cable for samsung/iphone27 item:#0128", price: 2.75, img: "image/61206.jpg" },
      
      { id: 128, name: "Cable for iphone/samsung28 item:#0129", price: 2.75, img: "image/61230.jpg" },

      { id: 129, name: "Cable for iphone29 item:#0130", price: 1.75, img: "image/61258.jpg" },

      { id: 130, name: "Car charger30 item:#0132", price: 2.75, img: "image/2406.jpg" },

      { id: 131, name: "Cable for samsung/iphone31 item:#0133", price: 2.75, img: "image/61349.jpg" },
      
      { id: 132, name: "Cable for iphone/samsung32 item:#0134", price: 2.75, img: "image/61408.jpg" },

      { id: 133, name: "Cable for iphone33 item:#0135", price: 1.75, img: "image/61518.jpg" },

      { id: 134, name: "Car charger34 item:#0136", price: 2.75, img: "image/61547.jpg" },

      { id: 135, name: "Cable for samsung/iphone35 item:#0137", price: 2.75, img: "image/61610.jpg" },
      
      { id: 136, name: "Cable for iphone/samsung36 item:#0138", price: 2.75, img: "image/61646.jpg" },

      { id: 137, name: "Cable for iphone37 item:#0139", price: 1.75, img: "image/61704.jpg" },

      { id: 138, name: "Car charger38 item:#0140", price: 2.75, img: "image/61737.jpg" },

      { id: 139, name: "Cable for samsung/iphon39e item:#0141", price: 2.75, img: "image/61843.jpg" },

      
       { id: 140, name: "Cable for samsung/iphone35 item:#0142", price: 2.75, img: "image/83553.jpg" },
      
      { id: 141, name: "Cable for iphone/samsung36 item:#0143", price: 2.75, img: "image/83616.jpg" },

      { id: 142, name: "Cable for iphone37 item:#0145", price: 1.75, img: "image/83634.jpg" },

      { id: 143, name: "Car charger38item:#0146", price: 2.75, img: "image/83655.jpg" },

      { id: 144, name: "Cable for samsung/iphon39eitem:#0147", price: 2.75, img: "image/83717.jpg" },
      
      { id: 145, name: "Cable for iphone25item:#0148", price: 1.75, img: "image/83732.jpg" },

      { id: 146, name: "Car charger26item:#0149", price: 2.75, img: "image/83746.jpg" },

      { id: 147, name: "Cable for samsung/iphone27item:#0150", price: 2.75, img: "image/83810.jpg" },
      
      { id: 148, name: "Cable for iphone/samsung28item:#0151", price: 2.75, img: "image/83830.jpg" },

      { id: 149, name: "Cable for iphone29item:#0152", price: 1.75, img: "image/83852.jpg" },

      { id: 150, name: "Car charger30item:#0152", price: 2.75, img: "image/3743.jpg" },

      { id: 151, name: "Cable for samsung/iphone31item:#0153", price: 2.75, img: "image/83925.jpg" },
      
      { id: 152, name: "Cable for iphone/samsung32item:#0154", price: 2.75, img: "image/3852.jpg" },

      { id: 153, name: "Cable for iphone33item:#0155", price: 1.75, img: "image/83942.jpg" },

      { id: 154, name: "Car charger34item:#0156", price: 2.75, img: "image/4002.jpg" },

      { id: 155, name: "Cable for samsung/iphone35item:#0157", price: 2.75, img: "image/84002.jpg" },
      
      { id: 156, name: "Cable for iphone/samsung36item:#0158", price: 2.75, img: "image/4106.jpg" },

      { id: 157, name: "Cable for iphone37item:#0159", price: 1.75, img: "image/84018.jpg" },

      { id: 158, name: "Car charger38item:#0160", price: 2.75, img: "image/5055.jpg" },

      { id: 159, name: "Cable for samsung/iphon39eitem:#0161", price: 2.75, img: "image/84046.jpg" },

      { id: 160, name: "Cable for iphone/samsung32item:#0162", price: 2.75, img: "image/84108.jpg" },

      { id: 161, name: "Cable for iphone33item:#0163", price: 1.75, img: "image/84211.jpg" },

      { id: 162, name: "Car charger34item:#0164", price: 2.75, img: "image/84336.jpg" },

      { id: 163, name: "Cable for samsung/iphone35item:#0165", price: 2.75, img: "image/84354.jpg" },
      
      { id: 164, name: "Cable for iphone/samsung36item:#0166", price: 2.75, img: "image/84442.jpg" },

      { id: 165, name: "Cable for iphone37item:#0167", price: 1.75, img: "image/84501.jpg" },

      { id: 166, name: "Car charger38item:#0168", price: 2.75, img: "image/84535.jpg" },

      { id: 167, name: "Car charger38item:#0169", price: 2.75, img: "image/84551.jpg" },

     { id: 168, name: "Car charger38item:#0170", price: 2.75, img: "image/84707.jpg" },

       { id: 169, name: "Cable for iphone29item:#0171", price: 1.75, img: "image/84755.jpg" },

      { id: 170, name: "Car charger30item:#0172", price: 2.75, img: "image/84815.jpg" },

      { id: 171, name: "Cable for samsung/iphone31item:#0173", price: 2.75, img: "image/85128.jpg" },
      
      { id: 172, name: "Cable for iphone/samsung32item:#0174", price: 2.75, img: "image/85310.jpg" },

      { id: 173, name: "Cable for iphone33item:#0175", price: 1.75, img: "image/85612.jpg" },

      { id: 174, name: "Car charger34item:#0176", price: 2.75, img: "image/85702.jpg" },

      { id: 175, name: "Cable for samsung/iphone35item:#0177", price: 2.75, img: "image/85735.jpg" },
      
      { id: 176, name: "Cable for iphone/samsung36item:#0178", price: 2.75, img: "image/85926.jpg" },

      { id: 177, name: "Cable for iphone37item:#0179", price: 1.75, img: "image/90012.jpg" },

      { id: 178, name: "Car charger38item:#0180", price: 2.75, img: "image/90210.jpg" },

      { id: 179, name: "Cable for samsung/iphon39e item:#0181", price: 2.75, img: "image/91003.jpg" },

      
       { id: 180, name: "Cable for samsung/iphone35 item:#0182", price: 2.75, img: "image/161455.jpg" },
      
      { id: 181, name: "Cable for iphone/samsung36 item:#0183", price: 2.75, img: "image/7270.jpg" },

      { id: 182, name: "Cable for iphone37 item:#0184", price: 1.75, img: "image/7271.jpg" },

      { id: 183, name: "Car charger38 item:#0185", price: 2.75, img: "image/7272.jpg" },

      { id: 184, name: "Cable for samsung/iphon39e item:#0186", price: 2.75, img: "image/7273.jpg" },
      
      { id: 185, name: "Cable for iphone25item:#0187", price: 1.75, img: "image/7274.jpg" },

      { id: 186, name: "Car charger26item:#0188", price: 2.75, img: "image/7275.jpg" },

      { id: 187, name: "Cable for samsung/iphone27item:#0189", price: 2.75, img: "image/7276.jpg" },
      
      { id: 188, name: "Cable for iphone/samsung28item:#0190", price: 2.75, img: "image/7277.jpg" },

      { id: 189, name: "Cable for iphone29item:#0191", price: 1.75, img: "image/7278.jpg" },

      { id: 170, name: "Car charger30item:#0192", price: 2.75, img: "image/7279.jpg" },

      { id: 171, name: "Cable for samsung/iphone31item:#0193", price: 2.75, img: "image/7280.jpg" },
      
      { id: 172, name: "Cable for iphone/samsung32item:#0194", price: 2.75, img: "image/7281.jpg" },

      { id: 173, name: "Cable for iphone33item:#0195", price: 1.75, img: "image/7282.jpg" },

      { id: 174, name: "Car charger34item:#0196", price: 2.75, img: "image/7283.jpg" },

      { id: 175, name: "Cable for samsung/iphone35item:#0197", price: 2.75, img: "image/7284.jpg" },
      
      { id: 176, name: "Cable for iphone/samsung36item:#0198", price: 2.75, img: "image/7285.jpg" },

      { id: 177, name: "Cable for iphone37item:#0199", price: 1.75, img: "image/7286.jpg" },

      { id: 178, name: "Car charger38item:#0200", price: 2.75, img: "image/7287.jpg" },

      { id: 179, name: "Cable for samsung/iphon39eitem:#0201", price: 2.75, img: "image/7288.jpg" },

      { id: 180, name: "Cable for iphone/samsung32item:#0202", price: 2.75, img: "image/84108.jpg" },

      { id: 181, name: "Cable for iphone33item:#0203", price: 1.75, img: "image/7289.jpg" },

      { id: 182, name: "Car charger34item:#0204", price: 2.75, img: "image/IMG_7290.jpg" },

      { id: 183, name: "Cable for samsung/iphone35item:#0205", price: 2.75, img: "image/7291.jpg" },
      
      { id: 184, name: "Cable for iphone/samsung36item:#0206", price: 2.75, img: "image/7292.jpg" },

      { id: 185, name: "Cable for iphone37vitem:#0207", price: 1.75, img: "image/7293.jpg" },

      { id: 186, name: "Car charger38vitem:#0208", price: 2.75, img: "image/7294.jpg" },

      { id: 187, name: "Car charger38item:#0209", price: 2.75, img: "image/7295.jpg" },

     { id: 188, name: "Car charger38item:#0210", price: 2.75, img: "image/7296.jpg" },

       { id: 189, name: "Cable for iphone29item:#0211", price: 1.75, img: "image/7297.jpg" },

      { id: 190, name: "Car charger30item:#0212", price: 2.75, img: "image/image/7298.jpg" },

      { id: 191, name: "Cable for samsung/iphone31item:#0213", price: 2.75, img: "image/7299.jpg" },
      
      { id: 192, name: "Cable for iphone/samsung32item:#0214", price: 2.75, img: "image/7300.jpg" },

      { id: 193, name: "Cable for iphone33item:#0215", price: 1.75, img: "image/7301.jpg" },

      { id: 194, name: "Car charger34item:#0216", price: 2.75, img: "image/7302.jpg" },

      { id: 195, name: "Cable for samsung/iphone35item:#0217", price: 2.75, img: "image/7303.jpg" },
      
      { id: 196, name: "Cable for iphone/samsung36item:#0218", price: 2.75, img: "image/7304.jpg" },

      { id: 197, name: "Cable for iphone37item:#0219", price: 1.75, img: "image/7305.jpg" },

      { id: 198, name: "Car charger38item:#0220", price: 2.75, img: "image/7306.jpg" },

      { id: 199, name: "Cable for samsung/iphon39eitem:#0221", price: 2.75, img: "image/7308.jpg" },

      
       { id: 200, name: "Cable for samsung/iphone35item:#0222", price: 2.75, img: "image/83553.jpg" },
      
      { id: 201, name: "Cable for iphone/samsung36item:#0223", price: 2.75, img: "image/83616.jpg" },

      { id: 202, name: "Cable for iphone37item:#0224", price: 1.75, img: "image/83634.jpg" },

      { id: 203, name: "Car charger38item:#0225", price: 2.75, img: "image/83655.jpg" },

      { id: 204, name: "Cable for samsung/iphon39eitem:#0226", price: 2.75, img: "image/83717.jpg" },
      
      { id: 205, name: "Cable for iphone25item:#0227", price: 1.75, img: "image/83732.jpg" },

      { id: 206, name: "Car charger26item:#0228", price: 2.75, img: "image/83746.jpg" },

      { id: 207, name: "Cable for samsung/iphone27item:#0229", price: 2.75, img: "image/83810.jpg" },
      
      { id: 208, name: "Cable for iphone/samsung28item:#0230", price: 2.75, img: "image/83830.jpg" },
   

      { id: 208, name: "Cable for iphone/samsung28item:#0231", price: 2.75, img: "image/83830.jpg" },
      { id: 209, name: "Cable for iphone29item:#0232", price: 1.75, img: "image/83852.jpg" },


      { id: 210, name: "Car charger30item:#0233", price: 2.75, img: "image/3743.jpg" },

   

      { id: 211, name: "Cable for samsung/iphone31item:#0234", price: 2.75, img: "image/83925.jpg" },
      
      { id: 212, name: "Cable for iphone/samsung32item:#0235", price: 2.75, img: "image/3852.jpg" },

      { id: 213, name: "Cable for iphone33item:#0236", price: 1.75, img: "image/83942.jpg" },

      { id: 214, name: "Car charger34 item:#0237", price: 2.75, img: "image/4002.jpg" },

      { id: 215, name: "Cable for samsung/iphone35 item:#0238", price: 2.75, img: "image/84002.jpg" },
      
      { id: 216, name: "Cable for iphone/samsung36 item:#0239", price: 2.75, img: "image/4106.jpg" },

      { id: 217, name: "Cable for iphone37 item:#0240", price: 1.75, img: "image/84018.jpg" },

      { id: 218, name: "Car charger38 item:#0241", price: 2.75, img: "image/5055.jpg" },

      { id: 219, name: "Cable for samsung/iphon39e item:#0242", price: 2.75, img: "image/84046.jpg" },

      { id: 220, name: "Cable for iphone/samsung32 item:#0243", price: 2.75, img: "image/84108.jpg" },

      { id: 221, name: "Cable for iphone33 item:#0245", price: 1.75, img: "image/84211.jpg" },

      { id: 222, name: "Car charger34 item:#0245", price: 2.75, img: "image/84336.jpg" },

      { id: 223, name: "Cable for samsung/iphone35 item:#0246", price: 2.75, img: "image/84354.jpg" },
      
      { id: 224, name: "Cable for iphone/samsung36 item:#0247", price: 2.75, img: "image/84442.jpg" },

      { id: 225, name: "Cable for iphone37 item:#0248", price: 1.75, img: "image/84501.jpg" },

      { id: 226, name: "Car charger38 item:#0249", price: 2.75, img: "image/84535.jpg" },

      { id: 227, name: "Car charger38 item:#0250", price: 2.75, img: "image/84551.jpg" },

     { id: 228, name: "Car charger38 item:#0251", price: 2.75, img: "image/84707.jpg" },

        { id: 229, name: "Car charger38 item:#0252", price: 2.75, img: "image/2203919.jpg" },


     
     

     






    ];





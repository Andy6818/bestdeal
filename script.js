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

 
      { id: 3, name: "type-c to iphone item#0003", available: "available", description: "(6pack x $1.75each)",price: 10.50, img: "image/026.jpg" },

      { id: 4, name: "usb to type-c cable for iphone / samsung item:#0004",available: "available", description: "(6pack x $1.75each)",price: 10.50, img: "image/036.jpg" },


       { id: 5, name: "car holder item:#0005",available: "available",description: "(1pack x $4.75each)", price: 4.75, img: "image/37.jpg" },


      { id: 6, name: "headphone for samsung / iphone item:#0006",available: "available", description: "(6pack x $2.75each)",price: 16.50, img: "image/043.jpg" },

      { id: 7, name: "3-in-1 car holder item:#0007", available: "available", description: "(1pack x $6.50each)",price: 6.50, img: "image/92.jpg" },

      { id: 8, name: "bicycle holder item:#0008",available: "available",description: "(1pack x $5.75each)", price: 5.75, img: "image/105.jpg" },
      
      { id: 9, name: "usb to iphone cable for iphone item:#0009",available: "available", description: "(6pack x $1.75each)",price: 10.50, img: "image/108.jpg" },

      { id: 10, name: "10ft type-c to type-c for iphone / samsung item:#0010",available: "assort color: black, red, blue,sirver",description: "(6pack x $2.00each)", price: 12.00, img: "image/121.jpg" },

      { id: 11, name: "2-in-1 usb to iphone item:#0011",available: "available",description: "(6pack x $2.75each)", price: 16.50, img: "image/122.jpg" },

      { id: 12, name: "type-c to iphone item:#0012",available: "available",description: "(6pack x $1.75each)", price: 10.00, img: "image/125.jpg" },


       { id: 13, name: "usb to type-c cable for samsung", available: "available",description: "(6pack x $1.75each)",price: 10.50, img: "image/126.jpg" },

  
      { id: 16, name: "powerbank for iphone / samsung item:#0016",available: "available",description: "(1pack x $12.00each)", price: 12.00, img: "image/151.jpg" },
      
      { id: 17, name: "2-in-1 car charger for samsung item:#0017", available: "available",description: "(6pack x $3.50each)",price: 21.00, img: "image/221.jpg" },

      { id: 18, name: "car holder item:#0018",available: "available",description: "(1pack x $3.75each)", price:  3.75, img: "image/305.jpg" },

      { id: 19, name: "10ft usb to type-c item:#0019",available: "assort color: black, red, blue,sirver",description: "(6pack x $2.00each)", price: 12.00, img: "image/629.jpg" },

      { id: 20, name: "phone stand item:#0020", available: "available",description: "(1pack x $2.75each)",price: 2.75, img: "image/655.jpg" },
      
      { id: 21, name: "10ft usb to iphone cable item:#0021",available: "assort color: black, red, blue,sirver", description: "(6pack x $2.00each)",price: 12.00, img: "image/703.jpg" },

      { id: 22, name: "phone holder(magnet)item:#0022",available: "available", description: "(1pack x $2.75each)",price: 2.75, img: "image/708.jpg" },


  { id: 23, name: "stand for phone item:#0023",available: "available" , description: "(1pack x $3.5each)", price: 3.5, img: "image/730.jpg" },


     { id: 24, name: "Car charger / car FM Player 18 item:#0024", available: "available", description: "(1pack x $5.75each)", price: 5.75, img: "image/755.jpg" },     

   
      
      
      { id: 25, name: "type-c to type-c cable for iphone / samsung item:#0025",available: "available", description: "(6pack x $1.75each)", price: 10.50, img: "image/942.jpg" },

      { id: 26, name: "usb to type-c for samsung / iphone item:#0026", available: "assort color: black, red, blue,sirver" ,description: "(6pack x $2.75)", price: 16.50, img: "image/2945.jpg" },

      { id: 27, name: "type-c to type-c for iphone / samsung item:#0027",available: "assort color: black, red, blue,sirver", description: "(6pack x $2.75)", price: 16.50, img: "image/3221.jpg" },

      { id: 28, name: "usb to iphone cable  item:#0028",available: "assort color: black, red, blue,sirver", description: "(6pack x $2.75)",  price: 16.50, img: "image/3304.jpg" },
      
      { id: 29, name: "type-c to iphone item:#0029",available: "assort color: black, red, blue,sirver", description: "(6pack x $2.75)",  price:16.50 , img: "image/3317.jpg" },

      { id: 30, name: "type-c to iphone item:#0030",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/3448.jpg" },

      { id: 32, name: "stand for phone item:#0032", available: "available", description: "(1pack x $2.75)", price: 2.75, img: "image/3626.jpg" },
      
      { id: 33, name: "stand for phohne item:#0033", available: "available", description: "(1pack x $3.25)", price: 3.25, img: "image/3719.jpg" },

      { id: 34, name: "car phone holder item:#0034",available: "available", description: "(1pack x $6.75)",  price: 6.75, img: "image/3743.jpg" },

      { id: 35, name: "car phone holder item:#0035", available: "available", description: "(1pack x $6.50)", price: 6.50, img: "image/3841.jpg" },

      { id: 36, name: "car phone holder item:#0036", available: "available", description: "(1pack x $5.50)", price: 5.50, img: "image/3852.jpg" },
      

      { id: 38, name: "car phone holder item:#0038",available: "available", description: "(1pack x $4.75)",  price: 4.75, img: "image/4002.jpg" },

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
      
      { id: 52, name: "aux adapter headphone item:#0052", available: "closeout deal", description: "(6pack x $1.50)", price: 9.00, img: "image/83810.jpg" },

      { id: 53, name: "Cable for iphone33 item:#0053",available: "available", description: "(6pack x $2.75)", price: 16.50, img: "image/83852.jpg" },

      { id: 54, name: "aux adapter to aux adapter item:#0054",available: "available", description: "(6pack x $0.75)", price: 4.50, img: "image/83925.jpg" },

      { id: 55, name: "2-in-1 usb to micro-usb(old style) item:#0055",available: "available", description: "(6pack x $1.75)", price: 10.50, img: "image/83942.jpg" },
      
      { id: 56, name: "car phone holder item:#0056",available: "available", description: "(1pack x $4.75)", price: 4.75, img: "image/85612.jpg" },


      { id: 59, name: "aux adapter headphone item:#0059",available: "available", description: "(6pack x $1.50)", price: 9.00, img: "image/161455.jpg" },

       { id: 60, name: "universal adapter item:#0060",available: "available", description: "(1pack x $4.75)", price: 4.75, img: "image/20261211015459.jpg" },
      
      { id: 61, name: "universal adapter item:#0061",available: "available", description: "(1pack x $4.75)", price: 4.75, img: "image/20261211015808.jpg" },

      { id: 62, name: "universal adapter item:#0062",available: "available", description: "(1pack x $4.75)", price: 4.75, img: "image/20261211020044.jpg" },

      { id: 63, name: "universal adapter item:#0063",available: "available", description: "(1pack x $4.75)", price: 4.75, img: "image/20261211020509.jpg" },

      { id: 64, name: "2-in-1 charger for iphone / samsung item:#0064",available: "available", description: "(6pack x $3.50)", price: 21.00, img: "image/52563679109175484.jpg" },
      
      { id: 65, name: "10ft type-c to type-c for iphone / samsung item:#0065",available: "available", description: "(6pack x $2.25)", price: 13.50, img: "image/61563333493934674.jpg" },

      { id: 66, name: "Car charger item:#0066",available: "available", description: "(6pack x $2.50)", price: 15.00, img: "image/84191708755414562.jpg" },

      { id: 67, name: "car phone holder  item:#0067",available: "available", description: "(1pack x $3.75)", price: 3.75, img: "image/92481208257628188.jpg" },
      
      { id: 68, name: "aux adapter headphone item:#0068",available: "available", description: "(6pack x $1.50)", price: 9.00, img: "image/116561031549947765.jpg" },

      { id: 69, name: "2-in-1 Cable for iphone/samsung item:#0069",available: "available", description: "(6pack x $2.75)", price: 16.50, img: "image/135213148648749621.jpg" },

      { id: 72, name: "ipad holder item:#0072",available: "available", description: "(1pack x $6.75)", price: 6.75, img: "image/332157990790598148.jpg" },

      { id: 73, name: "aux adapter to type-c item:#0073",available: "available", description: "(6pack x $2.50)", price: 15.00, img: "image/457127086646792947.jpg" },

      { id: 74, name: "type-c headphone for iphone / samsung item:#0074", available: "available", description: "(6pack x $2.75)",price: 16.50, img: "image/477365945971819599.jpg" },

      { id: 77, name: "type-c headphone for iphone / samsung item:#0077",available: "available", description: "(6pack x $2.50)", price: 15.00, img: "image/538699412069421816.jpg" },

      { id: 78, name: "type-c headphone item:#0078",available: "available", description: "(6pack x $2.50)", price: 15.00, img: "image/548138901269441236.jpg" },

      { id: 79, name: "aux adapter headphone item:#0079",available: "closeout deal", description: "(6pack x $1.50)", price: 9.00, img: "image/612527160976303556.jpg" },

      
       { id: 80, name: "aux adapter headphone item:#0080",available: "closeout deal", description: "(6pack x $1.50)", price: 9.00, img: "image/612645259954560356.jpg" },
      
      { id: 81, name: "type-c headphone for iphone / samsung item:#0081",available: "available", description: "(6pack x $2.50)", price: 15.00, img: "image/615080506491404062.jpg" },

      { id: 82, name: "car phone holder item:#0082",available: "available", description: "(1pack x $4.75)", price: 4.75, img: "image/643790331897706916.jpg" },

      { id: 83, name: "aux adapter headphone item:#0083",available: "closeout deal", description: "(6pack x $1.50)", price: 9.00, img: "image/657249286470942757.jpg" },

      { id: 84, name: "aux adapter headphone  item:#0084",available: "closeout deal", description: "(6pack x $1.50)", price: 9.00, img: "image/676991999928315748.jpg" },
      
      { id: 85, name: "10ft type-c to iphone item:#0085",available: "available", description: "(6pack x $2.25)", price: 13.50, img: "image/682534779329802860.jpg" },

      { id: 86, name: "type-c headphone item:#0086",available: "available", description: "(6pack x $2.75)", price: 16.50, img: "image/694031776488681348.jpg" },

      { id: 90, name: "type-c to iphone item:#0090",available: "available", description: "(6pack x $1.75)", price: 10.50, img: "image/729691531661959807.jpg" },

      { id: 91, name: "wall charger item:#0091",available: "available", description: "(6pack x $3.75)", price: 22.50, img: "image/737525619831699159.jpg" },

      { id: 92, name: "type-c headphone for iphone / samsung item:#0092",available: "available", description: "(6pack x $2.75)", price: 16.50, img: "image/737642027021983287.jpg" },
      
      { id: 93, name: "4-in-1 cable for iphone / samsung item:#0093",available: "available", description: "(1pack x $3.25)", price: 3.25, img: "image/752870950520643393.jpg" },

      { id: 94, name: "2-in-1 type-c to iphone  item:#0094",available: "available", description: "(6pack x $3.50)", price: 21.00, img: "image/IMG_7239.jpg" },

      { id: 95, name: "2-in-1 type-c to type-c for iphone /samsung item:#0095", available: "available", description: "(6pack x $3.50)",price: 21.00, img: "image/IMG_7241.jpg" },

      { id: 96, name: "car charger item:#0096",available: "available", description: "(6pack x $2.75)", price: 16.50, img: "image/IMG_7242.jpg" },
      
      { id: 97, name: "wall charger item:#0097",available: "available", description: "(6pack x $2.75)", price: 16.50, img:"image/IMG_7243.jpg" },

      { id: 98, name: "2-in-1 car charger item:#0098",available: "available", description: "(6pack x $3.50)", price: 21.00, img: "image/IMG_7245.jpg" },

      { id: 101, name: "HDMI type-c for iphone and samsung connect tv item:#0101",available: "available", description: "(1pack x $8.75)", price: 8.75, img: "image/IMG_7262.jpg" },

      { id: 102, name: "6ft type-c to iphone cable sitem:#102",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7272.jpg" },

      { id: 104, name: "10ft type-c to iphone cable item:#0104",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7274.jpg" },
   

     { id: 109, name: "type-c to iphone cable item:#0109",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/IMG_7279.jpg" },
     
      { id: 110, name: "type-c to iphone cable item:#0110",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/IMG_7280.jpg" },

      { id: 111, name: "usb to iphone cable item:#0111",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7281.jpg" },
      
      { id: 112, name: "usb to iphone cable item:#0112",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7283.jpg" },

      { id: 113, name: "2-in-1 charger for iphone item:#0113",available: "available", description: "(1pack x $6.25)",  price: 6.25, img: "image/IMG_7284.jpg" },

      { id: 114, name: "2-in-1 type-c to iphone item:#0114",available: "available", description: "(6pack x $3.50)",  price: 21.00, img: "image/IMG_7285.jpg" },

      { id: 115, name: "2-in-1 charger type-c to iphone item:#0115",available: "available", description: "(1pack x $4.75)",  price: 4.75, img: "image/IMG_7286.jpg" },
   
      { id: 117, name: "2-in-1 charger type-c to iphone  item:#0117",available: "available", description: "(1pack x $4.25)",  price: 4.25, img: "image/IMG_7288.jpg" },

      { id:118, name: "2-in-1 charger usb to iphone item:#0118",available: "available", description: "(1pack x $4.25)",  price: 4.25, img: "image/IMG_7289.jpg" },

      { id: 119, name: "2-in-1 charger for iphone item:#0119",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7290.jpg" },

       { id: 120, name: "5-in-1 wall charger item:#0120", available: "available", description: "(1pack x $5.75)", price: 5.75, img: "image/IMG_7291.jpg" },
      
      { id: 121, name: "4-in-1 wall charger  item:#0121",available: "available", description: "(6pack x $3.50)",  price: 21.00, img: "image/IMG_7292.jpg" },

      { id: 122, name: "wall charger item:#0122",available: "available", description: "(1pack x $5.75)",  price: 5.75, img: "image/IMG_7293.jpg" },

      { id: 123, name: "wall charger ",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7294.jpg" },

      { id: 124, name: "3-in-1 wall charger  item:#0124",available: "available", description: "(6pack x $3.25)",  price: 19.50, img: "image/IMG_7295.jpg" },
      
      { id: 125, name: "2-in-1 wall charger  item:#0125",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7296.jpg" },

      { id: 126, name: "2-in-1 wall charger ",available: "available", description: "(1pack x $4.75)",  price: 4.75, img: "image/IMG_7297.jpg" },

      { id: 127, name: "2-in-1 wall charger item:#0127",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7298.jpg" },
      
      { id: 128, name: "wall charger item:#0128",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7299.jpg" },

      { id: 129, name: "2-in-1 car charger item:#0129",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7300.jpg" },

      { id: 130, name: "2-in-1 Car charger item:#0130",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7301.jpg" },

      { id: 131, name: "2-in-1 car charger  item:#0131",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7302.jpg" },
      
      { id: 132, name: "usb to micro-usb cable(old styles cable) item:#0132",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/IMG_7303.jpg" },

      { id: 134, name: "6ft 2-in-1 cable for iphone and samsung  item:#0134",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7305.jpg" },

      { id: 135, name: "10ft usb to type-c cable  item:#0135",available: "available", description: "(6pack x $2.25)",  price: 13.50, img: "image/IMG_7306.jpg" },
      
      { id: 136, name: "usb to type-c cable item:#0136",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/IMG_7307.jpg" },

      { id: 137, name: "usb to type-c cable item:#0137",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7308.jpg" },

      { id: 138, name: "2-in-1 charger for samsung item:#0138",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7309.jpg" },

      { id: 139, name: "2-in-1 charger usb to type-c for samsung item:#0139",available: "available", description: "(6pack x $3.50)",  price: 21.00, img: "image/IMG_7310.jpg" },

      
       { id: 140, name: "2-in-1 charger usb to type-c for samsung item:#0140", available: "available", description: "(6pack x $3.75)", price: 22.50, img: "image/IMG_7311.jpg" },
      
      { id: 141, name: "10ft type-c to type-c for iphone / samsung  item:#0141",available: "available", description: "(6pack x $2.25)",  price: 13.50, img: "image/IMG_7312.jpg" },

      { id: 142, name: "10ft type-c to type-c for iphone / samsung item:#0142",available: "available", description: "(6pack x $2.50)",  price: 15, img: "image/IMG_7313.jpg" },

      { id: 143, name: "5ft type-c to type-c for iphone / samsung item:#0143",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7314.jpg" },

   
      { id: 147, name: "3ft type-c to type-c for iphone / samsung item:#0147", available: "available", description: "(6pack x $1.75)", price: 10.50, img: "image/IMG_7319.jpg" },
      
      { id: 148, name: "3ft type-c to type-c for iphone / samsung item:#0148",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/IMG_7320.jpg" },

      { id: 149, name: "type-c to type-c for iphone / samsung item:#0152",available: "available", description: "(6pack x $2.25)",  price: 13.50, img: "image/IMG_7321.jpg" },

    
      { id: 151, name: "2-in-one type-c to type-c for iphone /samsung item:#0151",available: "available", description: "(6pack x $3.50)",  price: 21.00, img: "image/IMG_7324.jpg" },
      
      { id: 152, name: "2-in-in charger type-c to type-c for iphone / samusng  item:#0152",available: "available", description: "(1pack x $4.25)",  price: 4.25, img: "image/IMG_7325.jpg" },

      { id: 153, name: "car charger with multi charger and cable item:#0153",available: "available", description: "(1pack x $8.50)",  price: 8.50, img: "image/IMG_7327.jpg" },

      { id: 154, name: "car charger with multi charger and cable item:#0154",available: "available", description: "(1pack x $8.75)",  price: 8.75, img: "image/IMG_7328.jpg" },

      { id: 155, name: "car charger with multi charger and cable item:#0155", available: "available", description: "(1pack x $8.50)", price: 8.50, img: "image/IMG_7329.jpg" },
      
      { id: 156, name: "powerbank for iphone / samsung  item:#0156",available: "available", description: "(1pack x $12)",  price: 12.00, img: "image/IMG_7330.jpg" },

      { id: 157, name: "powerbank for iphone / samsung item:#0157",available: "available", description: "(1pack x $12.00)",  price: 12.00, img: "image/IMG_7331.jpg" },

      { id: 158, name: "powerbank for iphone / samsung item:#0158",available: "available", description: "(1pack x $12.00)",  price: 12.00, img: "image/IMG_7332.jpg" },

      { id: 159, name: "powerbank for iphone / samsung item:#0159",available: "available", description: "(1pack x $12.00)",  price: 12.00, img: "image/IMG_7334.jpg" },

      { id: 160, name: "powerbank for iphone / samsung item:#0160",available: "available", description: "(1pack x $12.00)",  price: 12.00, img: "image/IMG_7335.jpg" },

      { id: 161, name: "wireless headphone item:#0161",available: "assort color: black, red, blue,", description: "(1pack x $4.75)",  price: 4.75, img: "image/IMG_7336.jpg" },

      { id: 162, name: "5-in-1 cable for iphone / samsung item:#0162",available: "available", description: "(1pack x $3.25)",  price: 3.25, img: "image/IMG_7337.jpg" },

      { id: 163, name: "type-c to type-c for iphone / samsung item:#0163",available: "available", description: "(1pack x $2.75)",  price: 2.75, img: "image/IMG_7338.jpg" },
      
      { id: 164, name: "4-in-1 cable for iphone / samsung  item:#0164",available: "available", description: "(1pack x $3.25)",  price: 3.25, img: "image/IMG_7339.jpg" },

      { id: 165, name: "aux adapter to type-c for iphone / samsung item:#0165",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7340.jpg" },

      { id: 166, name: "aux adapter to iphone item:#0166",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7341.jpg" },

      { id: 167, name: "aux to type-c item:#0167",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/IMG_7342.jpg" },

     { id: 168, name: "aux to iphone  item:#0168",available: "available", description: "(6pack x $1.75)",  price: 10.50, img: "image/IMG_7343.jpg" },

       { id: 169, name: "type-c headphone for iphone / samsung  item:#0169",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7344.jpg" },

      { id: 170, name: "type-c headphone for iphone / samsung item:#0170",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7345.jpg" },

      { id: 171, name: "type-c headphone for iphone /samsung  item:#0171",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7346.jpg" },
     

      { id: 173, name: "type-c headphone for iphone / samsung item:#0173",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7348.jpg" },

      { id: 174, name: "type-c headphone for iphone / samsung item:#0174",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7349.jpg" },

      { id: 175, name: "type-c headphone for iphone / samsung item:#0175",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7351.jpg" },
      
      { id: 176, name: "type-c headphone for iphone / samsung item:#0176",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7352.jpg" },

      { id: 177, name: "type-c headphone for iphone / samsung item:#0177",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7353.jpg" },

      { id: 178, name: "type-c headphone for iphone / samsung item:#0178",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7354.jpg" },

      { id: 179, name: "type-c headphone for iphone / samsung item:#0179",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7355.jpg" },

      
       { id: 180, name: "type-c headphone for iphone / samsung item:#0180", available: "available", description: "(6pack x $2.50)", price: 15.00, img: "image/IMG_7356.jpg" },
      
      { id: 181, name: "type-c headphone for iphone / samsung item:#0181",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7357.jpg" },

 

      { id: 183, name: "type-c headphone for iphone / samsung item:#0183",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7359.jpg" },

      { id: 184, name: "type-c headphone for iphone / samsung item:#0184",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7360.jpg" },
      
      { id: 185, name: "type-c headphone for iphone / samsung item:#0185",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7362.jpg" },

      { id: 186, name: "headphone for iphone item:#0186",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7363.jpg" },

      { id: 177, name: "aux adapter headphone item:#0177",available: "closeout deal", description: "(6pack x $1.50)", price: 9.00, img: "image/IMG_7375.jpg" },

      { id: 178, name: "aux adapter headphone item:#0178",available: "closeout deal", description: "(6pack x $1.50)",  price: 9.00, img: "image/IMG_7376.jpg" },

      { id: 179, name: "aux adapter headphone item:#0179",available: "closeout deal", description: "(6pack x $1.50)", price: 9.00, img: "image/IMG_7377.jpg" },

      { id: 180, name: "aux adapter headphone item:#0180",available: "closeout deal", description: "(6pack x $1.50)",  price: 9.00, img: "image/IMG_7378.jpg" },

      { id: 181, name: "aux adapter headphone item:#0181",available: "closeout deal", description: "(6pack x $1.50)",  price: 9.00, img: "image/IMG_7379.jpg" },

      { id: 182, name: "aux adapter headphone item:#0182",available: "closeout deal", description: "(6pack x $1.50)", price: 9.00, img: "image/IMG_7380.jpg" },

     { id: 188, name: "car phone holder item:#0188",available: "available", description: "(1pack x $3.75)",  price: 3.75, img: "image/IMG_7386.jpg" },

      { id: 194, name: "car phone holder item:#0194",available: "available", description: "(1pack x $4.75)",  price: 4.75, img: "image/IMG_7393.jpg" },

 
      
      { id: 196, name: "car phone holder   item:#0196",available: "available", description: "(1pack x $4.75)",  price: 4.75, img: "image/IMG_7395.jpg" },



      { id: 199, name: "2-in-1 wall charger  item:#0199",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7401.jpg" },

      { id: 201, name: "type-c headphone for iphone / samsung item:#0201",available: "available", description: "(6pack x $2.50)",  price: 15.00, img: "image/IMG_7406.jpg" },

      { id: 202, name: "car holder for iphone  item:#0202",available: "available", description: "(1pack x $4.75)",   price: 4.75, img: "image/IMG_7415.jpg" },

      { id: 203, name: "Car phone holder  item:#0203",available: "available", description: "(1pack x $4.75)",  price: 4.75, img: "image/IMG_7416.jpg" },

      { id: 205, name: "10ft usb to iphone item:#0205",available: "available", description: "(6pack x $2.25)",  price: 13.50, img: "image/IMG_7424.jpg" },

      { id: 206, name: "10ft cable usb to iphone  item:#0206",available: "available", description: "(6pack x $2.00)", price: 12.00, img: "image/IMG_7425.jpg" },

      { id: 207, name: "2-in-1 charger usb to micro-usb item:#0207",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7426.jpg" },

      { id: 213, name: "type-c headphone for iphone / samsung item:#0213",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7433.jpg" },

      { id: 214, name: "type-c to type-c for iphone / samsung item:#0214",available: "available", description: "(6pack x $2.25)", price: 13.50, img: "image/IMG_7434.jpg" },

      { id: 215, name: "type-c to type-c for iphone / samsung  item:#0215",available: "available", description: "(6pack x $2.25)",  price: 13.50, img: "image/IMG_7435.jpg" },

      { id: 216, name: "type-c headphone for iphone / samsung item:#0216",available: "assort color: black, silver white,gold", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7436.jpg" },
      
      { id: 217, name: "type-c headphone for iphone / samsung item:#0217",available: "assort color: white, black, silver, gold", description: "(6pack x $2.75)", price: 16.50, img: "image/IMG_7437.jpg" },

      { id: 218, name: "type-c headphone for iphone / samsung item:#0218",available: "assort color: blue, red, black white,", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7438.jpg" },

      { id: 219, name: "type-c headphone for iphone / samsung item:#0219",available: "available", description: "(6pack x $2.75)",  price: 16.50, img: "image/IMG_7439.jpg" },

      { id: 220, name: "type-c headphone for iphone / samsung item:#0220", available: "available", description: "(6pack x $2.75)", price: 16.50, img: "image/IMG_7440.jpg" },

 
     
     

     






    ];





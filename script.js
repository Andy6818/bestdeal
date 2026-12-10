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
      { id: 1, name: "Car holder magnet item #0001", available:"sold out", price: 2.75, img: "image/2.jpg" },

      { id: 2, name: "Cable for iphone item #0002", price: 1.75, img: "image/3.jpg" },

      { id: 3, name: "Car charger", price: 2.75, img: "image/05.jpg" },

      { id: 4, name: "Cable for samsung/iphone", price: 2.75, img: "image/008.jpg" },


       { id: 5, name: "Cable for iphone/samsung", price: 2.75, img: "image/026.jpg" },


      { id: 6, name: "Cable for iphone1", price: 1.75, img: "image/036.jpg" },

      { id: 7, name: "Car charger2", price: 2.75, img: "image/37.jpg" },

      { id: 8, name: "Cable for samsung/iphone3", price: 2.75, img: "image/38.jpg" },
      
      { id: 9, name: "Cable for iphone/samsung4", price: 2.75, img: "image/043.jpg" },

      { id: 10, name: "Cable for iphone5", price: 1.75, img: "image/92.jpg" },

      { id: 11, name: "Car charger6", price: 2.75, img: "image/101.jpg" },

      { id: 12, name: "Cable for samsung/iphone7", price: 2.75, img: "image/102.jpg" },
       { id: 13, name: "Cable for iphone/samsung8", price: 2.75, img: "image/105.jpg" },

      { id: 14, name: "Cable for iphone9", price: 1.75, img: "image/106.jpg" },

      { id: 15, name: "Car charger10", price: 2.75, img: "image/108.jpg" },

      { id: 16, name: "Cable for samsung/iphone11", price: 2.75, img: "image/121.jpg" },
      
      { id: 17, name: "Cable for iphone/samsung12", price: 2.75, img: "image/122.jpg" },

      { id: 18, name: "Cable for iphone13", price: 1.75, img: "image/123.jpg" },

      { id: 19, name: "Car charger14", price: 2.75, img: "image/125.jpg" },

      { id: 20, name: "Cable for samsung/iphone15", price: 2.75, img: "image/126.jpg" },
      
      { id: 21, name: "Cable for iphone/samsung16", price: 2.75, img: "image/131.jpg" },

      { id: 22, name: "Cable for iphone17", price: 1.75, img: "image/145.jpg" },

      { id: 23, name: "Car charger18", price: 2.75, img: "image/151.jpg" },

      { id: 24, name: "Cable for samsung/iphone19", price: 2.75, img: "image/158.jpg" },
      
      { id: 25, name: "Cable for iphone/samsung20", price: 2.75, img: "image/207.jpg" },

      { id: 26, name: "Cable for iphone21", price: 1.75, img: "image/216.jpg" },

      { id: 27, name: "Car charger22", price: 2.75, img: "image/221.jpg" },

      { id: 27, name: "Cable for samsung/iphone23", price: 2.75, img: "image/230.jpg" },
      
      { id: 29, name: "Cable for iphone/samsung24", price: 2.75, img: "image/238.jpg" },

      { id: 30, name: "Cable for iphone25", price: 1.75, img: "image/248.jpg" },

      { id: 31, name: "Car charger26", price: 2.75, img: "image/302.jpg" },

      { id: 32, name: "Cable for samsung/iphone27", price: 2.75, img: "image/305.jpg" },
      
      { id: 33, name: "Cable for iphone/samsung28", price: 2.75, img: "image/312.jpg" },

      { id: 34, name: "Cable for iphone29", price: 1.75, img: "image/348.jpg" },

      { id: 35, name: "Car charger30", price: 2.75, img: "image/404.jpg" },

      { id: 36, name: "Cable for samsung/iphone31", price: 2.75, img: "image/421.jpg" },
      
      { id: 37, name: "Cable for iphone/samsung32", price: 2.75, img: "image/422.jpg" },

      { id: 38, name: "Cable for iphone33", price: 1.75, img: "image/436.jpg" },

      { id: 39, name: "Car charger34", price: 2.75, img: "image/505.jpg" },

      { id: 40, name: "Cable for samsung/iphone35", price: 2.75, img: "image/515.jpg" },
      
      { id: 41, name: "Cable for iphone/samsung36", price: 2.75, img: "image/520.jpg" },

      { id: 42, name: "Cable for iphone37", price: 1.75, img: "image/524.jpg" },

      { id: 43, name: "Car charger38", price: 2.75, img: "image/538.jpg" },

      { id: 44, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/551.jpg" },
      
      { id: 45, name: "Cable for iphone25", price: 1.75, img: "image/607.jpg" },

      { id: 46, name: "Car charger26", price: 2.75, img: "image/608.jpg" },

      { id: 47, name: "Cable for samsung/iphone27", price: 2.75, img: "image/609.jpg" },
      
      { id: 48, name: "Cable for iphone/samsung28", price: 2.75, img: "image/629.jpg" },

      { id: 49, name: "Cable for iphone29", price: 1.75, img: "image/655.jpg" },

      { id: 50, name: "Car charger30", price: 2.75, img: "image/666.jpg" },

      { id: 51, name: "Cable for samsung/iphone31", price: 2.75, img: "image/701.jpg" },
      
      { id: 52, name: "Cable for iphone/samsung32", price: 2.75, img: "image/702.jpg" },

      { id: 53, name: "Cable for iphone33", price: 1.75, img: "image/703.jpg" },

      { id: 54, name: "Car charger34", price: 2.75, img: "image/705.jpg" },

      { id: 55, name: "Cable for samsung/iphone35", price: 2.75, img: "image/706.jpg" },
      
      { id: 56, name: "Cable for iphone/samsung36", price: 2.75, img: "image/708.jpg" },

      { id: 57, name: "Cable for iphone37", price: 1.75, img: "image/730.jpg" },

      { id: 58, name: "Car charger38", price: 2.75, img: "image/742.jpg" },

      { id: 59, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/747.jpg" },

       { id: 60, name: "Cable for samsung/iphone35", price: 2.75, img: "image/750.jpg" },
      
      { id: 61, name: "Cable for iphone/samsung36", price: 2.75, img: "image/755.jpg" },

      { id: 62, name: "Cable for iphone37", price: 1.75, img: "image/801.jpg" },

      { id: 63, name: "Car charger38", price: 2.75, img: "image/808.jpg" },

      { id: 64, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/809.jpg" },
      
      { id: 65, name: "Cable for iphone25", price: 1.75, img: "image/846.jpg" },

      { id: 66, name: "Car charger26", price: 2.75, img: "image/922.jpg" },

      { id: 67, name: "Cable for samsung/iphone27", price: 2.75, img: "image/939.jpg" },
      
      { id: 68, name: "Cable for iphone/samsung28", price: 2.75, img: "image/942.jpg" },

      { id: 69, name: "Cable for iphone29", price: 1.75, img: "image/1032.jpg" },

      { id: 70, name: "Car charger30", price: 2.75, img: "image/2406.jpg" },

      { id: 71, name: "Cable for samsung/iphone31", price: 2.75, img: "image/2449.jpg" },
      
      { id: 72, name: "Cable for iphone/samsung32", price: 2.75, img: "image/2935.jpg" },

      { id: 73, name: "Cable for iphone33", price: 1.75, img: "image/2945.jpg" },

      { id: 74, name: "Car charger34", price: 2.75, img: "image/3205.jpg" },

      { id: 75, name: "Cable for samsung/iphone35", price: 2.75, img: "image/3221.jpg" },
      
      { id: 76, name: "Cable for iphone/samsung36", price: 2.75, img: "image/3236.jpg" },

      { id: 77, name: "Cable for iphone37", price: 1.75, img: "image/3251.jpg" },

      { id: 78, name: "Car charger38", price: 2.75, img: "image/3304.jpg" },

      { id: 79, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/3317.jpg" },

      
       { id: 81, name: "Cable for samsung/iphone35", price: 2.75, img: "image/3334.jpg" },
      
      { id: 82, name: "Cable for iphone/samsung36", price: 2.75, img: "image/3343.jpg" },

      { id: 83, name: "Cable for iphone37", price: 1.75, img: "image/3354.jpg" },

      { id: 84, name: "Car charger38", price: 2.75, img: "image/3448.jpg" },

      { id: 85, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/3503.jpg" },
      
      { id: 86, name: "Cable for iphone25", price: 1.75, img: "image/3559.jpg" },

      { id: 87, name: "Car charger26", price: 2.75, img: "image/3613.jpg" },

      { id: 88, name: "Cable for samsung/iphone27", price: 2.75, img: "image/3626.jpg" },
      
      { id: 89, name: "Cable for iphone/samsung28", price: 2.75, img: "image/3707.jpg" },

      { id: 90, name: "Cable for iphone29", price: 1.75, img: "image/3719.jpg" },

      { id: 91, name: "Car charger30", price: 2.75, img: "image/3743.jpg" },

      { id: 92, name: "Cable for samsung/iphone31", price: 2.75, img: "image/3841.jpg" },
      
      { id: 93, name: "Cable for iphone/samsung32", price: 2.75, img: "image/3852.jpg" },

      { id: 94, name: "Cable for iphone33", price: 1.75, img: "image/3910.jpg" },

      { id: 95, name: "Car charger34", price: 2.75, img: "image/4002.jpg" },

      { id: 96, name: "Cable for samsung/iphone35", price: 2.75, img: "image/4015.jpg" },
      
      { id: 97, name: "Cable for iphone/samsung36", price: 2.75, img: "image/4106.jpg" },

      { id: 98, name: "Cable for iphone37", price: 1.75, img: "image/4927.jpg" },

      { id: 99, name: "Car charger38", price: 2.75, img: "image/5055.jpg" },

      { id: 100, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/5104.jpg" },

      { id: 101, name: "Cable for iphone/samsung32", price: 2.75, img: "image/5115.jpg" },

      { id: 102, name: "Cable for iphone33", price: 1.75, img: "image/5136.jpg" },

      { id: 103, name: "Car charger34", price: 2.75, img: "image/5145.jpg" },

      { id: 104, name: "Cable for samsung/iphone35", price: 2.75, img: "image/5224.jpg" },
      
      { id: 105, name: "Cable for iphone/samsung36", price: 2.75, img: "image/5831.jpg" },

      { id: 106, name: "Cable for iphone37", price: 1.75, img: "image/33641.jpg" },

      { id: 107, name: "Car charger38", price: 2.75, img: "image/33641.jpg" },

      { id: 108, name: "Car charger38", price: 2.75, img: "image/40225.jpg" },

     { id: 109, name: "Car charger38", price: 2.75, img: "image/40855.jpg" },
     
      { id: 110, name: "Car charger30", price: 2.75, img: "image/55551.jpg" },

      { id: 111, name: "Cable for samsung/iphone31", price: 2.75, img: "image/55552 (2).jpg" },
      
      { id: 112, name: "Cable for iphone/samsung32", price: 2.75, img: "image/55552.JPG" },

      { id: 113, name: "Cable for iphone33", price: 1.75, img: "image/55553.jpg" },

      { id: 114, name: "Car charger34", price: 2.75, img: "image/55554.jpg" },

      { id: 115, name: "Cable for samsung/iphone35", price: 2.75, img: "image/55555.jpg" },
      
      { id: 116, name: "Cable for iphone/samsung36", price: 2.75, img: "image/55556.jpg" },

      { id: 117, name: "Cable for iphone37", price: 1.75, img: "image/55557.jpg" },

      { id:118, name: "Car charger38", price: 2.75, img: "image/55558.jpg" },

      { id: 119, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/55559.jpg" },

       { id: 120, name: "Cable for samsung/iphone35", price: 2.75, img: "image/55560.jpg" },
      
      { id: 121, name: "Cable for iphone/samsung36", price: 2.75, img: "image/60912.jpg" },

      { id: 122, name: "Cable for iphone37", price: 1.75, img: "image/60940.jpg" },

      { id: 123, name: "Car charger38", price: 2.75, img: "image/61001.jpg" },

      { id: 124, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/61035.jpg" },
      
      { id: 125, name: "Cable for iphone25", price: 1.75, img: "image/61058.jpg" },

      { id: 126, name: "Car charger26", price: 2.75, img: "image/61147.jpg" },

      { id: 127, name: "Cable for samsung/iphone27", price: 2.75, img: "image/61206.jpg" },
      
      { id: 128, name: "Cable for iphone/samsung28", price: 2.75, img: "image/61230.jpg" },

      { id: 129, name: "Cable for iphone29", price: 1.75, img: "image/61258.jpg" },

      { id: 130, name: "Car charger30", price: 2.75, img: "image/2406.jpg" },

      { id: 131, name: "Cable for samsung/iphone31", price: 2.75, img: "image/61349.jpg" },
      
      { id: 132, name: "Cable for iphone/samsung32", price: 2.75, img: "image/61432.jpg" },

      { id: 133, name: "Cable for iphone33", price: 1.75, img: "image/61518.jpg" },

      { id: 134, name: "Car charger34", price: 2.75, img: "image/61547.jpg" },

      { id: 135, name: "Cable for samsung/iphone35", price: 2.75, img: "image/61610.jpg" },
      
      { id: 136, name: "Cable for iphone/samsung36", price: 2.75, img: "image/61646.jpg" },

      { id: 137, name: "Cable for iphone37", price: 1.75, img: "image/61704.jpg" },

      { id: 138, name: "Car charger38", price: 2.75, img: "image/61737.jpg" },

      { id: 139, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/61843.jpg" },

      
       { id: 140, name: "Cable for samsung/iphone35", price: 2.75, img: "image/83553.jpg" },
      
      { id: 141, name: "Cable for iphone/samsung36", price: 2.75, img: "image/83616.jpg" },

      { id: 142, name: "Cable for iphone37", price: 1.75, img: "image/83634.jpg" },

      { id: 143, name: "Car charger38", price: 2.75, img: "image/83655.jpg" },

      { id: 144, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/83717.jpg" },
      
      { id: 145, name: "Cable for iphone25", price: 1.75, img: "image/83732.jpg" },

      { id: 146, name: "Car charger26", price: 2.75, img: "image/83746.jpg" },

      { id: 147, name: "Cable for samsung/iphone27", price: 2.75, img: "image/83810.jpg" },
      
      { id: 148, name: "Cable for iphone/samsung28", price: 2.75, img: "image/83830.jpg" },

      { id: 149, name: "Cable for iphone29", price: 1.75, img: "image/83852.jpg" },

      { id: 150, name: "Car charger30", price: 2.75, img: "image/3743.jpg" },

      { id: 151, name: "Cable for samsung/iphone31", price: 2.75, img: "image/83925.jpg" },
      
      { id: 152, name: "Cable for iphone/samsung32", price: 2.75, img: "image/3852.jpg" },

      { id: 153, name: "Cable for iphone33", price: 1.75, img: "image/83942.jpg" },

      { id: 154, name: "Car charger34", price: 2.75, img: "image/4002.jpg" },

      { id: 155, name: "Cable for samsung/iphone35", price: 2.75, img: "image/84002.jpg" },
      
      { id: 156, name: "Cable for iphone/samsung36", price: 2.75, img: "image/4106.jpg" },

      { id: 157, name: "Cable for iphone37", price: 1.75, img: "image/84018.jpg" },

      { id: 158, name: "Car charger38", price: 2.75, img: "image/5055.jpg" },

      { id: 159, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/84046.jpg" },

      { id: 160, name: "Cable for iphone/samsung32", price: 2.75, img: "image/84108.jpg" },

      { id: 161, name: "Cable for iphone33", price: 1.75, img: "image/84211.jpg" },

      { id: 162, name: "Car charger34", price: 2.75, img: "image/84336.jpg" },

      { id: 163, name: "Cable for samsung/iphone35", price: 2.75, img: "image/84354.jpg" },
      
      { id: 164, name: "Cable for iphone/samsung36", price: 2.75, img: "image/84442.jpg" },

      { id: 165, name: "Cable for iphone37", price: 1.75, img: "image/84501.jpg" },

      { id: 166, name: "Car charger38", price: 2.75, img: "image/84535.jpg" },

      { id: 167, name: "Car charger38", price: 2.75, img: "image/84551.jpg" },

     { id: 168, name: "Car charger38", price: 2.75, img: "image/84707.jpg" },

       { id: 169, name: "Cable for iphone29", price: 1.75, img: "image/84755.jpg" },

      { id: 170, name: "Car charger30", price: 2.75, img: "image/84815.jpg" },

      { id: 171, name: "Cable for samsung/iphone31", price: 2.75, img: "image/85128.jpg" },
      
      { id: 172, name: "Cable for iphone/samsung32", price: 2.75, img: "image/85310.jpg" },

      { id: 173, name: "Cable for iphone33", price: 1.75, img: "image/85612.jpg" },

      { id: 174, name: "Car charger34", price: 2.75, img: "image/85702.jpg" },

      { id: 175, name: "Cable for samsung/iphone35", price: 2.75, img: "image/85735.jpg" },
      
      { id: 176, name: "Cable for iphone/samsung36", price: 2.75, img: "image/85926.jpg" },

      { id: 177, name: "Cable for iphone37", price: 1.75, img: "image/90012.jpg" },

      { id: 178, name: "Car charger38", price: 2.75, img: "image/90210.jpg" },

      { id: 179, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/91003.jpg" },

      
       { id: 180, name: "Cable for samsung/iphone35", price: 2.75, img: "image/161455.jpg" },
      
      { id: 181, name: "Cable for iphone/samsung36", price: 2.75, img: "image/7270.jpg" },

      { id: 182, name: "Cable for iphone37", price: 1.75, img: "image/7271.jpg" },

      { id: 183, name: "Car charger38", price: 2.75, img: "image/7272.jpg" },

      { id: 184, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/7273.jpg" },
      
      { id: 185, name: "Cable for iphone25", price: 1.75, img: "image/7274.jpg" },

      { id: 186, name: "Car charger26", price: 2.75, img: "image/7275.jpg" },

      { id: 187, name: "Cable for samsung/iphone27", price: 2.75, img: "image/7276.jpg" },
      
      { id: 188, name: "Cable for iphone/samsung28", price: 2.75, img: "image/7277.jpg" },

      { id: 189, name: "Cable for iphone29", price: 1.75, img: "image/7278.jpg" },

      { id: 170, name: "Car charger30", price: 2.75, img: "image/7279.jpg" },

      { id: 171, name: "Cable for samsung/iphone31", price: 2.75, img: "image/7280.jpg" },
      
      { id: 172, name: "Cable for iphone/samsung32", price: 2.75, img: "image/7281.jpg" },

      { id: 173, name: "Cable for iphone33", price: 1.75, img: "image/7282.jpg" },

      { id: 174, name: "Car charger34", price: 2.75, img: "image/7283.jpg" },

      { id: 175, name: "Cable for samsung/iphone35", price: 2.75, img: "image/7284.jpg" },
      
      { id: 176, name: "Cable for iphone/samsung36", price: 2.75, img: "image/7285.jpg" },

      { id: 177, name: "Cable for iphone37", price: 1.75, img: "image/7286.jpg" },

      { id: 178, name: "Car charger38", price: 2.75, img: "image/7287.jpg" },

      { id: 179, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/7288.jpg" },

      { id: 180, name: "Cable for iphone/samsung32", price: 2.75, img: "image/84108.jpg" },

      { id: 181, name: "Cable for iphone33", price: 1.75, img: "image/7289.jpg" },

      { id: 182, name: "Car charger34", price: 2.75, img: "image/IMG_7290.jpg" },

      { id: 183, name: "Cable for samsung/iphone35", price: 2.75, img: "image/7291.jpg" },
      
      { id: 184, name: "Cable for iphone/samsung36", price: 2.75, img: "image/7292.jpg" },

      { id: 185, name: "Cable for iphone37", price: 1.75, img: "image/7293.jpg" },

      { id: 186, name: "Car charger38", price: 2.75, img: "image/7294.jpg" },

      { id: 187, name: "Car charger38", price: 2.75, img: "image/7295.jpg" },

     { id: 188, name: "Car charger38", price: 2.75, img: "image/7296.jpg" },

       { id: 189, name: "Cable for iphone29", price: 1.75, img: "image/7297.jpg" },

      { id: 190, name: "Car charger30", price: 2.75, img: "image/image/7298.jpg" },

      { id: 191, name: "Cable for samsung/iphone31", price: 2.75, img: "image/7299.jpg" },
      
      { id: 192, name: "Cable for iphone/samsung32", price: 2.75, img: "image/7300.jpg" },

      { id: 193, name: "Cable for iphone33", price: 1.75, img: "image/7301.jpg" },

      { id: 194, name: "Car charger34", price: 2.75, img: "image/7302.jpg" },

      { id: 195, name: "Cable for samsung/iphone35", price: 2.75, img: "image/7303.jpg" },
      
      { id: 196, name: "Cable for iphone/samsung36", price: 2.75, img: "image/7304.jpg" },

      { id: 197, name: "Cable for iphone37", price: 1.75, img: "image/7305.jpg" },

      { id: 198, name: "Car charger38", price: 2.75, img: "image/7306.jpg" },

      { id: 199, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/7308.jpg" },

      
       { id: 200, name: "Cable for samsung/iphone35", price: 2.75, img: "image/83553.jpg" },
      
      { id: 201, name: "Cable for iphone/samsung36", price: 2.75, img: "image/83616.jpg" },

      { id: 202, name: "Cable for iphone37", price: 1.75, img: "image/83634.jpg" },

      { id: 203, name: "Car charger38", price: 2.75, img: "image/83655.jpg" },

      { id: 204, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/83717.jpg" },
      
      { id: 205, name: "Cable for iphone25", price: 1.75, img: "image/83732.jpg" },

      { id: 206, name: "Car charger26", price: 2.75, img: "image/83746.jpg" },

      { id: 207, name: "Cable for samsung/iphone27", price: 2.75, img: "image/83810.jpg" },
      
      { id: 208, name: "Cable for iphone/samsung28", price: 2.75, img: "image/83830.jpg" },

      { id: 209, name: "Cable for iphone29", price: 1.75, img: "image/83852.jpg" },

      { id: 210, name: "Car charger30", price: 2.75, img: "image/3743.jpg" },

      { id: 211, name: "Cable for samsung/iphone31", price: 2.75, img: "image/83925.jpg" },
      
      { id: 212, name: "Cable for iphone/samsung32", price: 2.75, img: "image/3852.jpg" },

      { id: 213, name: "Cable for iphone33", price: 1.75, img: "image/83942.jpg" },

      { id: 214, name: "Car charger34", price: 2.75, img: "image/4002.jpg" },

      { id: 215, name: "Cable for samsung/iphone35", price: 2.75, img: "image/84002.jpg" },
      
      { id: 216, name: "Cable for iphone/samsung36", price: 2.75, img: "image/4106.jpg" },

      { id: 217, name: "Cable for iphone37", price: 1.75, img: "image/84018.jpg" },

      { id: 218, name: "Car charger38", price: 2.75, img: "image/5055.jpg" },

      { id: 219, name: "Cable for samsung/iphon39e", price: 2.75, img: "image/84046.jpg" },

      { id: 220, name: "Cable for iphone/samsung32", price: 2.75, img: "image/84108.jpg" },

      { id: 221, name: "Cable for iphone33", price: 1.75, img: "image/84211.jpg" },

      { id: 222, name: "Car charger34", price: 2.75, img: "image/84336.jpg" },

      { id: 223, name: "Cable for samsung/iphone35", price: 2.75, img: "image/84354.jpg" },
      
      { id: 224, name: "Cable for iphone/samsung36", price: 2.75, img: "image/84442.jpg" },

      { id: 225, name: "Cable for iphone37", price: 1.75, img: "image/84501.jpg" },

      { id: 226, name: "Car charger38", price: 2.75, img: "image/84535.jpg" },

      { id: 227, name: "Car charger38", price: 2.75, img: "image/84551.jpg" },

     { id: 228, name: "Car charger38", price: 2.75, img: "image/84707.jpg" },

     
     

     






    ];





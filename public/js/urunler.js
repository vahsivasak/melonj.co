// ===== ÜRÜNLER VE FOTOĞRAFLAR — içerik değişikliği burada yapılır =====
const IMG={
  "pants": "img/kampanya/pants.jpg",
  "wall": "img/kampanya/wall.jpg",
  "jacket": "img/kampanya/jacket.jpg",
  "dj": "img/kampanya/dj.jpg",
  "angel": "img/kampanya/angel.jpg",
  "hawk": "img/kampanya/hawk.jpg",
  "pink": "img/kampanya/pink.jpg",
  "poster": "img/kampanya/poster.jpg",
  "lace": "img/kampanya/lace.jpg",
  "sweater": "img/kampanya/sweater.jpg",
  "ninja": "img/kampanya/ninja.jpg",
  "bw": "img/kampanya/bw.jpg"
};

// Shopier mağaza adresi
const S="https://www.shopier.com/melongeneCo/";
// ["ad","fiyat",Shopier ID,"Kategori"] · ilk 8 ürün "yeni gelenler" ve "yeni sezon"da görünür
const P=[
  ["Gabardin & dantel İspanyol paça pantolon","7.990",51573201,"Pantolon"],
  ["Gabardin & dantel crop ceket","7.990",51573143,"Ceket"],
  ["Brokar kumaş bomber ceket","9.990",51573115,"Ceket"],
  ["Duck keten color block bomber","7.990",51573083,"Ceket"],
  ["Siyah saten crop sweatshirt","4.990",51573026,"Sweatshirt"],
  ["Saten crop sweatshirt","4.990",51573004,"Sweatshirt"],
  ["İnce fitilli oversize sweatshirt","2.490",51572923,"Sweatshirt"],
  ["Let love destroy u kat kat İspanyol paça","4.490",51572442,"Pantolon"],
  ["Peluş mint crop ceket","3.490",51572393,"Ceket"],
  ["Havlu kumaş çizgili takım","2.900",51572340,"Pantolon"],
  ["Let love destroy you oversize sweatshirt","3.490",51572199,"Sweatshirt"],
  ["Let love destroy u midi crop sweatshirt","3.990",51572159,"Crop"],
  ["Loverboy keten oversize tişört","2.490",51571563,"Tişört"],
  ["In all this chaos I just love u ceket","4.490",51566080,"Ceket"],
  ["Flört club oversize hoodie","3.290",51565944,"Sweatshirt"],
  ["Flört club düşük yaka sweatshirt","3.290",51565886,"Sweatshirt"],
  ["Siyah duck keten şortolon","2.890",51565777,"Şort"],
  ["Flört club siyah pembe forma","2.490",51565659,"Tişört"],
  ["Siyah gabardin cybersigilist crop","2.390",51565611,"Crop"],
  ["Siyah gabardin balon pantolon","2.690",51565576,"Pantolon"],
  ["Flört club tişört forma","2.490",51565521,"Tişört"],
  ["Ekose ipli balon şort","2.490",51565476,"Şort"]
];
const BEST=[51565944,51572199,51573026,51565777,51572923,51565576]; // çok satanlar: gerçek satış verisiyle güncellenecek
// kategori -> kullanılacak fotoğraflar
const POOL={pantolon:["pants","lace","wall"],ceket:["jacket","wall","dj","lace"],sweatshirt:["bw","ninja","angel","pink"],crop:["jacket","pink","bw"],"tişört":["ninja","sweater"],"şort":["pink","wall"]};

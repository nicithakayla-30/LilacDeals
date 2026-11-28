
const photo = (id, w = 700) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`

export const products = [
  {id:1,name:'Mila Knit Cardigan',category:'Tops',price:129000,oldPrice:159000,tag:'Bestseller',color:'Lilac',image:photo('photo-1576566588028-4147f3842f27'),description:'Cardigan rajut lembut dengan potongan santai untuk tampilan manis sehari-hari.'},
  {id:2,name:'Rosie Ribbon Blouse',category:'Tops',price:99000,tag:'New',color:'Pink',image:photo('photo-1654758782849-0a2be98c058f'),description:'Blouse ringan dengan detail pita yang feminin.'},
  {id:3,name:'Cloud Nine Shirt',category:'Tops',price:115000,color:'White',image:photo('photo-1598554747436-c9293d6a588f'),description:'Kemeja basic yang mudah dipadukan untuk berbagai suasana.'},
  {id:4,name:'Daisy Baby Tee',category:'Tops',price:69000,oldPrice:89000,tag:'Sale',color:'Cream',image:photo('photo-1503342217505-b0a15ec3261c'),description:'Baby tee simpel dengan vibe kasual yang cute.'},
  {id:5,name:'Luna Pleated Skirt',category:'Bottoms',price:139000,tag:'Popular',color:'Black',image:photo('photo-1583496661160-fb5886a0aaaa'),description:'Rok pleated dengan siluet flowy dan nyaman.'},
  {id:6,name:'Sunday Wide Pants',category:'Bottoms',price:149000,color:'Beige',image:photo('photo-1687825471124-97b817b0e725'),description:'Celana wide leg dengan potongan relaxed.'},
  {id:7,name:'Mochi Denim Jeans',category:'Bottoms',price:179000,color:'Blue',image:photo('photo-1541099649105-f69ad21f3246'),description:'Denim klasik untuk outfit santai setiap hari.'},
  {id:8,name:'Bloom Mini Dress',category:'Dresses',price:189000,tag:'Bestseller',color:'Pink',image:photo('photo-1515372039744-b8f02a3ae446'),description:'Mini dress floral yang manis untuk hangout.'},
  {id:9,name:'Lavender Day Dress',category:'Dresses',price:199000,color:'Lilac',image:photo('photo-1496747611176-843222e1e57c'),description:'Dress warna lembut dengan tampilan effortless.'},
  {id:10,name:'April Midi Dress',category:'Dresses',price:219000,tag:'New',color:'Cream',image:photo('photo-1539008835657-9e8e9680c956'),description:'Midi dress flowy untuk acara spesial.'},
  {id:11,name:'Mini Cloud Shoulder Bag',category:'Bags',price:159000,color:'White',image:photo('photo-1584917865442-de89df76afd3'),description:'Tas mungil yang praktis dan gampang dipadukan.'},
  {id:12,name:'Cherry Hobo Bag',category:'Bags',price:169000,tag:'Popular',color:'Pink',image:photo('photo-1584917865442-de89df76afd3'),description:'Tas bahu compact untuk daily essentials.'},
  {id:13,name:'Lilac Pouch Bag',category:'Bags',price:119000,color:'Lilac',image:photo('photo-1590874103328-eac38a683ce7'),description:'Pouch bag simpel dengan warna lilac lembut.'},
  {id:14,name:'Everyday Tote',category:'Bags',price:89000,color:'Cream',image:photo('photo-1544816155-12df9643f363'),description:'Tote bag ringan untuk kuliah dan jalan-jalan.'},
  {id:15,name:'Dolly Mary Jane',category:'Shoes',price:199000,tag:'Bestseller',color:'Black',image:photo('photo-1515347619252-60a4bf4fff4f'),description:'Sepatu Mary Jane yang manis dan timeless.'},
  {id:16,name:'Cloud Foam Sneakers',category:'Shoes',price:229000,color:'White',image:photo('photo-1542291026-7eec264c27ff'),description:'Sneakers nyaman untuk aktivitas harian.'},
  {id:17,name:'Ribbon Ballet Flats',category:'Shoes',price:179000,color:'Pink',image:photo('photo-1773520945951-5321a377151a'),description:'Flat shoes feminin dengan aksen pita.'},
  {id:18,name:'Soft Steps Loafers',category:'Shoes',price:209000,color:'Brown',image:photo('photo-1543163521-1bf539c55dd2'),description:'Loafers klasik untuk gaya smart casual.'},
  {id:19,name:'Peony Knit Vest',category:'Tops',price:109000,color:'Pink',image:photo('photo-1618354691373-d851c5c3a990'),description:'Vest rajut yang cocok untuk layering.'},
  {id:20,name:'Buttercream Tank Top',category:'Tops',price:59000,color:'Cream',image:photo('photo-1503341504253-dff4815485f1'),description:'Tank top basic dengan bahan nyaman.'},
  {id:21,name:'Misty Cargo Pants',category:'Bottoms',price:159000,tag:'New',color:'Grey',image:photo('photo-1515886657613-9f3515b0c78f'),description:'Cargo pants modern untuk tampilan street casual.'},
  {id:22,name:'Petal Wrap Skirt',category:'Bottoms',price:129000,color:'Lilac',image:photo('photo-1583496661160-fb5886a0aaaa'),description:'Wrap skirt dengan detail feminin.'},
  {id:23,name:'Sugarplum Sling Bag',category:'Bags',price:149000,color:'Lilac',image:photo('photo-1566150905458-1bf1fc113f0d'),description:'Sling bag mungil untuk melengkapi outfit.'},
  {id:24,name:'Blush Platform Sandals',category:'Shoes',price:189000,color:'Pink',image:photo('photo-1543163521-1bf539c55dd2'),description:'Sandal platform dengan nuansa playful.'},
]

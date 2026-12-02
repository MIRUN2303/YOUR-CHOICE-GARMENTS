window.YCG = {
  businessName: "Your Choice Garments",
  whatsapp: "+918220089690", // VERIFY BEFORE PUBLISHING
  phone: "+918220089690", // VERIFY
  phoneDisplay: "+91 82200 89690",
  phoneSecondary: "+919842230613", // VERIFY
  phoneSecondaryDisplay: "+91 98422 30613",
  email: "yourchoicegarments@hacclothings.com", // confirmed by owner
  hacEmail: "hacclothingtiruppur@gmail.com", // HAC label enquiries
  address: "2, 1st Street, Balamurugan Nagar, Valayankadu, Tiruppur – 641603, Tamil Nadu", // Your Choice Garments
  hacAddress: "No. 17, Krishna Nagar, College Road, Tiruppur – 641603", // printed on the HAC visiting card
  trademarkAddress: "No. 13, Balamurugan Nagar 1st Street, Valayankadu, Gandhi Nagar Post, Tiruppur – 641 603", // from HAC trademark report, pending confirmation
  indiamart: "https://www.indiamart.com/yourchoicegarments/profile.html",
  trustseal: "https://www.indiamart.com/hacclothings/trustseal/",
  instagram: "https://www.instagram.com/hac_clothings/",
  maps: "https://www.google.com/maps/dir/?api=1&destination=11.1187068,77.3221267"
};
function waLink(msg){ return "https://wa.me/"+window.YCG.whatsapp.replace(/\D/g,'')+"?text="+encodeURIComponent(msg); }
function sampleMsg(d){
  return "Hello Your Choice Garments,\n\n"+
  "I would like to request a product sample.\n\n"+
  "Product: "+(d.product||"")+"\n"+
  "Product ID: "+(d.id||"N/A")+"\n"+
  "Size: "+(d.size||"")+"\n"+
  "Colour: "+(d.colour||"")+"\n"+
  "Quantity: "+(d.qty||"1")+"\n"+
  "Customisation: "+(d.custom||"None")+"\n"+
  "Customer Name: "+(d.name||"")+"\n"+
  "Delivery Location: "+(d.location||"")+"\n"+
  "WhatsApp Number: "+(d.phone||"")+"\n\n"+
  "Please confirm the sample manufacturing cost and payment details.\n\n"+
  "I understand that eligible sample manufacturing costs will be adjusted against my final bulk order invoice if I proceed with the bulk order.\n\n"+
  "Thank you.";
}
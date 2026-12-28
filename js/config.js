window.YCG = {
  businessName: "Your Choice Garments",
  whatsapp: "+917948549522", // VERIFY BEFORE PUBLISHING
  phone: "+917948549522", // VERIFY
  phoneDisplay: "+91 79485 49522",
  phoneSecondary: "+918220089690", // VERIFY
  phoneSecondaryDisplay: "+91 82200 89690",
  email: "info@ycgarments.in", // confirmed by owner
  hacEmail: "hacclothingtiruppur@gmail.com", // HAC label enquiries
  address: "2, 1st Street, Balamurugan Nagar, Valayankadu, Tiruppur – 641603, Tamil Nadu", // Your Choice Garments
  hacAddress: "No. 17, Krishna Nagar, College Road, Tiruppur – 641603", // printed on the HAC visiting card
  trademarkAddress: "No. 13, Balamurugan Nagar 1st Street, Valayankadu, Gandhi Nagar Post, Tiruppur – 641 603", // from HAC trademark report, pending confirmation
  indiamart: "https://www.indiamart.com/yourchoicegarments/profile.html",
  trustseal: "https://www.indiamart.com/hacclothings/trustseal/",
  instagram: "https://www.instagram.com/hac_clothings/",
  instagramYcg: "https://www.instagram.com/yourchoicegarments.in/",
  maps: "https://www.google.com/maps/dir/?api=1&destination=11.1186053,77.3220922",
  // Google Places API (New) key for the live reviews refresh on the homepage.
  // Leave empty to use the bundled Google review snapshot; restrict the key to this site.
  placesApiKey: "",
  // Google Maps JavaScript API key for the store locator on /contact.
  // Leave empty to keep the plain embed map; paste a key to switch to the locator.
  mapsApiKey: "",
  // Enquiry log (Google Sheet). Apps Script web app URL, see tools/ENQUIRY-SHEET-SETUP.md.
  enquirySheet: "https://script.google.com/macros/s/AKfycbzH0p_CqPKdgf-K3ditPMrhYbL8SKbFLTtKF64utSWHHhl4TiV7VIaDe2D1gBmAR_M/exec",
  enquirySheetToken: "ycg-enq-7f3a91c4"
};
function waLink(msg){ return "https://wa.me/"+window.YCG.whatsapp.replace(/\D/g,'')+"?text="+encodeURIComponent(msg); }
function sendEnquiryToSheet(type, data){
  const url = window.YCG.enquirySheet;
  if(!url) return;
  // Remember a name and number once given in a form, so later WhatsApp taps
  // from any page can be attributed. Cleared by the visitor's browser settings.
  let known = {};
  try{ known = JSON.parse(localStorage.getItem('ycgEnquiry') || '{}'); }catch(e){}
  if(data.name && data.phone){
    try{ localStorage.setItem('ycgEnquiry', JSON.stringify({name:data.name, phone:data.phone})); }catch(e){}
  }
  const payload = Object.assign({
    token: window.YCG.enquirySheetToken,
    type: type,
    page: location.pathname,
    // Destination WhatsApp number the message is sent to.
    waTo: window.YCG.whatsapp,
    name: known.name || '',
    phone: known.phone || ''
  }, data);
  try{
    // no-cors + keepalive: fire and forget, survives the WhatsApp navigation.
    fetch(url, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: {"Content-Type": "text/plain;charset=utf-8"},
      body: JSON.stringify(payload)
    }).catch(()=>{});
  }catch(e){}
}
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
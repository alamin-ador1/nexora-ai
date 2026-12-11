// ============================================================
// SITE SETTINGS
// ============================================================
export const WA = "8801995898170";
export const WA_LINK = "https://wa.me/message/ZBPTXZ5AGFSLN1";
export const FB_LINK = "https://www.facebook.com/share/1G6ZxxzreU/";
// Payment numbers shown in the order form
export const PAY = { "Bank transfer": "2165213019363", bKash: "01795570892", Upay: "01795570892", Nagad: "01995898170", Rocket: "01995898170" };
export const BANK = { name: "Prime Bank PLC.", account: "2165213019363", holder: "MD. AL AMIN", branch: "Bashundhara Branch, Dhaka North", routing: "170260554" };
// Google Sheet order log: paste your Apps Script web app URL (see orders-apps-script.gs). Empty = off.
export const ORDERS_URL = "";
// Visitor stats: Google Analytics 4 ID (G-XXXXXXXXXX) and/or Facebook Pixel ID. Empty = off.
export const GA_ID = "";
export const FB_PIXEL = "";

export const tk = n => "৳" + n.toLocaleString("en-US");
export const track = (ga, fb, data) => { try { if (window.gtag) window.gtag("event", ga, data); if (window.fbq) window.fbq("track", fb, data); } catch (e) {} };

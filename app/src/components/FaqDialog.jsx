import { forwardRef } from "react";

const FAQ = [
  ["কোন Email এ Active হবে?", "আপনার নিজের Personal Gmail/Email এ Active করে দেওয়া হবে, আলাদা account লাগবে না।", true],
  ["Warranty কি?", "If the plan stops working during the paid period, we fix it or replace it at no extra cost."],
  ["কতক্ষণে Active হয়?", "Usually activated within a few hours after payment confirmation."],
  ["Payment করার পর কী করতে হবে?", "Order form এ Transaction ID দিয়ে \"অর্ডার কনফার্ম করুন\" চাপুন। WhatsApp এ order চলে আসবে, আমরা payment verify করে activation শুরু করব।", true]
];

const TERMS = [
  ["1. অর্ডার ও অ্যাক্টিভেশন", ["Claude Pro 1 Year প্যাক 12 মাসের জন্য, বাকি সব প্যাক 1 মাসের জন্য।", "Claude Max ও Claude Pro 1 Year এ শুধু Bank transfer এ পেমেন্ট নেওয়া হয়।", "Payment confirm হওয়ার পর সাধারণত কয়েক ঘণ্টার মধ্যে প্ল্যান Active করে দেওয়া হয়।", "সব প্ল্যান আপনার নিজের Personal Email এ Active করা হয়।"]],
  ["2. Payment", ["Prime Bank, bKash, Upay, Nagad বা Rocket এ শুধু Send Money / Transfer করুন। Cash Out বা Payment অপশন ব্যবহার করবেন না।", "অর্ডারের সময় সঠিক নাম্বার/Account ও Transaction ID দিন। ভুল তথ্য দিলে অর্ডার confirm করতে দেরি হতে পারে।"]],
  ["3. Warranty", ["পুরো 1 মাস মেয়াদের মধ্যে প্ল্যান কাজ না করলে আমরা ঠিক করে দেব অথবা রিপ্লেস করে দেব, কোনো অতিরিক্ত টাকা লাগবে না।", "Warranty পাবেন না যদি আপনি নিজে পাসওয়ার্ড/Email পরিবর্তন করেন, অথবা AI কোম্পানির নিয়ম ভাঙার কারণে অ্যাকাউন্ট বন্ধ হয়।"]],
  ["4. রিফান্ড", ["প্ল্যান Active করার আগে অর্ডার বাতিল করলে পুরো টাকা ফেরত।", "Active হওয়ার পর রিফান্ড হয় না, তবে সমস্যা হলে Warranty অনুযায়ী ঠিক বা রিপ্লেস করা হবে।", "আমরা Active করতে না পারলে পুরো টাকা ফেরত দেওয়া হবে।", "রিফান্ড যে মাধ্যমে টাকা পাঠিয়েছিলেন সেই মাধ্যমেই ফেরত দেওয়া হয়।"]],
  ["5. অন্যান্য", ["Nexora AI একটি স্বাধীন রিসেলার। আমরা যেসব AI কোম্পানির প্ল্যান বিক্রি করি, তাদের সাথে আমাদের কোনো সম্পর্ক নেই।", "AI কোম্পানিগুলো নিজেদের ফিচার বা লিমিট পরিবর্তন করতে পারে। সেটা আমাদের নিয়ন্ত্রণে নেই।", "যেকোনো সমস্যায় WhatsApp করুন: 01995898170"]]
];

const FaqDialog = forwardRef(function FaqDialog({ close }, ref) {
  return (
    <dialog className="dlg" id="faqDlg" aria-labelledby="faqT" ref={ref} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="dlgh"><h3 id="faqT">FAQ <span className="bn">· সাধারণ প্রশ্ন</span></h3><button type="button" className="dlgx" aria-label="Close" onClick={close}>✕</button></div>
      <div className="dlgb" id="faq">
        <div>{FAQ.map(([q, a, bn]) => <details key={q} open={q === FAQ[0][0] ? true : undefined}><summary>{q}</summary><p className={bn ? "bn" : undefined}>{a}</p></details>)}</div>
        <details className="terms bn" id="terms"><summary>শর্তাবলী ও রিফান্ড নীতি</summary>
          {TERMS.map(([h, items]) => <div key={h}><h4>{h}</h4><ul>{items.map(x => <li key={x}>{x}</li>)}</ul></div>)}
        </details>
      </div>
    </dialog>
  );
});
export default FaqDialog;

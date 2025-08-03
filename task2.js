// Problem 02 : প্রোডাক্ট ট্যাগিং
// একটি অনলাইন স্টোরের জন্য আপনাকে একটি প্রোগ্রাম লিখতে হবে (productDescription) যেটা (স্ট্রিং) ইনপুট নেবে যা প্রোডাক্ট details দেখে স্বয়ংক্রিয়ভাবে কিছু ট্যাগ (Tag) অ্যাড করবে। যেমনঃ

// details

// যদি details এ "cotton" শব্দটি থাকে , তাহলে প্রোগ্রাম আউটপুটে দেখাবে "Material: Cotton".

// যদি details এ "sale" শব্দটি থাকে , তাহলে প্রোগ্রাম আউটপুটে দেখাবে "Category: Sale Item".

// যদি details এ "new arrival"  শব্দ থাকে, তাহলে প্রোগ্রাম আউটপুটে দেখাবে "Status: New Arrival".

// যদি details এ "limited edition"  শব্দগুচ্ছ থাকে, তাহলে প্রোগ্রাম আউটপুটে দেখাবে "Availability: Limited".

// যদি কোনো শর্তই পূরণ না হয়, তাহলে একটি ডিফল্ট ট্যাগ "Tag: General"

// ADVANCED: কেস ইনসেনসিটিভ Handle করো।

let details = 'This is a T-shart. it is made with cotton '
let convertDetails = details.toLocaleLowerCase();
if (convertDetails.includes('cotton')) {
    console.log('Material: Cotton')
}
if (convertDetails.includes('sale')) {
    console.log('Category: Sale Item')
}
if (convertDetails.includes('new arrival')) {
    console.log('Status: New Arrival')
}
if (convertDetails.includes('limited edition')) {
    console.log('Availability: Limited')
}
if (convertDetails.includes('cotton') ||
    convertDetails.includes('sale') ||
    convertDetails.includes('new arrival') ||
    convertDetails.includes('limited edition')) {

} else {
    console.log('Tag: General');
}

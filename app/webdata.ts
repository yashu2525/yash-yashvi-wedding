/* =========================================================
   CLIENT DATA FILE
   New client mate aa file ma names, dates, photos, venues,
   events ane bilingual website text badlo. page.tsx ma design/code chhe.
========================================================= */

// Shared bilingual text types used by page.tsx
export type Lang = "en" | "gu";
export type Bi = { en: string; gu: string };
/* =========================================================
   CLIENT CONFIG
   Navi invitation mate fakt aa section badlo.
========================================================= */
export const WEDDING_DATE = new Date("2027-01-29T17:15:00+05:30"); // Pheras
export const SHORT_DATE = "29 · 01 · 2027";
export const COUPLE_PHOTO = "/images/yash.webp"; // <- couple/groom photo ahi muko
export const COUPLE_PHOTO_ALT = "Dhruvi and Nikunj";

export const BRIDE = {
  name: { en: "Dhruvi", gu: "ધ્રુવી" },
  parents: { en: "Vanitaben & Nileshbhai", gu: "વનિતાબેન અને નિલેશભાઈ" },
  initial: "D",
};
export const GROOM = {
  name: { en: "Nikunj", gu: "નિકુંજ" },
  parents: { en: "Taramatiben & Dharmendrabhai", gu: "તારામતીબેન અને ધર્મેન્દ્રભાઈ" },
  initial: "N",
};

const OM_BUNGLOWS = {
  venue: "Om Bunglows",
  address: "23, Om Bunglows, Opp. Navyug School, Viramgam",
  map: "https://maps.app.goo.gl/By1iuzFuZFrLtPrb6",
};
const KANKUBA = {
  venue: "Kankuba Farmhouse Partyplot",
  address: "Viramgam",
  map: "https://www.google.com/maps/search/?api=1&query=Kankuba+Farmhouse+Partyplot+Viramgam",
};

export type EventItem = {
  icon: string;
  time: Bi;
  title: Bi;
  desc: Bi;
  dress: Bi;
  venue: string;
  address: string;
  map: string;
};
export type DayItem = { label: Bi; date: Bi; events: EventItem[] };

export const DAYS: DayItem[] = [
  {
    label: {
      en: "DAY ONE · THURSDAY, 28 JANUARY 2027",
      gu: "પહેલો દિવસ · ગુરુવાર, ૨૮ જાન્યુઆરી ૨૦૨૭",
    },
    date: { en: "Thursday, 28 January 2027", gu: "ગુરુવાર, ૨૮ જાન્યુઆરી ૨૦૨૭" },
    events: [
      {
        icon: "✦",
        time: { en: "2:45 PM ONWARDS", gu: "બપોરે ૨:૪૫ થી" },
        title: { en: "Mandap Muhurat", gu: "માંડવા મુહૂર્ત" },
        desc: {
          en: "An auspicious Ganesh puja blesses the mandap as the wedding festivities begin.",
          gu: "શુભ ગણેશ પૂજા સાથે માંડવાનું મુહૂર્ત થાય છે અને લગ્નોત્સવની શરૂઆત થાય છે.",
        },
        dress: { en: "Traditional Indian", gu: "પરંપરાગત ભારતીય" },
        ...OM_BUNGLOWS,
      },
      {
        icon: "❋",
        time: { en: "9:00 PM ONWARDS", gu: "રાત્રે ૯:૦૦ થી" },
        title: { en: "Garba", gu: "ગરબા" },
        desc: {
          en: "A joyous night of dhol, dandiya and swirling garba under the stars.",
          gu: "ઢોલ, દાંડિયા અને ગરબાની રમઝટ સાથે તારાઓ નીચે આનંદભરી રાત.",
        },
        dress: { en: "Chaniya Choli & Kediyu", gu: "ચણિયા ચોળી અને કેડિયું" },
        ...KANKUBA,
      },
    ],
  },
  {
    label: {
      en: "DAY TWO · FRIDAY, 29 JANUARY 2027",
      gu: "બીજો દિવસ · શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭",
    },
    date: { en: "Friday, 29 January 2027", gu: "શુક્રવાર, ૨૯ જાન્યુઆરી ૨૦૨૭" },
    events: [
      {
        icon: "❀",
        time: { en: "10:00 AM ONWARDS", gu: "સવારે ૧૦:૦૦ થી" },
        title: { en: "Mameru", gu: "મામેરું" },
        desc: {
          en: "The bride’s maternal family arrives with gifts, sweets and heartfelt blessings.",
          gu: "કન્યાના મોસાળ પક્ષ તરફથી ભેટ, મીઠાઈ અને હૃદયપૂર્વકના આશીર્વાદ સાથે મામેરું.",
        },
        dress: { en: "Traditional Indian", gu: "પરંપરાગત ભારતીય" },
        ...KANKUBA,
      },
      {
        icon: "❧",
        time: { en: "5:15 PM ONWARDS", gu: "સાંજે ૫:૧૫ થી" },
        title: { en: "Wedding Ceremony (Pheras)", gu: "લગ્ન વિધિ (ફેરા)" },
        desc: {
          en: "Dhruvi & Nikunj take the seven sacred vows around the holy fire.",
          gu: "ધ્રુવી અને નિકુંજ પવિત્ર અગ્નિની સાક્ષીએ સાત ફેરા લે છે.",
        },
        dress: { en: "Royal Traditional", gu: "રોયલ પરંપરાગત" },
        ...KANKUBA,
      },
    ],
  },
];

export const COUNT_LABELS: Record<"days" | "hours" | "minutes" | "seconds", Bi> = {
  days: { en: "days", gu: "દિવસ" },
  hours: { en: "hours", gu: "કલાક" },
  minutes: { en: "minutes", gu: "મિનિટ" },
  seconds: { en: "seconds", gu: "સેકન્ડ" },
};



// All bilingual page copy lives here so a new client only needs data edits.
export const UI_TEXT = {
  text02: { en: "A WEDDING INVITATION", gu: "લગ્ન આમંત્રણ" },
  text03: { en: "TOUCH TO OPEN YOUR INVITATION", gu: "આમંત્રણ ખોલવા સ્પર્શ કરો" },
  text04: { en: "THE INVITATION", gu: "આમંત્રણ" },
  text05: { en: "THE CELEBRATION", gu: "ઉજવણી" },
  text06: { en: "29 JANUARY 2027", gu: "૨૯ જાન્યુઆરી ૨૦૨૭" },
  text07: {
                en: "With the divine blessings of Lord Ganesha and the love of our families, we joyfully invite you to celebrate the wedding of",
                gu: "શ્રી ગણેશજીના આશીર્વાદ અને પરિવારજનોના પ્રેમ સાથે, નીચે જણાવેલ વર-વધૂના શુભ લગ્ન પ્રસંગે આપને સહર્ષ આમંત્રણ છે",
              },
  text08: { en: "Daughter of", gu: "સુપુત્રી" },
  text09: { en: "Son of", gu: "સુપુત્ર" },
  text10: {
                en: "Two hearts. One beautiful journey.",
                gu: "બે હૃદય. એક સુંદર સફર.",
              },
  text11: {
                en: "A lifetime of love begins here.",
                gu: "જીવનભરના પ્રેમની શરૂઆત અહીંથી.",
              },
  text12: { en: "FRIDAY", gu: "શુક્રવાર" },
  text13: { en: "JANUARY", gu: "જાન્યુઆરી" },
  text14: { en: "2027", gu: "૨૦૨૭" },
  text15: { en: "DISCOVER OUR INVITATION", gu: "આમંત્રણ જુઓ" },
  text16: { en: "TAP TO REVEAL INSTEAD", gu: "સીધું જોવા ટેપ કરો" },
  text17: { en: "THE BEGINNING OF FOREVER", gu: "સાથે જીવનની શરૂઆત" },
  text18: { en: "SCROLL TO EXPLORE", gu: "નીચે સ્ક્રોલ કરો" },
  text19: { en: "A JOYOUS CELEBRATION AWAITS", gu: "આનંદમય ઉજવણી આપની રાહ જુએ છે" },
  text20: { en: "With hearts full of joy,", gu: "હર્ષભર્યા હૃદયથી," },
  text21: { en: "we invite you", gu: "અમે આપને આમંત્રિત કરીએ છીએ" },
  text22: {
              en: "Together with our families, we invite you to join us as we celebrate love, laughter, and the beginning of our forever. Your blessings and presence will make our day truly unforgettable.",
              gu: "અમારા પરિવારજનો સાથે મળીને, પ્રેમ, હાસ્ય અને અમારા નવા જીવનની શરૂઆતની ઉજવણીમાં આપને જોડાવા વિનંતી છે. આપના આશીર્વાદ અને હાજરી અમારા દિવસને યાદગાર બનાવશે.",
            },
  text23: { en: "THE COUNTDOWN TO OUR FOREVER", gu: "અમારા શુભ દિવસની ગણતરી" },
  text24: { en: "With love & gratitude,", gu: "પ્રેમ અને આભાર સાથે," },
  text25: { en: "Join us for", gu: "અમારી સાથે જોડાઓ" },
  text26: { en: "Wedding Events", gu: "લગ્ન કાર્યક્રમ" },
  text27: {
                  en: "Two days of rituals, music and blessings in Viramgam.",
                  gu: "વિરમગામમાં બે દિવસ સુધી વિધિ, સંગીત અને આશીર્વાદની ઉજવણી.",
                },
  text28: { en: "Dress code", gu: "પહેરવેશ" },
  text29: { en: "GET DIRECTIONS", gu: "દિશા મેળવો" },
  text30: {
                en: "YOUR PRESENCE WILL MAKE OUR CELEBRATION COMPLETE",
                gu: "આપની હાજરી અમારી ઉજવણીને પૂર્ણ કરશે",
              },
  text31: { en: "ONE LOVE · ONE LIFE · FOREVER", gu: "એક પ્રેમ · એક જીવન · સદાકાળ" },
} as const;

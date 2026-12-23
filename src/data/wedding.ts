export interface WeddingEventItem {
  id: string;
  title: string;
  sanskritSub: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  attire: string;
  description: string;
  illustration: string;
  startIso: string;
  endIso: string;
}

export interface DressCodeSlide {
  id: string;
  eventTitle: string;
  subtitle: string;
  fabricNote: string;
  menTip: string;
  womenTip: string;
  image: string;
  swatches: { name: string; hex: string }[];
}

export interface StoryPhoto {
  id: string;
  image: string;
  caption: string;
  location: string;
  date: string;
}

export interface WeddingConfig {
  couple: {
    groomFirst: string;
    groomFull: string;
    groomBio: string;
    groomParents: string;
    groomGrandparents: string;
    brideFirst: string;
    brideFull: string;
    brideBio: string;
    brideParents: string;
    brideGrandparents: string;
    initials: string;
    hashtag: string;
  };
  ceremony: {
    invocation: string;
    tagline: string;
    dateDisplay: string;
    muhuratDisplay: string;
    countdownTargetIso: string;
    city: string;
    venueName: string;
    venueAddress: string;
    mapsQuery: string;
    mapsEmbedUrl: string;
    mapsDirectUrl: string;
  };
  media: {
    gateMobileVideo: string;
    gateDesktopVideo: string;
    gateMobilePoster: string;
    gateDesktopPoster: string;
    heroMobilePoster: string;
    heroDesktopPoster: string;
    heroDesktopLoop: string;
    gateBellsAudio: string;
    ambientMusicAudio: string;
    waxSealPng: string;
    groomPortrait: string;
    bridePortrait: string;
    venueIllustration: string;
    closingLotus: string;
  };
  events: WeddingEventItem[];
  dressCode: DressCodeSlide[];
  travel: {
    airport: { title: string; detail: string; note: string };
    rail: { title: string; detail: string; note: string };
    hospitality: { title: string; detail: string; note: string };
  };
  gallery: StoryPhoto[];
  compliments: string[];
  rsvpEndpointUrl: string;
}

export const WEDDING: WeddingConfig = {
  couple: {
    groomFirst: "Aarav",
    groomFull: "Aarav Singhania",
    groomBio:
      "An architect with a quiet fondness for old sandstone courtyards, morning filter coffee, and timeless Hindustani ragas.",
    groomParents: "Smt. Sunita & Shri Rajendra Singhania",
    groomGrandparents: "With the heavenly blessings of Late Smt. Kamla & Shri Harihar Singhania",
    brideFirst: "Meera",
    brideFull: "Meera Rathore",
    brideBio:
      "A textile conservator who collects heirloom Banarasi weaves, handwritten postcards, and golden-hour sunsets by the lake.",
    brideParents: "Smt. Kavita & Shri Devendra Rathore",
    brideGrandparents: "With the blessings of Smt. Gayatri & Shri Mahendra Rathore",
    initials: "A & M",
    hashtag: "#AaravKiMeera"
  },
  ceremony: {
    invocation: "॥ श्री गणेशाय नमः ॥",
    tagline: "Together with our families, we invite you to our Shubh Vivah",
    dateDisplay: "14 February 2027",
    muhuratDisplay: "Phere at Sunset · 5:30 PM IST",
    countdownTargetIso: "2027-02-14T17:30:00+05:30",
    city: "Udaipur, Rajasthan",
    venueName: "The Aravali Heritage Palace",
    venueAddress: "Pichola Lakefront Road, Udaipur, Rajasthan 313001",
    mapsQuery: "Lake Pichola, Udaipur, Rajasthan",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Lake+Pichola+Udaipur+Rajasthan&output=embed",
    mapsDirectUrl:
      "https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan"
  },
  media: {
    gateMobileVideo: "./media/gate_mobile.mp4",
    gateDesktopVideo: "./media/gate_desktop.mp4",
    gateMobilePoster: "./media/gate_mobile_start.webp",
    gateDesktopPoster: "./media/gate_desktop_start.webp",
    heroMobilePoster: "./media/hero_courtyard_mobile.webp",
    heroDesktopPoster: "./media/hero_courtyard_desktop.webp",
    heroDesktopLoop: "./media/hero_desktop_loop.mp4",
    gateBellsAudio: "./audio/gate_bells.mp3",
    ambientMusicAudio: "./audio/ambience.mp3",
    waxSealPng: "./art/wax_seal.png",
    groomPortrait: "./art/groom_portrait.webp",
    bridePortrait: "./art/bride_portrait.webp",
    venueIllustration: "./art/venue_palace.webp",
    closingLotus: "./art/closing_lotus.webp"
  },
  events: [
    {
      id: "haldi",
      title: "Haldi & Choora",
      sanskritSub: "हल्दी उत्सव",
      dateLabel: "Friday, 12 Feb 2027",
      timeLabel: "11:00 AM Onwards",
      venue: "Surya Courtyard",
      attire: "Sunlit Marigold & Ivory",
      description:
        "A joyful sunlit morning of turmeric blessings, floral showers, folk songs, and warm brass urlis filled with mogra.",
      illustration: "./art/event_haldi.webp",
      startIso: "20270212T110000",
      endIso: "20270212T143000"
    },
    {
      id: "mehendi",
      title: "Mehendi Carnival",
      sanskritSub: "मेहंदी मिलन",
      dateLabel: "Friday, 12 Feb 2027",
      timeLabel: "4:00 PM Onwards",
      venue: "Bagh-e-Lotus Lawns",
      attire: "Pichwai Emerald & Mint",
      description:
        "Handcrafted Jaipur henna, lac bangles, cold-pressed rose sherbet, and acoustic folk music overlooking the lake.",
      illustration: "./art/event_mehendi.webp",
      startIso: "20270212T160000",
      endIso: "20270212T193000"
    },
    {
      id: "sangeet",
      title: "Sangeet Sandhya",
      sanskritSub: "संगीत संध्या",
      dateLabel: "Saturday, 13 Feb 2027",
      timeLabel: "7:30 PM Onwards",
      venue: "Darbar Sheesh Mahal",
      attire: "Jewel Tones & Zari Silk",
      description:
        "An enchanted night beneath antique chandeliers with family performances, dholak rhythms, and celebratory feasting.",
      illustration: "./art/event_sangeet.webp",
      startIso: "20270213T193000",
      endIso: "20270213T233000"
    },
    {
      id: "baraat",
      title: "Baraat Swagat",
      sanskritSub: "बारात स्वागत",
      dateLabel: "Sunday, 14 Feb 2027",
      timeLabel: "4:00 PM Sharp",
      venue: "Haveli Hathi Pol Gate",
      attire: "Traditional Safas & Heritage Silhouettes",
      description:
        "A royal vintage procession arriving with brass band, rose petals, and warm saffron welcomes at the palace gates.",
      illustration: "./art/event_baraat.webp",
      startIso: "20270214T160000",
      endIso: "20270214T171500"
    },
    {
      id: "pheras",
      title: "Varmala & Pheras",
      sanskritSub: "शुभ विवाह",
      dateLabel: "Sunday, 14 Feb 2027",
      timeLabel: "5:30 PM Sunset",
      venue: "Jal Mandap Pavilion",
      attire: "Sindoor Maroon, Ivory & Antique Gold",
      description:
        "Seven sacred vows around the ceremonial agni as twilight settles over Lake Pichola and temple bells chime.",
      illustration: "./art/event_pheras.webp",
      startIso: "20270214T173000",
      endIso: "20270214T200000"
    },
    {
      id: "reception",
      title: "Ashirwad Dinner",
      sanskritSub: "आशीर्वाद भोज",
      dateLabel: "Sunday, 14 Feb 2027",
      timeLabel: "8:30 PM Onwards",
      venue: "Pichola Candlelight Terrace",
      attire: "Royal Heritage Formal",
      description:
        "A seven-course royal Mewari feast under a canopy of starlight, brass candelabras, and warm live sitar.",
      illustration: "./art/event_reception.webp",
      startIso: "20270214T203000",
      endIso: "20270214T233000"
    }
  ],
  dressCode: [
    {
      id: "dc-haldi",
      eventTitle: "Haldi & Mehendi",
      subtitle: "Sunlit Heritage Cotton & Silk",
      fabricNote: "Chanderi, Kota Doria & Fresh Floral Accents",
      menTip: "Ivory or mustard cotton kurta with woven Nehru jacket",
      womenTip: "Marigold or emerald organza sarees, lehengas & floral jewellery",
      image: "./art/couture_haldi.webp",
      swatches: [
        { name: "Haldi Saffron", hex: "#E5A023" },
        { name: "Mogra Ivory", hex: "#F5EBDC" },
        { name: "Pichwai Emerald", hex: "#1B5E46" },
        { name: "Mango Leaf", hex: "#5F7A3E" }
      ]
    },
    {
      id: "dc-sangeet",
      eventTitle: "Sangeet Sandhya",
      subtitle: "Midnight Velvet & Mirror Craft",
      fabricNote: "Raw Silk, Hand-Embroidered Zari & Bandhani",
      menTip: "Deep plum or midnight achkan / embroidered bandhgala",
      womenTip: "Shimmery jewel-toned lehengas or draped metallic sarees",
      image: "./art/couture_sangeet.webp",
      swatches: [
        { name: "Royal Plum", hex: "#4D1734" },
        { name: "Midnight Peacock", hex: "#133B4A" },
        { name: "Antique Zari", hex: "#C9A24D" },
        { name: "Rose Quartz", hex: "#B96C75" }
      ]
    },
    {
      id: "dc-wedding",
      eventTitle: "Varmala & Pheras",
      subtitle: "Timeless Banarasi & Temple Gold",
      fabricNote: "Katan Silk, Tissue Brocade & Heirloom Jewellery",
      menTip: "Ivory or beige sherwani paired with a crimson or gold safa",
      womenTip: "Traditional silk sarees or classic lehengas in warm hues",
      image: "./art/couture_wedding.webp",
      swatches: [
        { name: "Sindoor Maroon", hex: "#5D101E" },
        { name: "Kagzi Cream", hex: "#EFE1C8" },
        { name: "Temple Gold", hex: "#D7B463" },
        { name: "Lotus Rose", hex: "#C25B6B" }
      ]
    },
    {
      id: "dc-reception",
      eventTitle: "Ashirwad Dinner",
      subtitle: "Candlelit Royal Evening",
      fabricNote: "Velvet Shawls, Brocade & Fine Pashmina",
      menTip: "Classic black, ivory or charcoal bandhgala with pocket square",
      womenTip: "Regal silk sarees or pastel/gold evening ensembles + shawl",
      image: "./art/couture_reception.webp",
      swatches: [
        { name: "Velvet Wine", hex: "#3B0A14" },
        { name: "Champagne Silk", hex: "#DFC9A4" },
        { name: "Brushed Bronze", hex: "#8E6924" },
        { name: "Obsidian Ink", hex: "#23191B" }
      ]
    }
  ],
  travel: {
    airport: {
      title: "By Air",
      detail: "Maharana Pratap Airport (UDR)",
      note: "40 mins private palace shuttle from arrivals; share flight details in RSVP."
    },
    rail: {
      title: "By Rail",
      detail: "Udaipur City Junction (UDZ)",
      note: "18 mins from Lake Pichola; heritage hotel hosts greet every train."
    },
    hospitality: {
      title: "Stay & Weather",
      detail: "14°C Evenings · 25°C Afternoons",
      note: "Check-in from 12:00 PM on 12 Feb. Please pack a light pashmina shawl for lakeside nights."
    }
  },
  gallery: [
    {
      id: "g1",
      image: "./art/gallery_1.webp",
      caption: "Where architecture met heirloom weaves",
      location: "Amer Courtyard, Jaipur",
      date: "October 2025"
    },
    {
      id: "g2",
      image: "./art/gallery_2.webp",
      caption: "Quiet sunset conversations over Lake Pichola",
      location: "Badi Pal, Udaipur",
      date: "January 2026"
    },
    {
      id: "g3",
      image: "./art/gallery_3.webp",
      caption: "When both families said yes over cardamom chai",
      location: "Rathore Haveli, Jodhpur",
      date: "April 2026"
    },
    {
      id: "g4",
      image: "./art/gallery_4.webp",
      caption: "Counting the days until our seven vows",
      location: "Jagmandir Terrace",
      date: "November 2026"
    }
  ],
  compliments: [
    "Shri Vikram & Smt. Anjali Singhania",
    "Col. Raghav & Smt. Nandini Rathore",
    "The Extended Singhania & Rathore Parivar"
  ],
  // Optional: paste your Google Apps Script Web App URL or Supabase REST endpoint here
  rsvpEndpointUrl: ""
};

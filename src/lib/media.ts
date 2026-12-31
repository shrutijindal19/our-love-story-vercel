/**
 * Every photo and the background music of the scrapbook.
 * Replace a file here and it changes everywhere it is used.
 */
import couple1 from "@/assets/WhatsApp Image 2026-12-30 at 11.18.43 PM.jpeg";
import couple2 from "@/assets/WhatsApp Image 2026-12-31 at 11.06.34 PM.jpeg";
import couple3 from "@/assets/WhatsApp Image 2026-12-31 at 11.06.35 PM.jpeg";
import couple4 from "@/assets/WhatsApp Image 2026-12-31 at 11.06.35 PM (1).jpeg";
import couple5 from "@/assets/WhatsApp Image 2026-12-31 at 11.06.35 PM (2).jpeg";
import couple6 from "@/assets/WhatsApp Image 2026-12-31 at 11.06.36 PM.jpeg";
import couple7 from "@/assets/WhatsApp Image 2026-12-31 at 11.06.36 PM (1).jpeg";
import couple8 from "@/assets/WhatsApp Image 2026-12-31 at 11.07.06 PM.jpeg";
import couple9 from "@/assets/WhatsApp Image 2026-12-30 at 11.19.02 PM.jpeg";
import couple10 from "@/assets/WhatsApp Image 2026-12-30 at 11.26.11 PM (4).jpeg";
import couple11 from "@/assets/WhatsApp Image 2026-12-30 at 11.26.11 PM (5).jpeg";
import couple12 from "@/assets/WhatsApp Image 2026-12-30 at 11.26.11 PM (6).jpeg";
import couple13 from "@/assets/WhatsApp Image 2026-12-30 at 11.26.11 PM (7).jpeg";
import us1 from "@/assets/us-1.jpg.asset.json";
import us2 from "@/assets/us-2.jpg.asset.json";
import us3 from "@/assets/us-3.jpg.asset.json";
import us4 from "@/assets/us-4.jpg.asset.json";
import us5 from "@/assets/us-5.jpg.asset.json";
import us6 from "@/assets/us-6.jpg.asset.json";
import heartPhoto from "@/assets/heart-photo.jpg.asset.json";
import music from "@/assets/romantic-instrumental.mp3.asset.json";

export const PHOTOS = {
  // Page 1: three Polaroids above the title and three below.
  welcomeTop: [us1.url, us2.url, us3.url],
  welcomeBottom: [us4.url, us5.url, us6.url],
  // Page 3: the photo inside the heart frame.
  passcodeHeart: heartPhoto.url,
  finalPolaroid: couple4,
    memories: [
    couple1,
    couple2,
    couple3,
    couple4,
    couple5,
    couple6,
    couple7,
    couple8,
    couple9,
    couple10,
    couple11,
    couple12,
    couple13,
  ],
};

export const MUSIC_URL = music.url;

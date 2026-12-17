/**
 * Everything the school will want to edit lives in this file:
 * photos and videos, levels, fees, staff and contact details.
 */

/** The same number with the country code, for the Call and WhatsApp buttons. */
const number = "250788471735";
export const telHref = `tel:+${number}`;
export const whatsappHref = `https://wa.me/${number}?text=${encodeURIComponent("Hello, I have a question about Saint Vincent Pallotti School.")}`;

export const school = {
  name: "Saint Vincent Pallotti School",
  motto: "Striving Beyond",
  place: "Masaka, Kicukiro, Kigali",
  // The live web address, for example "https://example.rw". Needed for link previews on WhatsApp and Facebook.
  website: "",
  // Leave empty until confirmed. Empty values are not shown on the site.
  phone: "0788 471 735",
  email: "",
  instagram: "https://www.instagram.com/saintvincentpallottimasaka/",
  facebook: "https://www.facebook.com/SaintVincentPallottiNurserySchoolMasaka/",
};

/* ---------- Photos and videos ----------
   To use your own: put files in /public/media and write src: "/media/name.jpg".
   For a clip: { type: "video", src: "/media/name.mp4", alt: "..." }            */
export type Photo = { type: "image"; src: string; alt: string; focus?: string };
export type Clip = { type: "video"; src: string; alt: string; poster?: string };
export type Media = Photo | Clip;

export const media = {
  pupils: { type: "image", src: "/media/Masaka1.jpg", alt: "Pupils in white uniform shirts seated together at a school celebration", focus: "58% 50%" },
  pupilsLeft: { type: "image", src: "/media/Masaka1.jpg", alt: "Rows of pupils smiling towards the camera", focus: "26% 50%" },
  mass: { type: "image", src: "/media/Masaka2.jpg", alt: "Two pupils present the offertory to the Cardinal during Mass at the school", focus: "48% 50%" },
  ceremony: { type: "image", src: "/media/Masaka3.jpg", alt: "The school community gathered under tents for the 2022 inauguration", focus: "50% 50%" },
  campus: { type: "image", src: "/media/Masaka4.jpg", alt: "The school's multi-storey classroom building in Masaka", focus: "22% 50%" },
  catering: { type: "image", src: "/media/VET-school-1.jpg", alt: "Vocational trainees presenting dishes they prepared", focus: "62% 50%" },
  hair: { type: "image", src: "/media/VET-school-2.jpg", alt: "Hairdressing trainees practising braiding", focus: "50% 50%" },
  tailoring: { type: "image", src: "/media/VET-school-3.jpg", alt: "Trainees at sewing machines in the tailoring workshop", focus: "45% 50%" },
  graduation: { type: "image", src: "/media/graduation.webp", alt: "Young graduates in caps and gowns lined up on the steps with their teachers on graduation day", focus: "50% 70%" },
  graduationTall: { type: "image", src: "/media/graduation-tall.webp", alt: "Young graduates in caps and gowns lined up on the steps with their teachers on graduation day", focus: "50% 50%" },
  daycare: { type: "image", src: "/media/daycare.webp", alt: "Two young children threading beads at a blue table in the daycare room", focus: "50% 46%" },
  kindergarten: { type: "image", src: "/media/kindergarten.webp", alt: "Kindergarten children in blue uniforms and paper star hats dancing with a teacher and a Pallottine Sister", focus: "75% 50%" },
  specialNeeds: { type: "image", src: "/media/special-needs.webp", alt: "A smiling child on crutches outside the school with a Pallottine Sister and two other adults", focus: "50% 30%" },
  workshop: { type: "image", src: "/media/tvet-workshop.webp", alt: "Rows of sewing machines in the tailoring workshop, with trainees at the cutting table", focus: "60% 50%" },
  cambridge: { type: "image", src: "/media/cambridge.webp", alt: "A class of pupils in navy uniform laughing and waving together in front of the whiteboard", focus: "45% 50%" },
} satisfies Record<string, Photo>;

/* ---------- Education levels ---------- */
export type Level = {
  slug: string;
  name: string;
  years: string;
  short: string;
  menu: string;
  headline: string;
  steps?: { title: string; items: string[] };
  intro: string;
  learn: { title: string; text: string }[];
  next: string;
  photo?: Photo;
  /** More photos, shown on the level's own page. */
  gallery?: Photo[];
  color: string;
};

export const levels: Level[] = [
  {
    slug: "daycare",
    menu: "Safe care and play for the youngest",
    headline: "Gentle care for the youngest",
    steps: { title: "Settling in", items: ["Visit together with your child", "Tell us about sleep, food and health", "Start with short days", "Stay longer when your child is ready"] },
    name: "Daycare",
    years: "Up to age 3",
    short: "Safe care, play and rest while parents are at work.",
    intro: "A calm, loving place for little ones to play, eat and rest while their parents are at work.",
    learn: [
      { title: "Play and movement", text: "Songs, stories, toys and time outside." },
      { title: "Meals and rest", text: "A steady daily routine, agreed with each family." },
      { title: "First words", text: "Talking, singing and listening throughout the day." },
      { title: "News for parents", text: "A short word at pick-up about how the day went." },
    ],
    next: "When they are ready, children move up to kindergarten.",
    photo: media.daycare,
    color: "#2f6bcb",
  },
  {
    slug: "kindergarten",
    menu: "Learning through play, Nursery 1 to 3",
    headline: "Learning through play, ready for P1",
    steps: { title: "On the way to P1", items: ["Nursery 1: settle, share and speak", "Nursery 2: sounds, shapes and counting", "Nursery 3: first reading and writing", "Move up to Primary 1"] },
    name: "Kindergarten",
    years: "Nursery 1 to 3",
    short: "Play, language and early number, ready for Primary 1.",
    intro: "Three years of songs, stories and discovery that help children speak up, make friends and get ready for primary school.",
    learn: [
      { title: "Language", text: "Stories, songs and first letters." },
      { title: "Early number", text: "Counting, sorting and shapes through games." },
      { title: "Art and movement", text: "Drawing, dancing and outdoor play." },
      { title: "Good habits", text: "Sharing, tidying up, prayer and kindness." },
    ],
    next: "Children move on to Primary 1 at the end of Nursery 3.",
    photo: media.kindergarten,
    color: "#2a5a9e",
  },
  {
    slug: "primary",
    menu: "Reading, number and good habits, P1 to P6",
    headline: "Strong foundations from P1 to P6",
    name: "Primary",
    years: "P1 to P6",
    short: "Reading, number and good habits, up to the national primary exam.",
    intro: "Six years that build confident readers, careful thinkers and kind classmates, following Rwanda's competence-based curriculum.",
    learn: [
      { title: "Languages", text: "English, Kinyarwanda and French, with reading from the first year." },
      { title: "Mathematics and science", text: "Number, problem solving and hands-on elementary science and technology." },
      { title: "Social and religious studies", text: "Community, history and faith, taught in the Pallottine tradition." },
      { title: "Sport and creative arts", text: "Music, drawing, dance and games as part of school life." },
    ],
    next: "Pupils sit the Primary Leaving Examination at the end of P6, then move on to secondary.",
    photo: media.pupils,
    color: "#1a5fd0",
  },
  {
    slug: "secondary",
    menu: "National curriculum from S1 to O-Level",
    headline: "Among Rwanda's best O-Level results",
    name: "Secondary",
    years: "From S1",
    short: "A strong academic path, ranked 25th in Rwanda at O-Level in 2023/24.",
    intro: "Demanding teaching and close follow-up through the Ordinary Level years, with results that place the school among the best in the country.",
    learn: [
      { title: "Sciences", text: "Biology, chemistry, physics and mathematics." },
      { title: "Languages", text: "English, Kinyarwanda, French and Kiswahili." },
      { title: "Humanities", text: "Geography, history and citizenship, religion and ethics." },
      { title: "ICT and entrepreneurship", text: "Digital skills and the basics of running a business." },
    ],
    next: "Students sit the national Ordinary Level examination at the end of S3.",
    photo: media.campus,
    color: "#0b2c63",
  },
  {
    slug: "special-needs",
    menu: "Support and a plan made for your child",
    headline: "A plan made around your child",
    steps: { title: "How we begin", items: ["Meet the family", "Assess what the child needs", "Agree the plan together", "Review progress and adjust"] },
    name: "Special needs",
    years: "By assessment",
    short: "Individual support, so every child learns at a pace that fits.",
    intro: "We start by meeting the family, understanding what the child needs and agreeing a plan together.",
    learn: [
      { title: "An individual plan", text: "Clear, realistic goals agreed with parents and reviewed with them." },
      { title: "Daily living skills", text: "Communication, self-care and independence." },
      { title: "Learning alongside others", text: "Shared play, prayer, meals and lessons wherever it helps the child." },
      { title: "Family partnership", text: "Regular contact, so progress at school continues at home." },
    ],
    next: "Placement and next steps are agreed with the family after assessment.",
    photo: media.specialNeeds,
    color: "#3d5f94",
  },
  {
    slug: "cambridge",
    menu: "International curriculum, taught in English",
    headline: "An international curriculum in Masaka",
    steps: { title: "How we choose the stage", items: ["Talk about the child's English", "Look at the last school report", "Agree the right stage", "Follow progress with the family"] },
    name: "Cambridge",
    years: "International curriculum",
    short: "An international curriculum, taught in English.",
    intro: "For families who want an internationally recognised route, with enquiry-led lessons and regular measures of progress.",
    learn: [
      { title: "English", text: "Reading, writing, speaking and listening for study in English." },
      { title: "Mathematics", text: "Fluency and reasoning, with problems drawn from real situations." },
      { title: "Science", text: "Asking questions, testing ideas and explaining the evidence." },
      { title: "Wider learning", text: "Projects, computing and the creative subjects." },
    ],
    next: "Ask admissions which Cambridge stages are open for the coming year.",
    photo: media.cambridge,
    color: "#0d47a6",
  },
  {
    slug: "tvet",
    menu: "Trades that lead to a job or a business",
    headline: "Skills that lead to work",
    name: "TVET",
    years: "Short vocational training",
    short: "Practical trades that lead to a job or a first business.",
    intro: "Learn a trade by doing it. The vocational centre, run by the Pallottine Sisters, prepares young people for work or for starting on their own.",
    learn: [
      { title: "Tailoring", text: "Pattern, cut and machine work through to finished garments." },
      { title: "Hairdressing", text: "Braiding, styling and looking after clients." },
      { title: "Carpentry and welding", text: "Measuring, joining and building safely in wood and metal." },
      { title: "Car mechanics", text: "Servicing, diagnosis and repair." },
    ],
    next: "Graduates can look for work, take an internship or start a small business.",
    photo: media.workshop,
    gallery: [media.hair, media.catering],
    color: "#46566e",
  },
];

/* ---------- Fees ----------
   Put each real amount in RWF, for example amount: 100_000.
   While an amount is null the site shows XXXXXX. The "not announced yet"
   note goes away by itself once every amount is filled in.            */
export const formatRwf = (amount: number | null) => `RWF ${amount === null ? "XXXXXX" : amount.toLocaleString("en-US")}`;
export const termsPerYear = 3;

export type Fee = { slug: string; amount: number | null; per: "term" | "programme"; includes: string[] };

export const fees: Fee[] = [
  { slug: "daycare", amount: null, per: "term", includes: ["Daily care", "Play and learning materials", "Rest time"] },
  { slug: "kindergarten", amount: null, per: "term", includes: ["Tuition", "Art and play materials", "Outdoor play"] },
  { slug: "primary", amount: null, per: "term", includes: ["Tuition", "Exercise books", "Sport and clubs"] },
  { slug: "secondary", amount: null, per: "term", includes: ["Tuition", "Laboratory and ICT use", "Exam preparation"] },
  { slug: "cambridge", amount: null, per: "term", includes: ["Tuition in English", "Course materials", "Progress tests"] },
  { slug: "special-needs", amount: null, per: "term", includes: ["First assessment", "Individual plan", "Family reviews"] },
  { slug: "tvet", amount: null, per: "programme", includes: ["Workshop training", "Practice materials", "End-of-course certificate"] },
];

/** Registration fee in RWF, for example 10_000. While it is null the site shows XXXXXX. It is never refunded. */
export const registrationFee: number | null = null;
export const registrationFeeText = formatRwf(registrationFee);

export const feesConfirmed = registrationFee !== null && fees.every((f) => f.amount !== null);

export const extras: { item: string; note: string }[] = [
  { item: "Registration fee", note: `${registrationFeeText}. Paid once for each student and not refunded` },
  { item: "Uniform", note: "Bought at the start of the first term" },
  { item: "School meals", note: "Optional, paid each term" },
  { item: "Transport", note: "Depends on the route" },
  { item: "National and Cambridge exam fees", note: "Set by the exam body, in exam years only" },
];

/* ---------- Staff ----------
   For each person add a name and, if you have one, a photo:
   { role: "Head Teacher", does: "...", name: "Full Name", photo: "/media/staff/name.jpg" }
   Without a name, the page shows the role only. Change the roles to match the school. */
export type StaffMember = { role: string; does: string; name?: string; photo?: string };

export const management: StaffMember[] = [
  { role: "Head Teacher", does: "Leads the school and represents it to parents and partners" },
  { role: "Deputy Head, Academics", does: "Teaching, timetables and national exams" },
  { role: "Deputy Head, Discipline", does: "Conduct, safety and student welfare" },
  { role: "Bursar", does: "Fees, payments and receipts" },
  { role: "Admissions Officer", does: "Registration, visits and enrolment" },
  { role: "School Secretary", does: "Records, letters and reports" },
  { role: "Chaplain", does: "Prayer, Mass and pastoral care" },
  { role: "Parents' Committee Chair", does: "The voice of families in the school" },
];

/** Teaching staff, grouped by the level they teach. The first person leads the section. */
export const teachers: { level: string; people: StaffMember[] }[] = [
  {
    level: "daycare",
    people: [
      { role: "Daycare Coordinator", does: "Leads the daycare and speaks with parents" },
      { role: "Caregivers", does: "Play, meals and rest" },
    ],
  },
  {
    level: "kindergarten",
    people: [
      { role: "Kindergarten Coordinator", does: "Leads Nursery 1 to 3" },
      { role: "Nursery class teachers", does: "Language, number and play" },
      { role: "Classroom assistants", does: "Support in class and outdoors" },
    ],
  },
  {
    level: "primary",
    people: [
      { role: "Primary Coordinator", does: "Leads P1 to P6" },
      { role: "Lower primary class teachers", does: "P1, P2 and P3" },
      { role: "Upper primary class teachers", does: "P4, P5 and P6" },
      { role: "Languages teacher", does: "English, French and Kinyarwanda" },
      { role: "Sport and arts teacher", does: "Games, music and drawing" },
    ],
  },
  {
    level: "secondary",
    people: [
      { role: "Secondary Coordinator", does: "Leads the Ordinary Level years" },
      { role: "Sciences teachers", does: "Biology, chemistry and physics" },
      { role: "Mathematics teacher", does: "S1 to S3" },
      { role: "Languages teachers", does: "English, French, Kinyarwanda and Kiswahili" },
      { role: "Humanities teachers", does: "Geography, history and religion" },
      { role: "ICT and entrepreneurship teacher", does: "Digital skills and business" },
    ],
  },
  {
    level: "special-needs",
    people: [
      { role: "Special Needs Coordinator", does: "Assessment and individual plans" },
      { role: "Special education teachers", does: "Small-group and one-to-one lessons" },
      { role: "Learning assistants", does: "Support in class and daily routines" },
    ],
  },
  {
    level: "cambridge",
    people: [
      { role: "Cambridge Coordinator", does: "Leads the international curriculum" },
      { role: "English teacher", does: "Language and literature" },
      { role: "Mathematics teacher", does: "Fluency and reasoning" },
      { role: "Science teacher", does: "Enquiry and experiments" },
    ],
  },
  {
    level: "tvet",
    people: [
      { role: "TVET Manager", does: "Leads the workshops and trainee placements" },
      { role: "Tailoring instructor", does: "Pattern, cut and machine work" },
      { role: "Hairdressing instructor", does: "Braiding and styling" },
      { role: "Carpentry and welding instructors", does: "Wood and metal" },
      { role: "Car mechanics instructor", does: "Servicing and repair" },
    ],
  },
];

export const support: StaffMember[] = [
  { role: "School Nurse", does: "First aid and daily health" },
  { role: "Librarian", does: "Books and reading time" },
  { role: "Counsellor", does: "Listening and guidance" },
  { role: "Kitchen, transport and security teams", does: "Keeping every school day running" },
];

/* ---------- Registration form ---------- */
export const entryPoints: Record<string, string[]> = {
  daycare: ["To be agreed with admissions"],
  kindergarten: ["Nursery 1", "Nursery 2", "Nursery 3"],
  primary: ["P1", "P2", "P3", "P4", "P5", "P6"],
  secondary: ["S1", "S2", "S3"],
  "special-needs": ["To be agreed after assessment"],
  cambridge: ["To be agreed with admissions"],
  tvet: ["Tailoring", "Hairdressing", "Carpentry", "Welding", "Car mechanics"],
};
export const contactTopics = ["Admissions", "Choosing a level", "Fees", "Visiting the school", "Something else"];
export const startTerms = ["Term 2, January 2027", "Term 3, April 2027", "Next school year, September 2027"];

/* ---------- Slideshow on the home page ---------- */
export type ShowCard = { title: string; tag: string; href: string; slides: Media[]; color?: string; big?: string };

export const showcase: ShowCard[] = [
  { title: "Learning side by side", tag: "Primary", href: "/academics/primary", slides: [media.pupils, media.pupilsLeft] },
  { title: "Learning through play", tag: "Kindergarten", href: "/academics/kindergarten", slides: [media.kindergarten] },
  { title: "Learn the trade by doing it", tag: "TVET", href: "/academics/tvet", slides: [media.workshop, media.hair] },
  { title: "in Rwanda at O-Level, 2023/24", big: "25th", tag: "Secondary", href: "/academics/secondary", slides: [], color: "#0b2c63" },
  { title: "A campus built to grow", tag: "Our school", href: "/#story", slides: [media.campus, media.ceremony] },
  { title: "A global curriculum, taught in English", tag: "Cambridge", href: "/academics/cambridge", slides: [media.cambridge] },
  { title: "Faith at the centre", tag: "School life", href: "/#story", slides: [media.mass] },
  { title: "From our kitchen to the table", tag: "TVET", href: "/academics/tvet", slides: [media.catering] },
  { title: "A plan made around each child", tag: "Special needs", href: "/academics/special-needs", slides: [media.specialNeeds] },
  { title: "Small hands, big discoveries", tag: "Daycare", href: "/academics/daycare", slides: [media.daycare] },
  { title: "Caps on, ready for the next step", tag: "Graduation day", href: "/staff", slides: [media.graduationTall] },
];

import seulImg from '../assets/img/seul.jpg'
import busanImg from '../assets/img/busan.jpg'
import jejuImg from '../assets/img/jeju.jpg'
import kimchiImg from '../assets/img/kimchi.jpg'
import bibimbapImg from '../assets/img/bibimbap.jpg'
import bbqImg from '../assets/img/bbq.jpg'
import palacImg from '../assets/img/palac.jpg'
import wisnieImg from '../assets/img/wisnie.jpg'
import plazaImg from '../assets/img/plaza.jpg'
import nocImg from '../assets/img/noc.jpg'
import flagaImg from '../assets/img/flaga.jpg'

export const navItems = [
  { id: 'about', label: 'O Korei', href: '#about' },
  { id: 'places', label: 'Miejsca', href: '#places' },
  { id: 'food', label: 'Kuchnia', href: '#food' },
  { id: 'facts', label: 'Ciekawostki', href: '#facts' },
  { id: 'gallery', label: 'Galeria', href: '#gallery' },
  { id: 'quiz', label: 'Quiz', href: '#quiz' },
]

export const placesData = [
  {
    id: 1,
    title: 'Seul',
    image: seulImg,
    alt: 'Widok na pałac w Seulu',
    description:
      'Stolica pełna kontrastów. Odwiedź tradycyjną wioskę Bukchon Hanok i nowoczesną wieżę N Seoul Tower.',
  },
  {
    id: 2,
    title: 'Pusan (Busan)',
    image: busanImg,
    alt: 'Nowoczesna panorama nadmorskiego miasta Pusan',
    description:
      'Drugie co do wielkości miasto, słynące z pięknych plaż, świątyni Haedong Yonggungsa i owoców morza.',
  },
  {
    id: 3,
    title: 'Wyspa Jeju',
    image: jejuImg,
    alt: 'Widok na wyspę Jeju',
    description:
      'Rajska wyspa o wulkanicznym krajobrazie. Idealne miejsce na relaks i podziwianie natury.',
  },
]

export const foodData = [
  {
    id: 1,
    title: 'Kimchi',
    image: kimchiImg,
    alt: 'Kimchi',
    description:
      'Podstawa koreańskiej diety. Fermentowane warzywa, najczęściej kapusta pekińska, z dodatkiem chili i czosnku.',
  },
  {
    id: 2,
    title: 'Bibimbap',
    image: bibimbapImg,
    alt: 'Bibimbap',
    description:
      'Miska ciepłego ryżu z kolorowymi warzywami, pastą gochujang, mięsem i sadzonym jajkiem. Pyszne i zdrowe!',
  },
  {
    id: 3,
    title: 'Korean BBQ',
    image: bbqImg,
    alt: 'Bbq',
    description:
      'Interaktywne doświadczenie kulinarne. Samodzielnie grillujesz soczyste kawałki mięsa bezpośrednio przy swoim stoliku.',
  },
]

export const factsData = [
  {
    id: 1,
    lead: 'Bezpieczeństwo na medal:',
    text: 'W koreańskiej kawiarni możesz zostawić na stoliku portfel lub najnowszego laptopa i pójść do toalety – nikt go nie ukradnie. To jeden z najbezpieczniejszych krajów na świecie.',
  },
  {
    id: 2,
    lead: 'Dostawa absolutnie wszędzie:',
    text: 'Jedzenie na wynos zamówisz dosłownie wszędzie, nawet na środek parku nad rzeką. Co ciekawe, tradycyjne restauracje dostarczają posiłki w prawdziwych (nie plastikowych!) naczyniach, które po zjedzeniu wystawiasz przed drzwi – dostawca wróci po nie później.',
  },
  {
    id: 3,
    lead: 'Grupa krwi zamiast zodiaku:',
    text: 'Zamiast pytać "spod jakiego jesteś znaku?", Koreańczycy często pytają o grupę krwi. Według tamtejszych wierzeń to właśnie grupa krwi decyduje o temperamencie, cechach charakteru i dopasowaniu w związku.',
  },
  {
    id: 4,
    lead: 'Kultura "Ppalli-ppalli" (Szybko, szybko!):',
    text: 'Koreańczycy nie lubią czekać. Od niesamowicie szybkiego internetu, przez ekspresowe kasy w sklepach, aż po automaty, które wydają kawę w kilka sekund – tempo życia, zwłaszcza w Seulu, jest błyskawiczne.',
  },
  {
    id: 5,
    lead: 'Kraj gór:',
    text: 'Mimo że Korea Południowa kojarzy się z nowoczesnymi metropoliami i K-popem, aż 70% jej powierzchni to góry! Dlatego weekendowe piesze wycieczki (tzw. hiking) to narodowe hobby i ulubiony sposób spędzania wolnego czasu przez mieszkańców w każdym wieku.',
  },
]

export const galleryData = [
  { id: 1, src: palacImg, alt: 'Pałac w Seulu' },
  { id: 2, src: wisnieImg, alt: 'Kwitnące wiśnie' },
  { id: 3, src: plazaImg, alt: 'Plaża w Pusan' },
  { id: 4, src: nocImg, alt: 'Seul w nocy' },
  { id: 5, src: flagaImg, alt: 'Flagi Korei Południowej' },
]

export const quizQuestions = [
  {
    id: 1,
    question: 'Którą z tych atrakcji odwiedzisz w stolicy Korei Południowej – Seulu?',
    options: [
      'Świątynię Haedong Yonggungsa',
      'Wioskę Bukchon Hanok i wieżę N Seoul Tower',
      'Wulkaniczny krater na wyspie Jeju',
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    question: 'Co jest podstawą koreańskiej diety przygotowywaną z fermentowanej kapusty pekińskiej?',
    options: ['Bibimbap', 'Korean BBQ', 'Kimchi'],
    correctIndex: 2,
  },
  {
    id: 3,
    question: 'Jaki procent powierzchni Korei Południowej zajmują góry?',
    options: ['Około 30%', 'Około 50%', 'Aż 70%'],
    correctIndex: 2,
  },
  {
    id: 4,
    question: 'O co Koreańczycy często pytają zamiast znaku zodiaku, aby określić czyjś temperament?',
    options: ['O grupę krwi', 'O ulubiony kolor', 'O godzinę urodzenia'],
    correctIndex: 0,
  },
  {
    id: 5,
    question: 'Co oznacza popularne koreańskie określenie „Ppalli-ppalli”?',
    options: ['Smacznego!', 'Szybko, szybko!', 'Do zobaczenia!'],
    correctIndex: 1,
  },
]
/* ==========================================================
   The R Pub - script.js
   1. Rečnik (SR/EN)
   2. Meni (podaci)
   3. Jezik
   4. Meni sa filterom
   5. Galerija i lightbox
   6. Forma za rezervaciju
   7. Fade-in pri skrolovanju
   8. Aktivni link u headeru
   9. Hamburger meni (telefon)
   10. Rezervacija: dugmad vode do forme
   ========================================================== */

(function () {
  'use strict';

  /* ---------- 1. Rečnik ---------- */

  var I18N = {
    sr: {
      a9q: 'Imamo celu kategoriju R protein boost: Arnold Protein Shake, Protein Coffee, R Glow, Bounty Butter i Protein Matcha.',
      q9: 'Imate li proteinske napitke?',
      a8q: 'Svako jutro. Naša mala pekara radi od 7 ujutro i peče peciva od raznih vrsta brašna, bez aditiva.',
      q8: 'Kada su peciva sveža?',
      a7q: 'Nemamo. The R Pub je prvenstveno dnevni lokal i noću nema svirki.',
      q7: 'Da li imate muziku uživo?',
      a6q: 'Ne služimo koktele ni žestinu. Kod pića su u fokusu ceđeni sokovi, miksevi i kafa, a imamo i craft pivo i vino.',
      q6: 'Da li služite koktele?',
      a5q: 'Imamo. Kad šalješ upit za rezervaciju, u napomeni napiši da želiš sto u bašti.',
      q5: 'Imate li baštu?',
      a4q: 'Imamo. Na meniju su označena: Golden Apple, Ube Royal Bowl, Rainbow, Vege bowl, Cancun bowl i Healthy Tiramisu.',
      q4: 'Imate li veganska jela?',
      a3q: 'Imamo. Ceo meni možeš da poručiš preko <a href="#">Wolta</a>.',
      q3: 'Da li imate dostavu?',
      a2q: 'Pozovi nas na <a href="#kontakt">021/000-0000</a> ili <a href="#kontakt">060/000-0000</a>. Možeš i da pošalješ upit preko <a href="#kontakt">forme</a>.',
      q2: 'Kako da rezervišem sto?',
      a1q: 'Ponedeljak-petak od 7 do 23h, subota i nedelja od 8 do 23h.',
      q1: 'Koje je radno vreme?',
      conSub: 'Najbrže je telefonom, u radno vreme. Možeš i da pošalješ upit preko forme.',
      faqEm: 'dođeš',
      faqT1: 'Pre nego što ',
      faqLabel: 'Česta pitanja',
      proofEm: 'u brojkama',
      proofT1: 'The R Pub ',
      galInsta: 'Više na Instagramu',
      favLink: 'Ceo meni',
      favEm: 'najčešće biraju',
      favT1: 'Jela koja gosti ',
      favLabel: 'Najčešće poručivano',
      navFaq: 'Pitanja',
      navReserve: 'Rezervacije',
      metaTitle: 'The R Pub | Novi Sad',
      metaDesc: 'Doručak od 7 ujutro, brunch, bowl-ovi, obroci, ceđeni sokovi i kafa. The R Pub, Novi Sad. Demo sajt.',
      skip: 'Preskoči na sadržaj',
      navLabel: 'Glavna navigacija',
      navToggle: 'Meni',
      navMenu: 'Meni',
      navAbout: 'O nama',
      navGallery: 'Galerija',
      navContact: 'Kontakt',
      langLabel: 'Jezik',
      call: 'Pozovi nas',
      mbarWolt: 'Poruči na Woltu',

      heroEyebrow: 'Bulevar Evrope 99, Novi Sad',
      heroT1: 'The R Pub, dnevni lokal ',
      heroEm: 'za ceo tvoj dan',
      heroSub: 'Sveža peciva iz naše male pekare, brunch, bowl-ovi, obroci i ceđeni sokovi. Od jutarnje kafe do večeri, sa baštom.',
      heroCta: 'Pozovi i rezerviši sto',
      heroMenu: 'Pogledaj meni',
      headerContact: 'Kontaktiraj nas',
      heroWolt: 'Poruči na',
      heroReserve: 'Rezerviši sto',
      heroWoltAria: 'Poruči na Woltu',
      wd: 'Pon-pet',
      we: 'Sub-ned',
      heroWd: 'Pon-pet 7-23h',
      heroWe: 'Sub-ned 8-23h',
      wdLong: 'Ponedeljak-petak',
      weLong: 'Subota-nedelja',
      phHero: 'FOTOGRAFIJA: ENTERIJER VIDE',
      heroAlt: 'Enterijer R Pub-a: stakleni krov, viseće biljke, šank i drveni stolovi',
      sticker: 'Od 2005. tu za tebe',

      band1: 'Doručak',
      band2: 'Brunch',
      band3: 'Smoothie bowls',
      band4: 'Healthy bowls',
      band5: 'Ceđeni sokovi',
      band6: 'Kafa',
      band7: 'Matcha',
      band8: 'Bašta',



      menuLabel: 'Meni',
      menuT1: 'Naš meni, ',
      menuEm: 'za ceo tvoj dan',
      menuWoltNote: 'Ako iz nekog razloga ne možeš da dođeš, nema problema, mi možemo do tebe.',
      menuSub: 'Petnaest kategorija, od doručka do ceđenih sokova. Izaberi kategoriju ili pogledaj sve.',
      filterLabel: 'Kategorije menija',
      searchLabel: 'Pretraži meni',
      searchPh: 'Traži: avokado, protein, kafa…',
      dietLabel: 'Filtriraj:',
      dietVegan: 'Veganski',
      dietProtein: 'Proteinsko',
      badgeNew: 'NOVO',
      legendNew: 'novo u meniju',
      novoTitle: 'Novo u meniju',
      novoSub: 'Probaj pre svih',
      menuEmpty: 'Nema jela koja odgovaraju izboru.',
      menuReset: 'Poništi filtere',
      all: 'Sve',
      photo: 'FOTOGRAFIJA',

      aboutLabel: 'Naša priča',
      aboutT1: 'The R Pub je počeo ',
      aboutEm: 'od putovanja',
      a1: 'The R Pub je nastao iz jednostavne ideje: da u kraju postoji mesto gde možeš da svratiš u svako doba dana.',
      a2: 'Inspiraciju smo nalazili na putovanjima, u malim kafeima i pekarama koje rade od jutra do večeri. Odatle je krenula ideja za The R Pub.',
      aBakery: 'Od 7 ujutro radi naša mala pekara. Peciva od raznih vrsta brašna, bez aditiva, sveža svako jutro.',
      a3: 'Kod pića su u fokusu ceđeni sokovi, miksevi i kafa. Nemamo koktele ni žestinu. Imamo craft pivo i vino.',
      a4: 'The R Pub je dnevni lokal. Noću nema svirki. Imamo i baštu.',
      f1b: 'Ceo dan',
      f1s: 'od jutra do večeri',
      f2b: 'Dnevni lokal',
      f2s: 'bez svirki noću',
      f5b: 'Pekara od 7h',
      f5s: 'peciva bez aditiva',
      f3b: 'Bašta',
      f3s: 'uz lokal',
      f4b: 'Craft pivo i vino',
      f4s: 'bez koktela i žestine',
      aboutPhoto1: 'Poslužavnici sa sveže pečenim pecivima iz naše kuhinje',
      aboutPhoto2: 'Pistaccino na stolu u R Pub-u',


      proofLabel: 'Brojke',
      p1l: 'ocena na Google-u',
      starsAria: '4,7 od 5 zvezdica',
      p1s: '3.082 recenzije',
      p3l: 'recenzija na Google',
      proofLink: 'Pročitaj recenzije na Google mapama',
      p2l: 'godina sa vama',
      p2s: 'u Novom Sadu, od 2005.',

      galLabel: 'Enterijer i hrana',
      galT1: 'Kako izgleda ',
      galEm: 'The R Pub',
      g0: 'Enterijer',
      g1: 'Ledena kafa',
      g2: 'House rules',
      g3: 'Avo perfection',
      g4: 'Rolnice sa malinom',
      g5: 'Domaća torta',
      g6: 'R Pub Burger',
      g7: 'Ceđena pomorandža',
      g8: 'Strawberry Matcha',
      g9: 'Čokoladne rolnice',
      g10: 'Burrata',
      g11: 'Iced Ube Latte',
      close: 'Zatvori',
      prev: 'Prethodna fotografija',
      next: 'Sledeća fotografija',
      of: 'od',

      conLabel: 'Rezervacija i kontakt',
      conT1: 'Rezerviši ',
      conEm: 'sto',
      kLand: 'Fiksni',
      kMob: 'Mobilni',
      kAddr: 'Adresa',
      kHours: 'Radno vreme',
      kContact: 'Kontakt',
      phoneLand: '021/000-0000',
      phoneMob: '060/000-0000',
      mapTitle: 'Mapa: Bulevar Evrope 99, Novi Sad',

      formTitle: 'Upit za rezervaciju',
      formReq: 'Polja sa zvezdicom su obavezna.',
      lName: 'Ime',
      lPhone: 'Telefon',
      lDate: 'Datum',
      lTime: 'Vreme',
      lGuests: 'Broj osoba',
      lNote: 'Napomena',
      notePh: 'Na primer: sto u bašti',
      namePh: 'Tvoje ime',
      phonePh: '06x xxx xxxx',
      guestsPh: 'Na primer: 2',
      eName: 'Upiši ime.',
      ePhone: 'Upiši broj telefona, sa bar 6 cifara.',
      eDate: 'Izaberi današnji ili neki kasniji datum.',
      eTime: 'Izaberi vreme.',
      eGuests: 'Upiši broj osoba.',
      formBtn: 'Pošalji upit za rezervaciju',
      formMsg: 'Forma još nije povezana. Ovo je demo sajt.',
      demoNote: 'Demo predlog sajta za The R Pub.',


    },

    en: {
      a9q: 'A whole category, R protein boost: Arnold Protein Shake, Protein Coffee, R Glow, Bounty Butter and Protein Matcha.',
      q9: 'Do you have protein drinks?',
      a8q: 'Every morning. Our small bakery opens at 7 am and bakes pastries from different kinds of flour, with no additives.',
      q8: 'When are the pastries fresh?',
      a7q: 'No. The R Pub is mainly a daytime place, with no live music at night.',
      q7: 'Do you have live music?',
      a6q: 'We don\'t serve cocktails or spirits. Our drinks focus on fresh juices, blends and coffee, and we also have craft beer and wine.',
      q6: 'Do you serve cocktails?',
      a5q: 'Yes. When you send a booking request, mention in the note that you would like a table in the garden.',
      q5: 'Do you have a garden?',
      a4q: 'Yes. They are marked on the menu: Golden Apple, Ube Royal Bowl, Rainbow, Vege bowl, Cancun bowl and Healthy Tiramisu.',
      q4: 'Do you have vegan dishes?',
      a3q: 'Yes. You can order the full menu on <a href="#">Wolt</a>.',
      q3: 'Do you deliver?',
      a2q: 'Call us on <a href="#kontakt">+381 21 000 0000</a> or <a href="#kontakt">+381 60 000 0000</a>. You can also send a request through the <a href="#kontakt">form</a>.',
      q2: 'How do I book a table?',
      a1q: 'Monday to Friday 7 am-11 pm, Saturday and Sunday 8 am-11 pm.',
      q1: 'What are your opening hours?',
      conSub: 'The phone is quickest, during opening hours. You can also send a request through the form.',
      faqEm: 'you visit',
      faqT1: 'Before ',
      faqLabel: 'FAQ',
      proofEm: 'in numbers',
      proofT1: 'The R Pub ',
      galInsta: 'More on Instagram',
      favLink: 'Full menu',
      favEm: 'order most',
      favT1: 'What our guests ',
      favLabel: 'Most ordered',
      navFaq: 'FAQ',
      navReserve: 'Reservations',
      metaTitle: 'The R Pub | Novi Sad',
      metaDesc: 'Breakfast from 7 am, brunch, bowls, proper meals, fresh-pressed juice and coffee. The R Pub, Novi Sad. Demo site.',
      skip: 'Skip to content',
      navLabel: 'Main navigation',
      navToggle: 'Menu',
      navMenu: 'Menu',
      navAbout: 'About',
      navGallery: 'Gallery',
      navContact: 'Contact',
      langLabel: 'Language',
      call: 'Call us',
      mbarWolt: 'Order on Wolt',

      heroEyebrow: 'Bulevar Evrope 99, Novi Sad',
      heroT1: 'The R Pub, a daytime spot ',
      heroEm: 'for your whole day',
      heroSub: 'Fresh pastries from our small bakery, brunch, bowls, proper meals and fresh juices. From your morning coffee to the evening, with a garden.',
      heroCta: 'Call to book a table',
      heroMenu: 'See the menu',
      headerContact: 'Contact us',
      heroWolt: 'Order on',
      heroReserve: 'Book a table',
      heroWoltAria: 'Order on Wolt',
      wd: 'Mon-Fri',
      we: 'Sat-Sun',
      heroWd: 'Mon-Fri 7 am-11 pm',
      heroWe: 'Sat-Sun 8 am-11 pm',
      wdLong: 'Monday-Friday',
      weLong: 'Saturday-Sunday',
      phHero: 'PHOTO: THE R PUB INTERIOR',
      heroAlt: 'Inside The R Pub: a glass roof, hanging plants, the bar and wooden tables',
      sticker: 'Here for you since 2005',

      band1: 'Breakfast',
      band2: 'Brunch',
      band3: 'Smoothie bowls',
      band4: 'Healthy bowls',
      band5: 'Fresh juices',
      band6: 'Coffee',
      band7: 'Matcha',
      band8: 'Garden',



      menuLabel: 'Menu',
      menuT1: 'Our menu, ',
      menuEm: 'for your whole day',
      menuWoltNote: 'If for some reason you can’t come by, no problem, we can come to you.',
      menuSub: 'Fifteen categories, from breakfast to fresh juices. Pick a category or see everything.',
      filterLabel: 'Menu categories',
      searchLabel: 'Search the menu',
      searchPh: 'Search: avocado, protein, coffee…',
      dietLabel: 'Filter:',
      dietVegan: 'Vegan',
      dietProtein: 'High protein',
      badgeNew: 'NEW',
      legendNew: 'new on the menu',
      novoTitle: 'New on the menu',
      novoSub: 'Try them first',
      menuEmpty: 'No dishes match your choice.',
      menuReset: 'Clear filters',
      all: 'All',
      photo: 'PHOTO',

      aboutLabel: 'Our story',
      aboutT1: 'The R Pub started ',
      aboutEm: 'with travel',
      a1: 'The R Pub started from a simple idea: a place in the neighbourhood where you can drop by at any time of day.',
      a2: 'We found the inspiration while traveling, in small cafés and bakeries that stay open from morning till evening. That became the idea for The R Pub.',
      aBakery: 'Our small bakery opens at 7 am. Pastries made from different kinds of flour, with no additives, fresh every morning.',
      a3: 'For drinks, we focus on fresh-pressed juices, blends and coffee. No cocktails, no spirits. We do have craft beer and wine.',
      a4: 'The R Pub is a daytime place. No live music at night. And there\'s a garden.',
      f1b: 'All day',
      f1s: 'from morning till evening',
      f2b: 'Daytime place',
      f2s: 'no live music at night',
      f5b: 'Bakery from 7 am',
      f5s: 'no additives',
      f3b: 'Garden',
      f3s: 'right outside',
      f4b: 'Craft beer and wine',
      f4s: 'no cocktails or spirits',
      aboutPhoto1: 'Trays of freshly baked pastries from our kitchen',
      aboutPhoto2: 'A Pistaccino on a table at The R Pub',


      proofLabel: 'The numbers',
      p1l: 'Google rating',
      starsAria: '4.7 out of 5 stars',
      p1s: '3,082 reviews',
      p3l: 'Google reviews',
      proofLink: 'Read the reviews on Google Maps',
      p2l: 'years with you',
      p2s: 'in Novi Sad, since 2005',

      galLabel: 'Interior and food',
      galT1: 'Inside ',
      galEm: 'The R Pub',
      g0: 'Interior',
      g1: 'Iced coffee',
      g2: 'House rules',
      g3: 'Avo perfection',
      g4: 'Raspberry buns',
      g5: 'Homemade cake',
      g6: 'R Pub Burger',
      g7: 'Fresh orange juice',
      g8: 'Strawberry Matcha',
      g9: 'Chocolate buns',
      g10: 'Burrata',
      g11: 'Iced Ube Latte',
      close: 'Close',
      prev: 'Previous photo',
      next: 'Next photo',
      of: 'of',

      conLabel: 'Booking and contact',
      conT1: 'Book a ',
      conEm: 'table',
      kLand: 'Landline',
      kMob: 'Mobile',
      kAddr: 'Address',
      kHours: 'Opening hours',
      kContact: 'Contact',
      phoneLand: '+381 21 000 0000',
      phoneMob: '+381 60 000 0000',
      mapTitle: 'Map: Bulevar Evrope 99, Novi Sad',

      formTitle: 'Booking request',
      formReq: 'Fields marked with an asterisk are required.',
      lName: 'Name',
      lPhone: 'Phone',
      lDate: 'Date',
      lTime: 'Time',
      lGuests: 'Guests',
      lNote: 'Note',
      notePh: 'For example: a table in the garden',
      namePh: 'Your name',
      phonePh: '+381 6x xxx xxxx',
      guestsPh: 'For example: 2',
      eName: 'Enter your name.',
      ePhone: 'Enter a phone number with at least 6 digits.',
      eDate: 'Pick today or a later date.',
      eTime: 'Pick a time.',
      eGuests: 'Enter the number of guests.',
      formBtn: 'Send booking request',
      formMsg: 'This form isn\'t connected yet. This is a demo site.',
      demoNote: 'Demo website proposal for The R Pub.',


    }
  };

  var TAGS = {
    vegan: { sr: 'Vegan', en: 'Vegan' },
    proteinsko: { sr: 'Proteinsko', en: 'High protein' },
    novo: { sr: 'Novo', en: 'New' },
    najcesce: { sr: 'Najčešće poručivano', en: 'Most ordered' }
  };

  /* ---------- 2. Meni ----------
     Prepisan sa Wolta 20.11.2026.
     Polja: name, sr (opis), en (opis), price (RSD), tags.
     Prazan opis znači da jelo nema opis. */

  var MENU = [
    { id: 'novo', sr: 'Novo', en: 'New', items: [
      { name: 'Ube Mango Chia Pudding', sr: 'Ube, mango, ananas, badem, bademovo mleko, chia semenke, agava', en: 'Ube, mango, pineapple, almond, almond milk, chia seeds, agave', price: 940, tags: ['novo'] },
      { name: 'Bounty Chia Pudding', sr: 'Banana, kokos, kakao, agava, bademovo mleko, chia semenke', en: 'Banana, coconut, cocoa, agave, almond milk, chia seeds', price: 940, tags: ['novo'] }
    ]},
    { id: 'smoothie-bowls', sr: 'Smoothie bowls', en: 'Smoothie bowls', items: [
      { name: 'House rules', sr: 'Domaća granola, jagoda, grčki jogurt/sojino mleko, urme, banana', en: 'Homemade granola, strawberry, Greek yogurt/soy milk, dates, banana', price: 1050, tags: ['najcesce'] },
      { name: 'Acai bowl', sr: 'Acai berry, banana, grčki jogurt/sojino mleko, šumsko voće, domaća granola', en: 'Acai berry, banana, Greek yogurt/soy milk, forest berries, homemade granola', price: 1200, tags: [] },
      { name: 'Choco loco', sr: 'Kakao, avokado, banana, urme, med, mleko/sojino mleko, domaća granola', en: 'Cocoa, avocado, banana, dates, honey, milk/soy milk, homemade granola', price: 1120, tags: [] },
      { name: 'Golden Apple', sr: 'Ovsene pahuljice u bademovom mleku, sotirana jabuka, cimet, vanila, bademov puter, orasi, javorov sirup', en: 'Oats in almond milk, sautéed apple, cinnamon, vanilla, almond butter, walnuts, maple syrup', price: 1090, tags: ['vegan'] },
      { name: 'Ocean Beauty Bowl', sr: 'Mango, plava spirulina, banana, kolagen, kokos, domaća granola', en: 'Mango, blue spirulina, banana, collagen, coconut, homemade granola', price: 1150, tags: [] },
      { name: 'Wellnes Guru', sr: 'Spirulina, avokado, banana, med, mleko/sojino mleko, domaća granola', en: 'Spirulina, avocado, banana, honey, milk/soy milk, homemade granola', price: 1120, tags: [] },
      { name: 'Ube Royal Bowl', sr: 'Ovsene pahuljice u bademovom mleku, ube, badem, indijski orah, kokos, orasi, javorov sirup, bademov puter, kupine', en: 'Oats in almond milk, ube, almond, cashew, coconut, walnuts, maple syrup, almond butter, blackberries', price: 1190, tags: ['vegan'] }
    ]},
    { id: 'sendvici', sr: 'Sendviči', en: 'Sandwiches', items: [
      { name: 'The Bavarian', sr: 'Bavarska kifla, pršuta, rukola, paradajz, naš namaz, zelena salata, paprika, parmezan, kačkavalj, maslinovo ulje', en: 'Bavarian roll, prosciutto, arugula, tomato, our house spread, lettuce, pepper, parmesan, kashkaval cheese, olive oil', price: 720, tags: ['najcesce'] },
      { name: 'My Way Bruschetta', sr: 'Brusketi, pršuta, rukola, čeri paradajz, tzatziki, crveni humus, gvakamole sos, masline, orašasti plodovi', en: 'Bruschetta, prosciutto, arugula, cherry tomatoes, tzatziki, red hummus, guacamole sauce, olives, nuts', price: 1550, tags: [] }
    ]},
    { id: 'brunch', sr: 'Brunch', en: 'Brunch', items: [
      { name: 'Avo perfection', sr: 'Kriška zapečenog domaćeg hleba sa maslinovim uljem, ruzmarin, avokado, poširano jaje, feta sir, nar, kokos listići', en: 'Slice of toasted homemade bread with olive oil, rosemary, avocado, poached egg, feta, pomegranate, coconut flakes', price: 1410, tags: [] },
      { name: 'Viking', sr: 'Kriška zapečenog domaćeg hleba sa maslinovim uljem i ruzmarinom, avokado, losos, poširano jaje, rukola, sušeni paradajz, crni susam', en: 'Slice of toasted homemade bread with olive oil and rosemary, avocado, salmon, poached egg, arugula, sun-dried tomato, black sesame', price: 1730, tags: [] },
      { name: 'Grilled chicken', sr: 'Kriška domaćeg zapečenog hleba, grilovana piletina, avokado, čeri paradajz, zelena salata, začinsko ulje, kari majonez, čili', en: 'Slice of toasted homemade bread, grilled chicken, avocado, cherry tomatoes, lettuce, herb oil, curry mayo, chili', price: 1450, tags: ['najcesce'] },
      { name: 'Beauty and the beet', sr: 'Kriška domaćeg zapečenog hleba, avokado, paradajz, humus od cvekle, feta sir, poširano jaje, nar', en: 'Slice of toasted homemade bread, avocado, tomato, beetroot hummus, feta, poached egg, pomegranate', price: 1390, tags: [] },
      { name: 'Burrata', sr: 'Kriška zapečenog domaćeg hleba, domaći džem od čerija i breskve, pršuta, rukola, vlašac, pesto, marinada od belog luka, burata, balzamiko', en: 'Slice of toasted homemade bread, homemade cherry and peach jam, prosciutto, arugula, chives, pesto, garlic marinade, burrata, balsamic', price: 1730, tags: [] },
      { name: 'Red Pearl', sr: 'Domaći hleb, poširano jaje, edamame, avokado, feta, rukola, kiseli crveni luk, crveni kavijar, klice graška, vlašac, crni susam', en: 'Homemade bread, poached egg, edamame, avocado, feta, arugula, pickled red onion, red caviar, pea shoots, chives, black sesame', price: 1640, tags: [] }
    ]},
    { id: 'salate', sr: 'Obrok salate', en: 'Meal salads', items: [
      { name: 'Rainbow', sr: 'Miks zelenih salata sa sezonskim povrćem, maslinovo ulje, limun dresing, crni susam', en: 'Mixed greens with seasonal vegetables, olive oil, lemon dressing, black sesame', price: 1010, tags: ['vegan'] },
      { name: 'Rainbow sa tunom', sr: 'Miks zelenih salata sa sezonskim povrćem, tuna, maslinovo ulje, limun dresing, crni susam', en: 'Mixed greens with seasonal vegetables, tuna, olive oil, lemon dressing, black sesame', price: 1100, tags: [] },
      { name: 'Rocket', sr: 'Rukola, grilovana piletina, kus kus, kozji sir, čeri, urme, dresing od indijskog oraha', en: 'Arugula, grilled chicken, couscous, goat cheese, cherry tomatoes, dates, cashew dressing', price: 1390, tags: [] },
      { name: 'Iron Baby', sr: 'Baby spanać, grilovana ćuretina, feta sir, orasi, crveni luk, brusnica, dresing od grčkog jogurta', en: 'Baby spinach, grilled turkey, feta, walnuts, red onion, cranberries, Greek yogurt dressing', price: 1430, tags: [] }
    ]},
    { id: 'burgeri', sr: 'Burgeri', en: 'Burgers', items: [
      { name: 'Classic Burger', sr: 'Burger od 100% junećeg mesa, 1000 ostrva sos, kiseli krastavac, iceberg, crveni luk, čeri, sir, pečeni krompir, domaća zemička', en: '100% beef patty, Thousand Island sauce, pickles, iceberg, red onion, cherry tomatoes, cheese, roast potatoes, homemade bun', price: 1690, tags: [] },
      { name: 'Vege Burger', sr: 'Vege burger od crvenog pasulja, paradajz, zelena salata, halapenjo, domaći humus od leblebije, kiseli crveni luk, pečeni batat, domaća zemička', en: 'Red bean patty, tomato, lettuce, jalapeño, house chickpea hummus, pickled red onion, roast sweet potato, homemade bun', price: 1630, tags: [] },
      { name: 'R Pub Burger', sr: 'Burger od 100% junećeg mesa, gvakamole sos, čeri, rukola, iceberg, crveni luk, mladi sir, naš namaz, pečeni krompir sa ruzmarinom, salsa od paprike, domaća zemička', en: '100% beef patty, guacamole sauce, cherry tomatoes, arugula, iceberg, red onion, fresh cheese, our house spread, rosemary roast potatoes, pepper salsa, homemade bun', price: 1740, tags: ['najcesce'] }
    ]},
    { id: 'glavna-jela', sr: 'Glavna jela', en: 'Mains', items: [
      { name: 'Fit chicken', sr: 'Pileće grudi sa grila, kinoa, basmati pirinač, baby spanać, čeri, feta, limun, nar, domaći hleb', en: 'Grilled chicken breast, quinoa, basmati rice, baby spinach, cherry tomatoes, feta, lemon, pomegranate, homemade bread', price: 1490, tags: ['najcesce'] },
      { name: 'Bianca', sr: 'Grilovane ćureće grudi, jogurt sos, salata od rukole, komorača i narandže, nar, domaći hleb', en: 'Grilled turkey breast, yogurt sauce, arugula, fennel and orange salad, pomegranate, homemade bread', price: 1740, tags: [] },
      { name: 'Potaž dana', sr: '', en: '', price: 590, tags: ['najcesce'] },
      { name: 'Middle East chicken', sr: 'Pileći ražnjić, pita hleb, leblebije, grilovana tikvica, labneh, humus od cvekle, ukiseljeni luk, zaatar, limeta, sušeni paradajz', en: 'Chicken skewer, pita bread, chickpeas, grilled zucchini, labneh, beetroot hummus, pickled onion, za\'atar, lime, sun-dried tomato', price: 1740, tags: ['najcesce'] },
      { name: 'Potato bomb', sr: 'Kriške pečenog krompira, crni pasulj, paradajz, gvakamole, preliv od indijskog oraha, tucana paprika, beli luk, prženi kokos ili slanina', en: 'Roast potato wedges, black beans, tomato, guacamole, cashew dressing, crushed red pepper, garlic, toasted coconut or bacon', price: 1410, tags: [] }
    ]},
    { id: 'healthy-bowls', sr: 'Healthy bowls', en: 'Healthy bowls', items: [
      { name: 'Vege bowl', sr: 'Veganske ćufte od leblebije, kus kus u limun sosu, pečeni batat, čeri, domaći humus od leblebije, šargarepa, kiseli crveni luk, crveni kupus, čips od integralne tortilje', en: 'Vegan chickpea balls, couscous in lemon sauce, roast sweet potato, cherry tomatoes, house chickpea hummus, carrot, pickled red onion, red cabbage, wholegrain tortilla chips', price: 1580, tags: ['vegan'] },
      { name: 'Superbowl', sr: 'Ćufte od 100% junećeg mesa, rukola, čeri, feta sir, krastavac, pečeni batat, šargarepa, crveni kupus, halapenjo umak, slatko-kiseli sos, čips od integralne tortilje', en: '100% beef meatballs, arugula, cherry tomatoes, feta, cucumber, roast sweet potato, carrot, red cabbage, jalapeño dip, sweet and sour sauce, wholegrain tortilla chips', price: 1580, tags: ['najcesce'] },
      { name: 'Chimi bowl', sr: 'Tuna, avokado slajs, pečeni batat, karfiol, baby spanać, chimichurri sos, crni susam, korijander, limun dresing', en: 'Tuna, sliced avocado, roast sweet potato, cauliflower, baby spinach, chimichurri sauce, black sesame, coriander, lemon dressing', price: 1760, tags: [] },
      { name: 'Cancun bowl', sr: 'Integralna tortilja, meksičke veganske ćufte od crnog pasulja, pečena banana, edamame, zelena salata, paprika, kukuruz, BBQ, pirinač, gvakamole, meksički sos, korijander', en: 'Wholegrain tortilla, Mexican vegan black bean balls, roast banana, edamame, lettuce, pepper, corn, BBQ, rice, guacamole, Mexican sauce, coriander', price: 1790, tags: ['vegan'] },
      { name: 'Keto beef', sr: 'Ćufte od 100% junećeg mesa, avokado slajs, dva jaja na oko, mocarela, rukola, zelena salsa od rukole', en: '100% beef meatballs, sliced avocado, two fried eggs, mozzarella, arugula, green arugula salsa', price: 1680, tags: ['najcesce'] },
      { name: 'Greek Bowl', sr: 'Integralna tortilja, grilovana piletina, kinoa, čeri paradajz, svež krastavac, crne masline, crveni luk, feta sir, dresing od maslinovog ulja, tzatziki', en: 'Wholegrain tortilla, grilled chicken, quinoa, cherry tomatoes, fresh cucumber, black olives, red onion, feta, olive oil dressing, tzatziki', price: 1580, tags: [] }
    ]},
    { id: 'wrapovi', sr: 'Wrapovi', en: 'Wraps', items: [
      { name: 'Greek wrap', sr: 'Tortilja, grilovana piletina, tzatziki, mix salata, feta sir, paradajz', en: 'Tortilla, grilled chicken, tzatziki, mixed salad, feta, tomato', price: 1100, tags: ['najcesce'] },
      { name: '¡Viva México!', sr: 'Tortilja, mlevena junetina, gvakamole, pelat, iceberg radič, crveni pasulj, pirinač, kukuruz, taco začin, chipotle mayo', en: 'Tortilla, minced beef, guacamole, peeled tomatoes, iceberg, red beans, rice, corn, taco seasoning, chipotle mayo', price: 1100, tags: [] },
      { name: 'Tuna wrap', sr: 'Zelena tortilja, tuna, kinoa, crne masline, paprika, baby spanać, crveni kupus, dijon/vlašac dresing', en: 'Green tortilla, tuna, quinoa, black olives, pepper, baby spinach, red cabbage, Dijon/chive dressing', price: 1100, tags: [] },
      { name: 'Miami Burrito', sr: 'Crispy tortilja, kremasta kajgana od 3 jaja, slanina, avokado, cheddar sir, ukiseljeni luk, zelena salata, Miami sos (chipotle, mango)', en: 'Crispy tortilla, creamy three-egg scramble, bacon, avocado, cheddar, pickled onion, lettuce, Miami sauce (chipotle, mango)', price: 1150, tags: ['najcesce'] }
    ]},
    { id: 'slatko', sr: 'Slatko', en: 'Sweets', items: [
      { name: 'NYC Banana pudding', sr: '', en: '', price: 840, tags: [] },
      { name: 'Domaća torta', sr: '', en: '', price: 790, tags: [] },
      { name: 'San Sebastian', sr: 'Zapečeni baskijski cheesecake sa prelivom po izboru', en: 'Baked Basque cheesecake with a topping of your choice', price: 850, tags: [] },
      { name: 'Healthy Tiramisu', sr: 'Bez glutena', en: 'Gluten-free', price: 970, tags: ['vegan'] }
    ]},
    { id: 'sokovi', sr: 'Ceđeni sokovi', en: 'Fresh juices', items: [
      { name: 'Limunada', sr: '', en: '', price: 430, tags: [] },
      { name: 'Limunana', sr: '', en: '', price: 450, tags: [] },
      { name: 'Ceđeni grejp', sr: '', en: '', price: 530, tags: [] },
      { name: 'Ceđena pomorandža', sr: '', en: '', price: 565, tags: ['najcesce'] },
      { name: 'Citrus Mix', sr: 'Pomorandža, limun, grejp', en: 'Orange, lemon, grapefruit', price: 725, tags: [] }
    ]},
    { id: 'miksevi', sr: 'Ceđeni miks, smoothie, shake, mocktail', en: 'Juice mixes, smoothies, shakes, mocktails', items: [
      { name: 'Apple pie', sr: 'Jabuka, orasi, cimet', en: 'Apple, walnuts, cinnamon', price: 660, tags: [] },
      { name: 'Jaffa', sr: 'Pomorandža, kakao, badem, urme, banana, jabuka', en: 'Orange, cocoa, almond, dates, banana, apple', price: 680, tags: [] },
      { name: 'Very berry', sr: 'Borovnica, pomorandža, banana, jabuka', en: 'Blueberry, orange, banana, apple', price: 690, tags: [] },
      { name: 'Plazma shake', sr: 'Plazma, banana, mleko, med', en: 'Plazma biscuits, banana, milk, honey', price: 690, tags: [] },
      { name: 'Creamy', sr: 'Malina/borovnica, banana, pomorandža, jogurt', en: 'Raspberry/blueberry, banana, orange, yogurt', price: 590, tags: [] },
      { name: 'Pink Kiss', sr: 'Banana, malina, pomorandža', en: 'Banana, raspberry, orange', price: 690, tags: [] },
      { name: 'Ice Ice Baby', sr: 'Jagoda, sladoled, jogurt', en: 'Strawberry, ice cream, yogurt', price: 680, tags: [] },
      { name: 'Perfect skin', sr: 'Cvekla, jabuka, šargarepa, limun, đumbir', en: 'Beetroot, apple, carrot, lemon, ginger', price: 690, tags: [] },
      { name: 'Basic', sr: 'Pomorandža, jabuka, šargarepa', en: 'Orange, apple, carrot', price: 590, tags: [] },
      { name: 'OMG', sr: 'Ananas, limeta, jabuka, nana', en: 'Pineapple, lime, apple, mint', price: 690, tags: [] },
      { name: 'Oh la la', sr: 'Aronija, malina, nar, limeta, nana, soda', en: 'Chokeberry, raspberry, pomegranate, lime, mint, soda', price: 690, tags: [] },
      { name: 'Refresh', sr: 'Jabuka, nana, đumbir, krastavac', en: 'Apple, mint, ginger, cucumber', price: 590, tags: [] },
      { name: 'R Glow', sr: 'Kolagen, protein, plava spirulina, mango, banana', en: 'Collagen, protein, blue spirulina, mango, banana', price: 890, tags: ['proteinsko'] },
      { name: 'Sunscreen', sr: 'Kokosovo mleko, banana, ananas, kokosova voda, sirup od kokosa', en: 'Coconut milk, banana, pineapple, coconut water, coconut syrup', price: 870, tags: [] },
      { name: 'Green Paradise', sr: 'Jabuka, krastavac, celer, baby spanać', en: 'Apple, cucumber, celery, baby spinach', price: 700, tags: [] },
      { name: 'R Zen', sr: 'Kokosova voda, limeta, ananas, zlatna maka, nana', en: 'Coconut water, lime, pineapple, golden maca, mint', price: 720, tags: [] }
    ]},
    { id: 'kafa', sr: 'Kafa', en: 'Coffee', items: [
      { name: 'Espresso', sr: '', en: '', price: 330, tags: [] },
      { name: 'Espresso Doppio', sr: '', en: '', price: 370, tags: [] },
      { name: 'Espresso bez kofeina', sr: '', en: '', price: 495, tags: [] },
      { name: 'Cappuccino', sr: '', en: '', price: 370, tags: [] },
      { name: 'Cappuccino Doppio', sr: '', en: '', price: 490, tags: [] },
      { name: 'Cappuccino XL', sr: '', en: '', price: 440, tags: [] },
      { name: 'Pistaccino', sr: 'Premium cappuccino sa ukusom pistaća', en: 'Premium cappuccino with pistachio flavor', price: 730, tags: [] },
      { name: 'Ice coffee', sr: '', en: '', price: 520, tags: [] },
      { name: 'Ice Mocha', sr: '', en: '', price: 625, tags: [] },
      { name: 'Salted Caramel Ice coffee', sr: '', en: '', price: 765, tags: [] },
      { name: 'Protein Coffee', sr: '', en: '', price: 730, tags: ['proteinsko'] }
    ]},
    { id: 'specials', sr: 'Specials', en: 'Specials', items: [
      { name: 'Honey Vanilla Sky Latte', sr: 'Vanila, plava spirulina, med, mleko po izboru', en: 'Vanilla, blue spirulina, honey, milk of your choice', price: 755, tags: [] },
      { name: 'Strawberry Matcha', sr: 'Matcha, jagoda, ovseno mleko, kokos krema', en: 'Matcha, strawberry, oat milk, coconut cream', price: 830, tags: [] },
      { name: 'Iced Honey Matcha Latte', sr: 'Matcha, med, mleko', en: 'Matcha, honey, milk', price: 790, tags: [] },
      { name: 'R Isotonic', sr: 'Čaj od crvenog voća, hibiskus, kokosova voda, morska so', en: 'Red fruit tea, hibiscus, coconut water, sea salt', price: 730, tags: [] },
      { name: 'R Isotonic 2.0', sr: 'Čaj od citrusa, kurkuma, kokosova voda, morska so', en: 'Citrus tea, turmeric, coconut water, sea salt', price: 730, tags: [] },
      { name: 'Iced Ube Latte', sr: 'Ube, lešnik, mleko', en: 'Ube, hazelnut, milk', price: 690, tags: [] },
      { name: 'Strawberry Glaze', sr: 'Jagode, kokos krema, avokado, urme, morska so, kolagen, gel od morske alge', en: 'Strawberries, coconut cream, avocado, dates, sea salt, collagen, sea moss gel', price: 1030, tags: [] },
      { name: 'R Matcha', sr: 'Organska ceremonijalna matcha iz Japana', en: 'Organic ceremonial matcha from Japan', price: 4270, tags: [] },
      { name: 'Protein Matcha', sr: 'Organska matcha, bademovo mleko, agava, whey protein, banana', en: 'Organic matcha, almond milk, agave, whey protein, banana', price: 980, tags: ['proteinsko'] }
    ]},
    { id: 'protein', sr: 'R protein boost', en: 'R protein boost', items: [
      { name: 'Arnold Protein Shake', sr: 'Whey protein, sojino mleko, banana', en: 'Whey protein, soy milk, banana', price: 780, tags: ['proteinsko'] },
      { name: 'Protein Coffee', sr: '', en: '', price: 730, tags: ['proteinsko'] },
      { name: 'R Glow', sr: 'Kolagen, protein, plava spirulina, mango, banana', en: 'Collagen, protein, blue spirulina, mango, banana', price: 890, tags: ['proteinsko'] },
      { name: 'Bounty Butter', sr: 'Whey protein čokolada, kakao, kikiriki puter, avokado, kokos krema, bademovo mleko', en: 'Chocolate whey protein, cocoa, peanut butter, avocado, coconut cream, almond milk', price: 830, tags: ['proteinsko'] },
      { name: 'Protein Matcha', sr: 'Organska matcha, bademovo mleko, agava, whey protein, banana', en: 'Organic matcha, almond milk, agave, whey protein, banana', price: 980, tags: ['proteinsko'] }
    ]}
  ];

  /* ---------- Pomoćne funkcije ---------- */

  var STORAGE_KEY = 'rpub-lang';
  var state = { lang: 'sr', filter: 'all', query: '', diets: {} };

  function t(key) {
    var dict = I18N[state.lang] || I18N.sr;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function formatPrice(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' RSD';
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ---------- 3. Jezik ---------- */

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t('metaTitle');

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('metaDesc'));

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });

    // tekst sa linkovima (odgovori u Čestim pitanjima); sadržaj je naš, iz rečnika
    document.querySelectorAll('[data-i18n-html]').forEach(function (node) {
      node.innerHTML = t(node.getAttribute('data-i18n-html'));
    });

    // data-i18n-attr="aria-label:kljuc;placeholder:kljuc"
    document.querySelectorAll('[data-i18n-attr]').forEach(function (node) {
      node.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) node.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });

    document.querySelectorAll('.lang__btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === state.lang ? 'true' : 'false');
    });

    // klizač prekidača prati izabrani jezik (prekidač u headeru i onaj u hamburger meniju)
    document.querySelectorAll('.lang').forEach(function (langSwitch) {
      langSwitch.setAttribute('data-active', state.lang);
    });

    document.querySelectorAll('.masonry__item').forEach(function (btn) {
      var i = Number(btn.getAttribute('data-index'));
      btn.setAttribute('aria-label', t('g' + i) + ' (' + (i + 1) + ' ' + t('of') + ' ' + lightbox.items.length + ')');
    });

    renderFilters();
    renderMenu();
    fillDish();
    renderFavs();
    renderProof();
    if (lightbox.index !== null) updateLightbox();
  }

  function setLang(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // localStorage nije dostupan, jezik važi samo za ovu posetu
    }
    applyTranslations();
  }

  function initLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && I18N[saved]) state.lang = saved;
    } catch (e) {
      // ignorišemo, ostaje srpski
    }

    document.querySelectorAll('.lang__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'));
      });
    });
  }

  /* ---------- 4. Meni sa filterom ---------- */

  var filtersEl = document.getElementById('menu-filters');
  var menuEl = document.getElementById('menu-list');

  var navEl = document.getElementById('menu-nav');
  var searchEl = document.getElementById('menu-search');

  /* 15 kategorija je spojeno u 5 grupa, da navigacija stane u jedan red.
     "Novo" (dva pudinga) je u grupi Slatko i prikazuje se kao istaknut zeleni blok. */
  var GROUPS = [
    { id: 'all', sr: 'Sve', en: 'All', cats: null },
    { id: 'dorucak', sr: 'Doručak i brunch', en: 'Breakfast & brunch', cats: ['smoothie-bowls', 'brunch', 'sendvici'] },
    { id: 'obroci', sr: 'Obroci', en: 'Meals', cats: ['salate', 'burgeri', 'glavna-jela', 'healthy-bowls', 'wrapovi'] },
    { id: 'slatko', sr: 'Slatko', en: 'Sweet', cats: ['novo', 'slatko'] },
    { id: 'pica', sr: 'Pića', en: 'Drinks', cats: ['sokovi', 'miksevi', 'kafa'] },
    { id: 'specijalno', sr: 'Specijalno', en: 'Specials', cats: ['specials', 'protein'] }
  ];

  // oznake ishrane kao mali krugovi (VG, P) pored cene
  var DIET = {
    vegan: { abbr: 'VG', cls: 'diet--vegan' },
    proteinsko: { abbr: 'P', cls: 'diet--protein' }
  };

  function setActiveFilter(id) {
    filtersEl.querySelectorAll('.menu-tab').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-cat') === id ? 'true' : 'false');
    });
  }

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = '';

    GROUPS.forEach(function (group) {
      var btn = el('button', 'menu-tab', group[state.lang]);
      btn.type = 'button';
      btn.setAttribute('data-cat', group.id);
      btn.setAttribute('aria-pressed', group.id === state.filter ? 'true' : 'false');
      btn.addEventListener('click', function () {
        if (state.filter === group.id && !state.query) return;
        state.filter = group.id;
        // izbor grupe briše pretragu, da se ne bi dobila prazna lista
        if (state.query && searchEl) {
          searchEl.value = '';
          state.query = '';
        }
        setActiveFilter(group.id);
        renderMenu(true);
        scrollToMenuTop();
      });
      filtersEl.appendChild(btn);
    });
  }

  // pretraga ne zavisi od dijakritika ("cedjena" nalazi "ceđena")
  function normalizeText(s) {
    return String(s || '').toLowerCase()
      .replace(/đ/g, 'dj')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function dishMatches(item, cat) {
    for (var key in state.diets) {
      if (state.diets[key] && item.tags.indexOf(key) === -1) return false;
    }
    if (!state.query) return true;
    var hay = normalizeText([item.name, item.sr, item.en, cat.sr, cat.en].join(' '));
    return hay.indexOf(normalizeText(state.query)) !== -1;
  }

  // "1 artikal", "3 artikla", "12 artikala"; engleski "1 item", "5 items"
  function countLabel(n) {
    if (state.lang === 'en') return n + (n === 1 ? ' item' : ' items');
    var d = n % 10;
    var h = n % 100;
    if (d === 1 && h !== 11) return n + ' artikal';
    if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return n + ' artikla';
    return n + ' artikala';
  }

  function isFiltering() {
    if (state.query) return true;
    for (var key in state.diets) {
      if (state.diets[key]) return true;
    }
    return false;
  }

  function resetMenuFilters() {
    state.query = '';
    state.diets = {};
    state.filter = 'all';
    if (searchEl) searchEl.value = '';
    document.querySelectorAll('.diet-btn').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    setActiveFilter('all');
    renderMenu(true);
  }

  function initMenuControls() {
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.query = searchEl.value.trim();
        // pretraga ide kroz ceo meni, pa se aktivira "Sve"
        if (state.query && state.filter !== 'all') {
          state.filter = 'all';
          setActiveFilter('all');
        }
        renderMenu(false);
      });
    }
    // lupa u zalepljenoj traci (telefon): vraća do pretrage i otvara tastaturu
    var jumpBtn = document.getElementById('menu-jump');
    var barEl = document.getElementById('menu-bar');
    if (jumpBtn && searchEl && barEl) {
      jumpBtn.addEventListener('click', function () {
        var box = searchEl.closest('.menu-search') || searchEl;
        var target = window.scrollY + box.getBoundingClientRect().top - barEl.getBoundingClientRect().bottom - 12;
        if (target < window.scrollY) window.scrollTo(0, target);
        searchEl.focus({ preventScroll: true });
      });
    }
    document.querySelectorAll('.diet-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-diet');
        state.diets[key] = !state.diets[key];
        btn.setAttribute('aria-pressed', state.diets[key] ? 'true' : 'false');
        renderMenu(true);
        scrollToMenuTop();
      });
    });
  }

  // Filter je lepljiv. Ako je posetilac niže u dugoj listi, vraćamo ga na prvu kategoriju.
  function scrollToMenuTop() {
    if (!menuEl) return;
    // na telefonu je zalepljena samo traka sa kategorijama (.menu-nav nema svoju kutiju)
    var ref = navEl && navEl.getBoundingClientRect().height ? navEl : (document.getElementById('menu-bar') || filtersEl);
    var offset = ref.getBoundingClientRect().bottom + 16;
    var top = menuEl.getBoundingClientRect().top;
    if (top < offset) window.scrollBy(0, top - offset);
  }

  // Visina headera (na mobilnom ima dva reda) određuje gde se filter lepi
  function updateStickyOffset() {
    var header = document.getElementById('header');
    if (header) document.documentElement.style.setProperty('--sticky-top', header.offsetHeight + 'px');
  }

  /* Fotografije jela su privremene (demo).
     Ime fajla je naziv jela bez dijakritika (npr. "Ceđena pomorandža" -> cedjena-pomorandza.jpg).
     assets/jela/mali: sličice za meni, assets/jela: veće slike za "Najčešće poručivano". */
  // jela bez fotografije (prikazuje se placeholder); brendirane fotografije su zamenjene Unsplash fotografijama
  // (spisak izvora: assets/jela/unsplash-izvori.txt)
  var NO_PHOTO = {};

  function photoFile(name) {
    var slug = name.toLowerCase()
      .replace(/đ/g, 'dj')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    return NO_PHOTO[slug] ? null : slug + '.jpg';
  }

  function dishImage(src, className, alt, width, height) {
    var img = el('img', className);
    img.src = src;
    img.alt = alt;
    img.width = width;
    img.height = height;
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  }

  // cela kartica (u meniju i u "Najčešće poručivano") otvara popup sa većom fotografijom;
  // role=button da radi i sa tastature
  function makeOpenable(card, item, cat) {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', item.name + ', ' + formatPrice(item.price));
    card.addEventListener('click', function () { openDish(item, cat); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDish(item, cat);
      }
    });
  }

  function dietBadges(item) {
    var wrap = el('span', 'dish__badges');
    item.tags.forEach(function (key) {
      if (!DIET[key]) return;
      var b = el('span', 'diet ' + DIET[key].cls, DIET[key].abbr);
      b.title = TAGS[key][state.lang];
      b.setAttribute('aria-label', TAGS[key][state.lang]);
      wrap.appendChild(b);
    });
    if (item.tags.indexOf('najcesce') !== -1) wrap.appendChild(el('span', 'dish__pop', TAGS.najcesce[state.lang]));
    return wrap;
  }

  function renderDish(item, cat) {
    var article = el('article', 'dish');
    var file = photoFile(item.name);
    makeOpenable(article, item, cat);

    if (file) {
      // naziv jela je odmah pored, pa je alt prazan da ga čitač ekrana ne čita dvaput
      article.appendChild(dishImage('assets/jela/mali/' + file, 'dish__img', '', 300, 169));
    } else {
      var ph = el('div', 'ph dish__ph', t('photo'));
      ph.setAttribute('aria-hidden', 'true');
      article.appendChild(ph);
    }

    var body = el('div', 'dish__body');
    var top = el('div', 'dish__top');
    top.appendChild(el('h4', 'dish__name', item.name));
    if (item.tags.indexOf('novo') !== -1) top.appendChild(el('span', 'badge-new', t('badgeNew')));
    body.appendChild(top);

    var desc = item[state.lang];
    if (desc) body.appendChild(el('p', 'dish__desc', desc));

    var foot = el('div', 'dish__foot');
    foot.appendChild(dietBadges(item));
    foot.appendChild(el('span', 'dish__price', formatPrice(item.price)));
    body.appendChild(foot);

    article.appendChild(body);
    return article;
  }

  // istaknut zeleni blok "Novo u meniju"
  function renderNovo(cat, items) {
    var box = el('section', 'menu-novo');
    var head = el('div', 'menu-novo__head');
    head.appendChild(el('h3', 'menu-novo__title', t('novoTitle')));
    head.appendChild(el('span', 'menu-novo__sub', t('novoSub')));
    box.appendChild(head);

    var grid = el('div', 'menu-novo__grid');
    items.forEach(function (item) {
      var card = el('article', 'novo-card');
      makeOpenable(card, item, cat);
      var file = photoFile(item.name);
      if (file) card.appendChild(dishImage('assets/jela/velike/' + file, 'novo-card__img', '', 800, 450));
      var body = el('div', 'novo-card__body');
      body.appendChild(el('h4', 'novo-card__name', item.name));
      if (item[state.lang]) body.appendChild(el('p', 'novo-card__desc', item[state.lang]));
      body.appendChild(el('span', 'novo-card__price', formatPrice(item.price)));
      card.appendChild(body);
      grid.appendChild(card);
    });
    box.appendChild(grid);
    return box;
  }

  /* ---------- Popup jela ----------
     Veće fotografije (800 px, sa Wolta) su u assets/jela/velike i učitavaju se tek pri otvaranju. */
  var dishModal = document.getElementById('dish-modal');
  var dishOpen = null;

  function fillDish() {
    if (!dishOpen) return;
    var item = dishOpen.item;
    var file = photoFile(item.name);
    var media = document.getElementById('dm-media');
    media.innerHTML = '';
    if (file) {
      var img = el('img');
      img.src = 'assets/jela/velike/' + file;
      img.alt = item.name;
      media.appendChild(img);
    } else {
      media.appendChild(el('div', 'ph', t('photo') + ': ' + item.name.toUpperCase()));
    }
    document.getElementById('dm-cat').textContent = dishOpen.cat ? dishOpen.cat[state.lang] : '';
    document.getElementById('dm-name').textContent = item.name;
    document.getElementById('dm-price').textContent = formatPrice(item.price);
    var desc = document.getElementById('dm-desc');
    desc.textContent = item[state.lang] || '';
    desc.hidden = !item[state.lang];
    var tags = document.getElementById('dm-tags');
    tags.innerHTML = '';
    item.tags.forEach(function (key) {
      tags.appendChild(el('span', 'tag tag--' + key, TAGS[key][state.lang]));
    });
    tags.hidden = !item.tags.length;
  }

  function openDish(item, cat) {
    if (!dishModal || typeof dishModal.showModal !== 'function') return;
    dishOpen = { item: item, cat: cat, opener: document.activeElement };
    fillDish();
    dishModal.classList.remove('is-closing');
    dishModal.showModal();
    document.body.classList.add('is-locked');
  }

  function closeDish() {
    if (!dishModal || !dishModal.open || dishModal.classList.contains('is-closing')) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finish = function () {
      dishModal.classList.remove('is-closing');
      dishModal.close();
    };
    if (reduce) {
      finish();
      return;
    }
    // kratka animacija zatvaranja, pa tek onda close()
    dishModal.classList.add('is-closing');
    setTimeout(finish, 220);
  }

  if (dishModal) {
    document.getElementById('dm-close').addEventListener('click', closeDish);
    // klik na tamnu pozadinu (van kartice) zatvara popup
    dishModal.addEventListener('click', function (e) {
      if (e.target === dishModal) closeDish();
    });
    // Esc: umesto trenutnog zatvaranja ide ista animacija
    dishModal.addEventListener('cancel', function (e) {
      e.preventDefault();
      closeDish();
    });
    dishModal.addEventListener('close', function () {
      document.body.classList.remove('is-locked');
      if (dishOpen && dishOpen.opener && dishOpen.opener.focus) dishOpen.opener.focus({ preventScroll: true });
      dishOpen = null;
    });
  }

  // animate = true posle izbora kategorije: jela ulaze redom
  function renderMenu(animate) {
    if (!menuEl) return;
    menuEl.innerHTML = '';
    menuEl.classList.toggle('is-switching', !!animate);
    var dishIndex = 0;
    var shown = 0;

    var group = null;
    GROUPS.forEach(function (g) { if (g.id === state.filter) group = g; });

    MENU.filter(function (cat) {
      return !group || !group.cats || group.cats.indexOf(cat.id) !== -1;
    }).forEach(function (cat) {
      var items = cat.items.filter(function (item) { return dishMatches(item, cat); });
      if (!items.length) return;
      shown += items.length;

      // bez pretrage i filtera "Novo" je zelena kartica na vrhu;
      // u pretrazi su nova jela obične kartice sa bedžom NOVO
      if (cat.id === 'novo' && !isFiltering()) {
        menuEl.appendChild(renderNovo(cat, items));
        return;
      }

      var section = el('section', 'menu-cat');
      var head = el('div', 'menu-cat__head');
      head.appendChild(el('h3', 'menu-cat__title', cat[state.lang]));
      head.appendChild(el('span', 'menu-cat__count', countLabel(items.length)));
      section.appendChild(head);

      var grid = el('div', 'dishes');
      items.forEach(function (item) {
        var dish = renderDish(item, cat);
        // kašnjenje raste samo za prvih 12 jela, ostala ulaze odmah
        dish.style.setProperty('--d', Math.min(dishIndex++, 12));
        grid.appendChild(dish);
      });
      section.appendChild(grid);
      menuEl.appendChild(section);
    });

    if (!animate && !state.query) {
      addReveal(menuEl.querySelectorAll('.menu-novo, .menu-cat__head, .dish'));
    }

    if (!shown) {
      var empty = el('div', 'menu-empty');
      empty.appendChild(el('p', '', t('menuEmpty')));
      var reset = el('button', 'btn-pill btn-pill--honey', t('menuReset'));
      reset.type = 'button';
      reset.addEventListener('click', resetMenuFilters);
      empty.appendChild(reset);
      menuEl.appendChild(empty);
    }
  }

  /* ---------- Najčešće poručivano ----------
     Kartice se prave iz MENU, od jela sa oznakom "najcesce" koja imaju opis.
     Redosled ispod bira raznovrsnost (bowl, brunch, glavno jelo, burger, wrap). */

  var FAVORITES = ['House rules', 'Grilled chicken', 'Fit chicken', 'Superbowl', 'Keto beef', 'R Pub Burger', 'Tuna wrap', 'The Bavarian'];
  var favsEl = document.getElementById('favs');

  function findDish(name) {
    for (var c = 0; c < MENU.length; c++) {
      for (var i = 0; i < MENU[c].items.length; i++) {
        if (MENU[c].items[i].name === name) return { cat: MENU[c], item: MENU[c].items[i] };
      }
    }
    return null;
  }

  function renderFavs() {
    if (!favsEl) return;
    favsEl.innerHTML = '';

    FAVORITES.forEach(function (name) {
      var found = findDish(name);
      if (!found) return;
      var item = found.item;

      var card = el('article', 'fav');
      makeOpenable(card, item, found.cat);
      var photo = photoFile(item.name);
      if (photo) {
        card.appendChild(dishImage('assets/jela/velike/' + photo, 'fav__img', item.name, 800, 450));
      } else {
        var ph = el('div', 'ph fav__ph', t('photo') + ': ' + item.name.toUpperCase());
        ph.setAttribute('aria-hidden', 'true');
        card.appendChild(ph);
      }

      var body = el('div', 'fav__body');
      body.appendChild(el('p', 'fav__cat', found.cat[state.lang]));
      body.appendChild(el('h3', 'fav__name', item.name));
      if (item[state.lang]) body.appendChild(el('p', 'fav__desc', item[state.lang]));
      body.appendChild(el('p', 'fav__price', formatPrice(item.price)));
      card.appendChild(body);

      favsEl.appendChild(card);
    });
    addReveal(favsEl.querySelectorAll('.fav'));
  }

  /* ---------- 5. Galerija i lightbox ---------- */

  var lightbox = {
    root: document.getElementById('lightbox'),
    image: document.getElementById('lb-image'),
    caption: document.getElementById('lb-caption'),
    items: Array.prototype.slice.call(document.querySelectorAll('.masonry__item')),
    index: null,
    trigger: null
  };

  function updateLightbox() {
    var label = t('g' + lightbox.index);
    var thumb = lightbox.items[lightbox.index].querySelector('img');

    // u uvećanju je ista fotografija, cela (bez sečenja)
    lightbox.image.innerHTML = '';
    if (thumb) {
      var big = el('img');
      big.src = thumb.getAttribute('src');
      big.alt = label;
      lightbox.image.appendChild(big);
      lightbox.image.classList.add('has-img');
      lightbox.image.removeAttribute('aria-label');
    } else {
      lightbox.image.textContent = label;
      lightbox.image.setAttribute('aria-label', label);
    }
    lightbox.caption.textContent = label + ' · ' + (lightbox.index + 1) + ' / ' + lightbox.items.length;
  }

  function openLightbox(i, trigger) {
    lightbox.index = i;
    lightbox.trigger = trigger || null;
    updateLightbox();
    lightbox.root.hidden = false;
    document.body.classList.add('is-locked');
    lightbox.root.focus();
  }

  function closeLightbox() {
    lightbox.root.hidden = true;
    lightbox.index = null;
    document.body.classList.remove('is-locked');
    if (lightbox.trigger) lightbox.trigger.focus();
  }

  function stepLightbox(dir) {
    var n = lightbox.items.length;
    lightbox.index = (lightbox.index + dir + n) % n;
    updateLightbox();
  }

  function initGallery() {
    if (!lightbox.root) return;

    lightbox.items.forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLightbox(Number(btn.getAttribute('data-index')), btn);
      });
    });

    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-prev').addEventListener('click', function () { stepLightbox(-1); });
    document.getElementById('lb-next').addEventListener('click', function () { stepLightbox(1); });

    // klik van slike
    lightbox.root.addEventListener('click', function (e) {
      if (e.target === lightbox.root) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (lightbox.index === null) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'Tab') {
        // fokus ostaje u lightbox-u
        var focusables = lightbox.root.querySelectorAll('button');
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === lightbox.root)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- 6. Forma za rezervaciju ---------- */

  function todayIso() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function initForm() {
    var form = document.getElementById('reservation-form');
    var notice = document.getElementById('form-notice');
    if (!form) return;

    var required = ['name', 'phone', 'date', 'time', 'guests'];
    form.elements.date.min = todayIso();

    function isValid(name) {
      var value = String(form.elements[name].value || '').trim();
      if (name === 'guests') return value !== '' && Number(value) >= 1;
      if (name === 'phone') return value.replace(/\D/g, '').length >= 6;
      if (name === 'date') return value !== '' && value >= todayIso();
      return value !== '';
    }

    function showError(name, show) {
      var field = form.querySelector('[data-field="' + name + '"]');
      var input = form.elements[name];
      var err = field.querySelector('.field__err');
      field.classList.toggle('is-invalid', show);
      input.setAttribute('aria-invalid', show ? 'true' : 'false');
      err.hidden = !show;
    }

    required.forEach(function (name) {
      form.elements[name].addEventListener('input', function () {
        if (isValid(name)) showError(name, false);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var firstInvalid = null;
      required.forEach(function (name) {
        var ok = isValid(name);
        showError(name, !ok);
        if (!ok && !firstInvalid) firstInvalid = form.elements[name];
      });

      if (firstInvalid) {
        notice.hidden = true;
        firstInvalid.focus();
        return;
      }

      // TODO: povezati formu
      notice.hidden = false;
    });
  }

  /* ---------- Česta pitanja: otvaranje sa animacijom, otvoreno je samo jedno ----------
     Animira se visina celog <details> (od visine pitanja do pune visine),
     jer <details> bez JS-a ne može da se animira pri otvaranju i zatvaranju. */

  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.faq__item'));
    if (!items.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var canAnimate = !reduce && typeof Element.prototype.animate === 'function';
    var DURATION = 380;
    var EASING = 'cubic-bezier(.22, .7, .3, 1)';

    function stopAnim(item) {
      if (item._faqAnim) {
        item._faqAnim.cancel();
        item._faqAnim = null;
      }
    }

    function animateHeight(item, from, to, done) {
      item.style.overflow = 'hidden';
      var anim = item.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: DURATION, easing: EASING });
      item._faqAnim = anim;
      anim.onfinish = function () {
        item._faqAnim = null;
        item.style.overflow = '';
        if (done) done();
      };
    }

    function close(item) {
      if (!item.open) return;
      item.classList.remove('is-open');
      if (!canAnimate) {
        item.open = false;
        return;
      }
      var from = item.offsetHeight;
      stopAnim(item);
      var to = item.querySelector('summary').offsetHeight;
      animateHeight(item, from, to, function () { item.open = false; });
    }

    function open(item) {
      var from = item.offsetHeight;
      stopAnim(item);
      item.open = true;
      item.classList.add('is-open');
      if (!canAnimate) return;
      animateHeight(item, from, item.offsetHeight);
    }

    items.forEach(function (item) {
      item.classList.add('js-faq');
      if (item.open) item.classList.add('is-open');
      item.querySelector('summary').addEventListener('click', function (e) {
        e.preventDefault();
        // dok se zatvara, item.open je još true, pa se gleda klasa
        if (item.classList.contains('is-open')) {
          close(item);
          return;
        }
        items.forEach(function (other) {
          if (other !== item) close(other);
        });
        open(item);
      });
    });
  }

  /* ---------- Brojke ----------
     Demo vrednosti (izmišljene, zameniti pravim): Google ocena, broj recenzija i godine od otvaranja. */

  var PROOF = { rating: 4.7, reviews: 1248, opened: 2005 };

  function proofValue(key) {
    if (key === 'rating') return PROOF.rating;
    if (key === 'reviews') return PROOF.reviews;
    if (key === 'years') return new Date().getFullYear() - PROOF.opened;
    return 0;
  }

  // proofProgress: 0 pre animacije, 1 posle; između toga counter raste ka pravim brojkama
  var proofProgress = 1;

  function renderProof() {
    var loc = state.lang === 'en' ? 'en-GB' : 'sr-RS';
    document.querySelectorAll('[data-count]').forEach(function (node) {
      var key = node.getAttribute('data-count');
      var v = proofValue(key) * proofProgress;
      node.textContent = key === 'rating'
        ? v.toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
        : Math.round(v).toLocaleString(loc);
    });
    // zvezdice se pune zajedno sa ocenom
    var fill = document.querySelector('.stars__fill');
    if (fill) fill.style.width = (PROOF.rating * proofProgress / 5 * 100) + '%';
  }

  // brojke rastu od nule kad sekcija dođe u vidno polje (ease-out, oko 1,8 s)
  function initProofCounter() {
    var proof = document.querySelector('.proof');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!proof || reduce || !('IntersectionObserver' in window) || !window.requestAnimationFrame) return;

    proofProgress = 0;
    renderProof();

    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      var start = null;
      var DURATION = 1800;
      function step(now) {
        if (start === null) start = now;
        var x = Math.min((now - start) / DURATION, 1);
        proofProgress = 1 - Math.pow(1 - x, 3);
        renderProof();
        if (x < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }, { threshold: 0.35 });
    io.observe(proof);
  }


  /* ---------- 7. Fade-in pri skrolovanju ---------- */

  /* Svaki element sekcije (naslov, kartice, slike, pitanja...) ulazi zasebno, blago odozdo.
     Elementi koji se pojave u istom trenutku ulaze redom (kašnjenje --rv-i).
     Kartice koje script.js crta (Najčešće poručivano, meni) dobijaju animaciju pri svakom crtanju (addReveal).
     Posle animacije klase se skidaju, da elementi vrate svoje hover prelaze. */
  var REVEAL_TARGETS = [
    '.section-head .label', '.section-head .h2', '.section-head .lead-muted', '.section-head .menu-wolt', '.section-head > a',
    '.section > .wrap > .label', '.section > .wrap > .h2',
    '.menu-nav', '.menu-legend',
    '.about__text > *', '.fact', '.about__img1', '.about__img2', '.about__ring',
    '.masonry__item', '.proof__item', '.proof__link',
    '.faq__item',
    '.contact__list > li', '.map', '.form',
    '.footer__grid > *'
  ].join(', ');

  var revealObserver = null;

  function addReveal(nodes) {
    if (!revealObserver) return;
    Array.prototype.forEach.call(nodes, function (node) {
      node.classList.add('rv');
      revealObserver.observe(node);
    });
  }

  function initReveal() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('js-reveal');

    revealObserver = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var node = entry.target;
        revealObserver.unobserve(node);
        // redni broj u ovoj grupi (najviše 6, da poslednji ne kasne)
        var i = Math.min(k++, 6);
        node.style.setProperty('--rv-i', i);
        node.classList.add('is-in');
        setTimeout(function () {
          node.classList.remove('rv', 'is-in');
          node.style.removeProperty('--rv-i');
        }, i * 90 + 900);
      });
    }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });

    addReveal(document.querySelectorAll(REVEAL_TARGETS));
  }

  /* ---------- 8. Aktivni link u headeru ---------- */

  function initActiveNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    var byId = {};
    links.forEach(function (link) {
      byId[link.getAttribute('href').slice(1)] = link;
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.remove('is-active');
          link.removeAttribute('aria-current');
        });
        var active = byId[entry.target.id];
        if (active) {
          active.classList.add('is-active');
          active.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    Object.keys(byId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* ---------- 9. Hamburger meni (telefon) ---------- */

  function initBurger() {
    var header = document.getElementById('header');
    var btn = document.querySelector('.burger');
    var nav = document.getElementById('nav');
    if (!header || !btn || !nav) return;

    function setOpen(open) {
      header.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });

    // klik na link zatvara meni, pa stranica skroluje do sekcije
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        setOpen(false);
        btn.focus();
      }
    });

    // klik van headera zatvara meni
    document.addEventListener('click', function (e) {
      if (header.classList.contains('is-open') && !header.contains(e.target)) setOpen(false);
    });

    // na širem ekranu meni je uvek vidljiv, pa se stanje resetuje
    window.addEventListener('resize', function () {
      if (window.innerWidth > 767) setOpen(false);
    });
  }

  /* ---------- 10. Rezervacija: dugmad vode do forme ---------- */

  function initReserveLinks() {
    var form = document.getElementById('reservation-form');
    if (!form) return;
    var first = form.querySelector('input, select, textarea');
    var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    document.querySelectorAll('[data-reserve]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // kratko istakni formu da se vidi gde je posetilac stigao
        form.classList.remove('is-highlight');
        void form.offsetWidth;
        form.classList.add('is-highlight');
        // na računaru odmah kursor u prvo polje; na telefonu bez tastature preko pola ekrana
        if (first && finePointer) first.focus({ preventScroll: true });
        if (history.replaceState) history.replaceState(null, '', '#reservation-form');
      });
    });
  }

  /* ---------- Start ---------- */

  updateStickyOffset();
  window.addEventListener('resize', updateStickyOffset);
  initReveal();
  initLang();
  initMenuControls();
  initFaq();
  initGallery();
  initForm();
  initProofCounter();
  initActiveNav();
  initBurger();
  initReserveLinks();
  applyTranslations();
})();

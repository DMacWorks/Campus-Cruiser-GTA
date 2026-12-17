/* Campus Cruiser – gemeinsamer Kern (Route, Karten, Jamf). Keine DOM-Oberfläche. */
(() => {
  'use strict';
  const schools = [{"kommune": "Neuss", "name": "Adolf-Clarenbach-Schule", "address": "Clarenbachplatz 1, 41462 Neuss", "itas": "446", "label": "Adolf-Clarenbach-Schule"}, {"kommune": "Neuss", "name": "Albert-Schweitzer-Schule", "address": "Tulpenstr. 66, 41466 Neuss", "itas": "452", "label": "Albert-Schweitzer-Schule"}, {"kommune": "Neuss", "name": "Alexander-v.-Humboldt-Gymnasium", "address": "Bergheimer Str. 233, 41464 Neuss", "itas": "491", "label": "Alexander-v.-Humboldt-Gymnasium"}, {"kommune": "Neuss", "name": "Burgunderschule", "address": "Burgunderstr. 1, 41462 Neuss", "itas": "432", "label": "Burgunderschule"}, {"kommune": "Neuss", "name": "Comenius-Schule", "address": "Weberstr. 90a, 41464 Neuss", "itas": "473", "label": "Comenius-Schule"}, {"kommune": "Neuss", "name": "Die Brücke", "address": "Weißenberger Weg 151, 41462 Neuss", "itas": "447", "label": "Die Brücke"}, {"kommune": "Neuss", "name": "Die Brücke Dep", "address": "Heerderstr. 69, 41460 Neuss", "itas": "4471", "label": "Die Brücke Dep"}, {"kommune": "Neuss", "name": "Dreikönigenschule", "address": "Im Hammfelddamm 2a, 41460 Neuss", "itas": "434", "label": "Dreikönigenschule"}, {"kommune": "Neuss", "name": "Friedrich-von-Bodelschwingh-Schule", "address": "Weberstr. 49, 41464 Neuss", "itas": "448", "label": "Friedrich-von-Bodelschwingh-Schule"}, {"kommune": "Neuss", "name": "Ganztagsrealschule Norf", "address": "Feuerbachweg, 41469 Neuss", "itas": "484", "label": "Ganztagsrealschule Norf"}, {"kommune": "Neuss", "name": "Gebrüder-Grimm-Schule", "address": "Harfferstr. 9-11, 41469 Neuss", "itas": "454", "label": "Gebrüder-Grimm-Schule"}, {"kommune": "Neuss", "name": "Gesamtschule an der Erft", "address": "Aurinstr. 59, 41466 Neuss", "itas": "496", "label": "Gesamtschule an der Erft"}, {"kommune": "Neuss", "name": "Gesamtschule an der Erft Dep", "address": "Am Lindenplatz 29, 41466 Neuss", "itas": "4961", "label": "Gesamtschule an der Erft Dep"}, {"kommune": "Neuss", "name": "Gesamtschule Nordstadt", "address": "Leostr. 37, 41462 Neuss", "itas": "497", "label": "Gesamtschule Nordstadt"}, {"kommune": "Neuss", "name": "Gesamtschule Nordstadt Dep", "address": "Kaarster. 14, 41462 Neuss", "itas": "4971", "label": "Gesamtschule Nordstadt Dep"}, {"kommune": "Neuss", "name": "Gesamtschule Norf", "address": "Feuerbachweg 29, 41469 Neuss", "itas": "498", "label": "Gesamtschule Norf"}, {"kommune": "Neuss", "name": "Geschwister-Scholl-Grundschule", "address": "Ruhrstr. 38, 41469 Neuss", "itas": "459", "label": "Geschwister-Scholl-Grundschule"}, {"kommune": "Neuss", "name": "Görresschule", "address": "Konrad-Adenauer-Ring 67, 41464 Neuss", "itas": "436", "label": "Görresschule"}, {"kommune": "Neuss", "name": "Grundschule Allerheiligen", "address": "Am Henselsgraben 15, 41470 Neuss", "itas": "453", "label": "Grundschule Allerheiligen"}, {"kommune": "Neuss", "name": "Gymnasium Norf", "address": "Eichenallee 8, 41469 Neuss", "itas": "494", "label": "Gymnasium Norf"}, {"kommune": "Neuss", "name": "Herbert-Karrenberg-Schule", "address": "Neusser Weyhe 20, 41462 Neuss", "itas": "476", "label": "Herbert-Karrenberg-Schule"}, {"kommune": "Neuss", "name": "Janusz-Korczak-Gesamtschule", "address": "Platz am Niedertor 6, 41460 Neuss", "itas": "495", "label": "Janusz-Korczak-Gesamtschule"}, {"kommune": "Neuss", "name": "Janusz-Korczak-Gesamtschule Dep", "address": "Schwannstr. 39, 41460 Neuss", "itas": "4951", "label": "Janusz-Korczak-Gesamtschule Dep"}, {"kommune": "Neuss", "name": "Karl-Kreiner-Schule", "address": "Gladbacherstr. 60, 41462 Neuss", "itas": "444", "label": "Karl-Kreiner-Schule"}, {"kommune": "Neuss", "name": "Kreuzschule", "address": "Sternstr. 43-45, 41460 Neuss", "itas": "440", "label": "Kreuzschule"}, {"kommune": "Neuss", "name": "Kyburg", "address": "Maximilian-Kolbe-Str. 14, 41466 Neuss", "itas": "430", "label": "Kyburg"}, {"kommune": "Neuss", "name": "Leoschule", "address": "Am Kivitzbusch 30, 41462 Neuss", "itas": "441", "label": "Leoschule"}, {"kommune": "Neuss", "name": "Marie-Curie-Gymnasium", "address": "Jostenallee 49-51, 41462 Neuss", "itas": "493", "label": "Marie-Curie-Gymnasium"}, {"kommune": "Neuss", "name": "Marie-Curie-Gymnasium Dep", "address": "Annostr. 30, 41462 Neuss", "itas": "4931", "label": "Marie-Curie-Gymnasium Dep"}, {"kommune": "Neuss", "name": "Martin-Luther-Schule", "address": "Sternstr. 45, 41460 Neuss", "itas": "449", "label": "Martin-Luther-Schule"}, {"kommune": "Neuss", "name": "Martinus-Schule Holzheim", "address": "Martinstr. 19-21, 41472 Neuss", "itas": "455", "label": "Martinus-Schule Holzheim"}, {"kommune": "Neuss", "name": "Maximilian-Kolbe-Schule", "address": "Bergheimer Str. 213, 41464 Neuss", "itas": "462", "label": "Maximilian-Kolbe-Schule"}, {"kommune": "Neuss", "name": "Münsterschule", "address": "Hafenstr. 29, 41460 Neuss", "itas": "443", "label": "Münsterschule"}, {"kommune": "Neuss", "name": "Nelly-Sachs-Gymnasium", "address": "Eichendorffstr. 65, 41464 Neuss", "itas": "492", "label": "Nelly-Sachs-Gymnasium"}, {"kommune": "Neuss", "name": "Pestalozzischule", "address": "Pestalozzistr. 2, 41468 Neuss", "itas": "437", "label": "Pestalozzischule"}, {"kommune": "Neuss", "name": "Quirinus-Gymnasium", "address": "Sternstr. 49, 41460 Neuss", "itas": "489", "label": "Quirinus-Gymnasium"}, {"kommune": "Neuss", "name": "Realschule Holzheim", "address": "Reuschenbergerstr. 28a, 41472 Neuss", "itas": "486", "label": "Realschule Holzheim"}, {"kommune": "Neuss", "name": "Rita-Süssmuth-Realschule", "address": "Gnadentaler Allee 36a, 41468 Neuss", "itas": "", "label": "Rita-Süssmuth-Realschule"}, {"kommune": "Neuss", "name": "Realschule Südstadt", "address": "Weberstr. 90, 41464 Neuss", "itas": "483", "label": "Realschule Südstadt"}, {"kommune": "Neuss", "name": "Richard-Schirrman-Schule", "address": "Hoistener Schulstr. 13-15, 41469 Neuss", "itas": "457", "label": "Richard-Schirrman-Schule"}, {"kommune": "Neuss", "name": "Sekundarschule Neuss", "address": "Gnadentaler Allee 36a, 41468 Neuss", "itas": "472", "label": "Sekundarschule Neuss"}, {"kommune": "Neuss", "name": "St.-Andreas-Schule", "address": "Norfer Schulstr. 13, 41469 Neuss", "itas": "458", "label": "St.-Andreas-Schule"}, {"kommune": "Neuss", "name": "St.-Hubertus-Schule", "address": "Aurinstr. 57, 41466 Neuss", "itas": "438", "label": "St.-Hubertus-Schule"}, {"kommune": "Neuss", "name": "St.-Konrad-Schule", "address": "Löhrerstr. 7, 41468 Neuss", "itas": "439", "label": "St.-Konrad-Schule"}, {"kommune": "Neuss", "name": "St.-Martinus-Schule", "address": "Rheinfährstr. 161, 41468 Neuss", "itas": "442", "label": "St.-Martinus-Schule"}, {"kommune": "Neuss", "name": "St.-Stephanus-Schule", "address": "Birkhofstr. 26, 41472 Neuss", "itas": "456", "label": "St.-Stephanus-Schule"}, {"kommune": "Neuss", "name": "St.Peter-Schule", "address": "Rosellener Schulstr. 9, 41470 Neuss", "itas": "460", "label": "St.Peter-Schule"}, {"kommune": "Neuss", "name": "Theodor-Schwann-Kolleg", "address": "Lahnstr. 2-4, 41469 Neuss", "itas": "488", "label": "Theodor-Schwann-Kolleg"}, {"kommune": "Neuss", "name": "VHS Neuss", "address": "Brückstraße 1, 41460 Neuss", "itas": "499", "label": "VHS Neuss"}, {"kommune": "Jüchen", "name": "Gemeinschaftsgrundschule Jüchen", "address": "In den Weiden 16, 41363 Jüchen", "itas": "", "label": "Gemeinschaftsgrundschule Jüchen"}, {"kommune": "Jüchen", "name": "Gesamtschule Jüchen", "address": "Stadionstraße 77, 41363 Jüchen", "itas": "", "label": "Gesamtschule Jüchen"}, {"kommune": "Jüchen", "name": "GS Hochneukirch-Otzenrath", "address": "Mühlenstraße 2, 41363 Jüchen", "itas": "", "label": "GS Hochneukirch-Otzenrath (Mühlenstraße 2)"}, {"kommune": "Jüchen", "name": "GS Hochneukirch-Otzenrath", "address": "Jahnstraße 15, 41363 Jüchen", "itas": "", "label": "GS Hochneukirch-Otzenrath (Jahnstraße 15)"}, {"kommune": "Jüchen", "name": "Gymnasium Jüchen", "address": "Stadionstraße 75, 41363 Jüchen", "itas": "", "label": "Gymnasium Jüchen"}, {"kommune": "Jüchen", "name": "Lindenschule", "address": "Schulstraße 69a, 41363 Jüchen-Gierath", "itas": "", "label": "Lindenschule (Schulstraße 69a)"}, {"kommune": "Jüchen", "name": "Lindenschule", "address": "Bachstraße 27, 41363 Jüchen-Stessen", "itas": "", "label": "Lindenschule (Bachstraße 27)"}, {"kommune": "Grevenbroich", "name": "3. Gesamtschule Grevenbroich", "address": "Bergheimer Straße 49/51, 41515 Grevenbroich", "itas": "", "label": "3. Gesamtschule Grevenbroich"}, {"kommune": "Grevenbroich", "name": "Diedrich-Uhlhorn-Realschule", "address": "Heyerweg 12, 41516 Grevenbroich-Wevelinghoven", "itas": "", "label": "Diedrich-Uhlhorn-Realschule"}, {"kommune": "Grevenbroich", "name": "Erasmus-Gymnasium", "address": "Röntgenstraße 2-10, 41515 Grevenbroich", "itas": "", "label": "Erasmus-Gymnasium"}, {"kommune": "Grevenbroich", "name": "Erich Kästner-Schule", "address": "Hebbelstraße 1, 41515 Grevenbroich-Elsen", "itas": "", "label": "Erich Kästner-Schule"}, {"kommune": "Grevenbroich", "name": "Gebrüder-Grimm-Grundschule", "address": "Oststraße 20, 41516 Grevenbroich-Wevelinghoven", "itas": "", "label": "Gebrüder-Grimm-Grundschule"}, {"kommune": "Grevenbroich", "name": "GGS Kapellen", "address": "St.-Clemens-Straße 2a, 41516 Grevenbroich-Kapellen", "itas": "", "label": "GGS Kapellen (St.-Clemens-Straße 2a)"}, {"kommune": "Grevenbroich", "name": "GGS Kapellen", "address": "Schulstraße 5, 41516 Grevenbroich-Hemmerden", "itas": "", "label": "GGS Kapellen (Schulstraße 5)"}, {"kommune": "Grevenbroich", "name": "Grundschule Am Welchenberg", "address": "Willibrordusstraße 2, 41517 Grevenbroich-Neuenhausen", "itas": "", "label": "Grundschule Am Welchenberg"}, {"kommune": "Grevenbroich", "name": "Grundschule Arche Noah", "address": "Fröbelstraße 19, 41515 Grevenbroich-Noithausen", "itas": "", "label": "Grundschule Arche Noah"}, {"kommune": "Grevenbroich", "name": "Grundschule Erftaue", "address": "Hünselerstraße 3, 41517 Grevenbroich-Gustorf", "itas": "", "label": "Grundschule Erftaue"}, {"kommune": "Grevenbroich", "name": "Grundschule St. Josef", "address": "Erftwerkstraße 50, 41515 Grevenbroich", "itas": "", "label": "Grundschule St. Josef"}, {"kommune": "Grevenbroich", "name": "Jakobus-Schule", "address": "An den Hecken 4, 41516 Grevenbroich-Neukirchen", "itas": "", "label": "Jakobus-Schule"}, {"kommune": "Grevenbroich", "name": "Käthe-Kollwitz-Gesamtschule", "address": "Hans-Böckler-Straße 19, 41515 Grevenbroich", "itas": "", "label": "Käthe-Kollwitz-Gesamtschule"}, {"kommune": "Grevenbroich", "name": "Pascal-Gymnasium", "address": "Schwarzer Weg 1, 41515 Grevenbroich", "itas": "", "label": "Pascal-Gymnasium"}, {"kommune": "Grevenbroich", "name": "KGS St. Martin", "address": "Graf-Kessel-Straße 13, 41515 Grevenbroich", "itas": "", "label": "KGS St. Martin"}, {"kommune": "Grevenbroich", "name": "Viktoria-Schule", "address": "Weidenpeschstraße 3, 41517 Grevenbroich-Frimmersdorf", "itas": "", "label": "Viktoria-Schule"}, {"kommune": "Grevenbroich", "name": "Wilhelm-von-Humboldt-Gesamtschule", "address": "Hans-Sachs-Straße 30-32, 41515 Grevenbroich-Orken", "itas": "", "label": "Wilhelm-von-Humboldt-Gesamtschule (Hans-Sachs-Straße 30-32)"}, {"kommune": "Grevenbroich", "name": "Wilhelm-von-Humboldt-Gesamtschule", "address": "Parkstraße 1, 41515 Grevenbroich", "itas": "", "label": "Wilhelm-von-Humboldt-Gesamtschule (Parkstraße 1)"}, {"kommune": "Kaarst", "name": "Albert-Einstein-Gymnasium", "address": "Am Schulzentrum 14, 41564 Kaarst", "itas": "", "label": "Albert-Einstein-Gymnasium"}, {"kommune": "Kaarst", "name": "Astrid-Lindgren-Schule", "address": "Marienplatz 4, 41564 Kaarst", "itas": "", "label": "Astrid-Lindgren-Schule"}, {"kommune": "Kaarst", "name": "Emmy-Noether-Gesamtschule", "address": "Riskeskirchweg 1, 41564 Kaarst", "itas": "", "label": "Emmy-Noether-Gesamtschule"}, {"kommune": "Kaarst", "name": "GGS Stakerseite", "address": "Pestalozzistraße 3, 41564 Kaarst", "itas": "", "label": "GGS Stakerseite"}, {"kommune": "Kaarst", "name": "GGS Vorst", "address": "Antoniusplatz 27, 41564 Kaarst", "itas": "", "label": "GGS Vorst"}, {"kommune": "Kaarst", "name": "Georg-Büchner-Gymnasium", "address": "Am Holzbüttger Haus 1, 41564 Kaarst", "itas": "", "label": "Georg-Büchner-Gymnasium"}, {"kommune": "Kaarst", "name": "Grundschule Budica", "address": "Lichtenvoorder Straße 35, 41564 Kaarst", "itas": "", "label": "Grundschule Budica"}, {"kommune": "Kaarst", "name": "Katholische Grundschule Kaarst", "address": "Alte Heerstraße 79, 41564 Kaarst", "itas": "", "label": "Katholische Grundschule Kaarst"}, {"kommune": "Kaarst", "name": "Matthias-Claudius-Schule", "address": "Grünstraße 8, 41564 Kaarst", "itas": "", "label": "Matthias-Claudius-Schule"}, {"kommune": "Kaarst", "name": "Realschule Kaarst", "address": "Halestraße 5, 41564 Kaarst", "itas": "", "label": "Realschule Kaarst"}, {"kommune": "Meerbusch", "name": "Adam-Riese-Schule", "address": "Witzfeldstraße 41-43, 40667 Meerbusch", "itas": "", "label": "Adam-Riese-Schule"}, {"kommune": "Meerbusch", "name": "Brüder-Grimm-Schule", "address": "Büdericher Allee 17-23, 40667 Meerbusch", "itas": "", "label": "Brüder-Grimm-Schule"}, {"kommune": "Meerbusch", "name": "Eichendorff-Schule", "address": "Görresstraße 4, 40670 Meerbusch", "itas": "", "label": "Eichendorff-Schule"}, {"kommune": "Meerbusch", "name": "Maria-Montessori-Gesamtschule", "address": "Weißenberger Weg 8-12, 40667 Meerbusch", "itas": "", "label": "Maria-Montessori-Gesamtschule"}, {"kommune": "Meerbusch", "name": "Martinus-Schule", "address": "Fouesnantplatz 2, 40670 Meerbusch", "itas": "", "label": "Martinus-Schule"}, {"kommune": "Meerbusch", "name": "Mataré-Gymnasium", "address": "Niederdonker Straße 32, 40667 Meerbusch", "itas": "", "label": "Mataré-Gymnasium"}, {"kommune": "Meerbusch", "name": "Mauritius-Schule", "address": "Dorfstraße 18, 40667 Meerbusch", "itas": "", "label": "Mauritius-Schule"}, {"kommune": "Meerbusch", "name": "Meerbusch-Gymnasium", "address": "Mönkesweg 58, 40670 Meerbusch", "itas": "", "label": "Meerbusch-Gymnasium"}, {"kommune": "Meerbusch", "name": "Nikolaus-Schule", "address": "Wienenweg 38, 40670 Meerbusch", "itas": "", "label": "Nikolaus-Schule"}, {"kommune": "Meerbusch", "name": "Pastor-Jacobs-Schule", "address": "Kemperallee 6, 40668 Meerbusch", "itas": "", "label": "Pastor-Jacobs-Schule"}, {"kommune": "Meerbusch", "name": "Realschule Osterath", "address": "Görresstraße 6, 40670 Meerbusch", "itas": "", "label": "Realschule Osterath"}, {"kommune": "Meerbusch", "name": "Theodor-Fliedner-Schule", "address": "Im Schieb 2-8, 40668 Meerbusch", "itas": "", "label": "Theodor-Fliedner-Schule"}];
  // Telefonzentralen/Sekretariate, recherchiert am 11.12.2026 in offiziellen
  // Schul- bzw. Kommunalverzeichnissen. Rufnummern ohne Trennzeichen werden
  // vom tel:-Link direkt an die Telefon-App übergeben.
  // Quellen: neuss.de/service/bildung/schulen; opendata.rhein-kreis-neuss.de
  // (Schulverzeichnisse Neuss und Grevenbroich); juechen.de/lebenslagen/kitas-und-schulen;
  // kaarst.de/schule-bildung-und-sport/schule/schulen-in-kaarst;
  // meerbusch.de/leben-in-meerbusch/bildung-und-schule/schulen-in-meerbusch.
  const schoolPhones = {
    'Adolf-Clarenbach-Schule': '02131904350',
    'Albert-Schweitzer-Schule': '02131904710',
    'Alexander-v.-Humboldt-Gymnasium': '02131907430',
    'Burgunderschule': '02131904570',
    'Comenius-Schule': '02131907680',
    'Die Brücke': '02131904370',
    'Die Brücke Dep': '02131904390',
    'Dreikönigenschule': '02131904592',
    'Friedrich-von-Bodelschwingh-Schule': '02131904330',
    'Ganztagsrealschule Norf': '0213791880',
    'Gebrüder-Grimm-Schule': '02131904720',
    'Gesamtschule an der Erft': '02131907550',
    'Gesamtschule an der Erft Dep': '02131907550',
    'Gesamtschule Nordstadt': '02131907610',
    'Gesamtschule Nordstadt Dep': '02131907610',
    'Gesamtschule Norf': '02131904450',
    'Geschwister-Scholl-Grundschule': '02131904360',
    'Görresschule': '02131904580',
    'Grundschule Allerheiligen': '02131907720',
    'Gymnasium Norf': '02131904070',
    'Herbert-Karrenberg-Schule': '02131569937',
    'Janusz-Korczak-Gesamtschule': '02131907500',
    'Janusz-Korczak-Gesamtschule Dep': '02131907500',
    'Karl-Kreiner-Schule': '02131904700',
    'Kreuzschule': '02131904650',
    'Kyburg': '02131904560',
    'Leoschule': '02131904670',
    'Marie-Curie-Gymnasium': '02131904400',
    'Marie-Curie-Gymnasium Dep': '02131904400',
    'Martin-Luther-Schule': '02131904660',
    'Martinus-Schule Holzheim': '02131904730',
    'Maximilian-Kolbe-Schule': '02131940560',
    'Münsterschule': '02131904690',
    'Nelly-Sachs-Gymnasium': '02131907400',
    'Pestalozzischule': '02131904600',
    'Quirinus-Gymnasium': '02131907460',
    'Realschule Holzheim': '02131904780',
    'Rita-Süssmuth-Realschule': '02131904780',
    'Realschule Südstadt': '02131940563',
    'Richard-Schirrman-Schule': '02137906377',
    // Die Sekundarschule Neuss wurde zum 31.07.2023 geschlossen; keine aktive Nummer.
    'St.-Andreas-Schule': '02131904770',
    'St.-Hubertus-Schule': '02131904620',
    'St.-Konrad-Schule': '02131904630',
    'St.-Martinus-Schule': '02131904680',
    'St.-Stephanus-Schule': '02131904750',
    'St.Peter-Schule': '02131904500',
    'Theodor-Schwann-Kolleg': '02131525510',
    'VHS Neuss': '02131904151',

    'Gemeinschaftsgrundschule Jüchen': '021659154601',
    'Gesamtschule Jüchen': '021659154200',
    'GS Hochneukirch-Otzenrath': '021659154501',
    'Gymnasium Jüchen': '021659154100',
    'Lindenschule': '021659154701',

    '3. Gesamtschule Grevenbroich': '021816089270',
    'Diedrich-Uhlhorn-Realschule': '021816089250',
    'Erasmus-Gymnasium': '021816089100',
    'Erich Kästner-Schule': '0218141879',
    'Gebrüder-Grimm-Grundschule': '0218174018',
    'GGS Kapellen': '0218218280',
    'Grundschule Am Welchenberg': '0218161661',
    'Grundschule Arche Noah': '0218141936',
    'Grundschule Erftaue': '02181498476',
    'Grundschule St. Josef': '0218163113',
    'Jakobus-Schule': '021829633',
    'Käthe-Kollwitz-Gesamtschule': '021816089140',
    'Pascal-Gymnasium': '021816089200',
    'KGS St. Martin': '021811388',
    'Viktoria-Schule': '0218180433',
    'Wilhelm-von-Humboldt-Gesamtschule': '02181608621',

    'Albert-Einstein-Gymnasium': '02131512590',
    'Astrid-Lindgren-Schule': '02131661963',
    'Emmy-Noether-Gesamtschule': '02131202750',
    'GGS Stakerseite': '021316619330',
    'GGS Vorst': '02131886349',
    'Georg-Büchner-Gymnasium': '02131795380',
    'Grundschule Budica': '02131718570',
    'Katholische Grundschule Kaarst': '02131406580',
    'Matthias-Claudius-Schule': '02131402160',
    'Realschule Kaarst': '021316619980',

    'Adam-Riese-Schule': '0213213990',
    'Brüder-Grimm-Schule': '02132754900',
    'Eichendorff-Schule': '0215952080',
    'Maria-Montessori-Gesamtschule': '0213299640',
    'Martinus-Schule': '021596169',
    'Mataré-Gymnasium': '02132509500',
    'Mauritius-Schule': '02132754910',
    'Meerbusch-Gymnasium': '0215996560',
    'Nikolaus-Schule': '02159526611',
    'Pastor-Jacobs-Schule': '0215060870',
    'Realschule Osterath': '02159679710',
    'Theodor-Fliedner-Schule': '0215060860'
  };
  // Öffentliche Schuladressen aus den offiziellen Verzeichnissen der Kommunen
  // sowie dem Open-Data-Verzeichnis des Rhein-Kreises Neuss.
  const schoolEmails = {
    'Adolf-Clarenbach-Schule': 'adolf-clarenbach-schule@stadt.neuss.de',
    'Albert-Schweitzer-Schule': 'albert-schweitzer-schule@stadt.neuss.de',
    'Alexander-v.-Humboldt-Gymnasium': 'avhgneuss@stadt.neuss.de',
    'Burgunderschule': 'burgunderschule@stadt.neuss.de',
    'Comenius-Schule': 'comenius-gesamtschule@stadt.neuss.de',
    'Die Brücke': '104188@schule.nrw.de',
    'Die Brücke Dep': 'grundschulediebruecke@gmx.de',
    'Dreikönigenschule': 'dreikoenigenschule@stadt.neuss.de',
    'Friedrich-von-Bodelschwingh-Schule': 'bodelschwinghschule@gmx.net',
    'Gebrüder-Grimm-Schule': 'ggs-erfttal@stadt.neuss.de',
    'Gesamtschule an der Erft': 'mail@ge-erft.de',
    'Gesamtschule an der Erft Dep': 'mail@ge-erft.de',
    'Gesamtschule Nordstadt': 'ge.nord@stadt.neuss.de',
    'Gesamtschule Nordstadt Dep': 'ge.nord@stadt.neuss.de',
    'Gesamtschule Norf': 'Gesamtschule-Norf@stadt.neuss.de',
    'Geschwister-Scholl-Grundschule': 'ggsgs@stadt.neuss.de',
    'Görresschule': 'goerresschule@stadt.neuss.de',
    'Grundschule Allerheiligen': 'grundschule-allerheiligen@stadt.neuss.de',
    'Gymnasium Norf': 'info@gymnasium-norf.de',
    'Herbert-Karrenberg-Schule': 'mail@hks-neuss.de',
    'Janusz-Korczak-Gesamtschule': 'mail@jkg-neuss.de',
    'Janusz-Korczak-Gesamtschule Dep': 'mail@jkg-neuss.de',
    'Karl-Kreiner-Schule': 'karl-kreiner-schule@web.de',
    'Kreuzschule': 'schule@kreuzschule-neuss.de',
    'Kyburg': 'ggskyburg@stadt.neuss.de',
    'Leoschule': 'leoschule@stadt.neuss.de',
    'Marie-Curie-Gymnasium': 'mcg@stadt.neuss.de',
    'Marie-Curie-Gymnasium Dep': 'mcg@stadt.neuss.de',
    'Martinus-Schule Holzheim': '107700@schule.nrw.de',
    'Münsterschule': 'muensterschuleneuss@arcor.de',
    'Nelly-Sachs-Gymnasium': 'nelly-sachs@stadt.neuss.de',
    'Pestalozzischule': 'pestalozzischule@stadt.neuss.de',
    'Quirinus-Gymnasium': 'quirinus-gymnasium@stadt.neuss.de',
    'Rita-Süssmuth-Realschule': 'rs-holzheim@stadt.neuss.de',
    'Richard-Schirrman-Schule': '107773@schule.nrw.de',
    'St.-Andreas-Schule': 'info@st-andreasschule.de',
    'St.-Hubertus-Schule': 'info@st-hubertus-grundschule-neuss.de',
    'St.-Konrad-Schule': 'St.-Konrad-Schule@stadt.neuss.de',
    'St.-Martinus-Schule': 'St.Martinus-Schule@stadt.neuss.de',
    'St.-Stephanus-Schule': '107694@schule.nrw.de',
    'St.Peter-Schule': 'St-Peter-Schule@stadt.neuss.de',
    'VHS Neuss': 'vhs@stadt.neuss.de',

    'Gemeinschaftsgrundschule Jüchen': 'ggs-juechen@juechen.de',
    'Gesamtschule Jüchen': 'gesamtschule@juechen.de',
    'GS Hochneukirch-Otzenrath': 'gs-hochneukirch-otzenrath@juechen.de',
    'Gymnasium Jüchen': 'gymnasium@juechen.de',
    'Lindenschule': 'lindenschule@juechen.de',

    '3. Gesamtschule Grevenbroich': '100172@schule.nrw.de',
    'Diedrich-Uhlhorn-Realschule': '159529@schule.nrw.de',
    'Erasmus-Gymnasium': '165712@schule.nrw.de',
    'Erich Kästner-Schule': '107475@schule.nrw.de',
    'Gebrüder-Grimm-Grundschule': '107542@schule.nrw.de',
    'GGS Kapellen': '108017@schule.nrw.de',
    'Grundschule Am Welchenberg': '107487@schule.nrw.de',
    'Grundschule Arche Noah': '107505@schule.nrw.de',
    'Grundschule Erftaue': '107657@schule.nrw.de',
    'Grundschule St. Josef': '107517@schule.nrw.de',
    'Jakobus-Schule': '107761@schule.nrw.de',
    'Käthe-Kollwitz-Gesamtschule': '191504@schule.nrw.de',
    'Pascal-Gymnasium': '165724@schule.nrw.de',
    'KGS St. Martin': '107499@schule.nrw.de',
    'Viktoria-Schule': '107888@schule.nrw.de',
    'Wilhelm-von-Humboldt-Gesamtschule': '198146@schule.nrw.de',

    'Albert-Einstein-Gymnasium': 'aeg@kaarst.de',
    'Astrid-Lindgren-Schule': 'Astrid-Lindgren-Schule@kaarst.de',
    'Emmy-Noether-Gesamtschule': 'gesamtschule@kaarst.de',
    'GGS Stakerseite': 'ggs-stakerseite@kaarst.de',
    'GGS Vorst': 'ggs-vorst@kaarst.de',
    'Georg-Büchner-Gymnasium': 'mail@gbg-kaarst.de',
    'Grundschule Budica': 'gs-budica@kaarst.de',
    'Katholische Grundschule Kaarst': 'kgs-kaarst@kaarst.de',
    'Matthias-Claudius-Schule': 'matthias-claudius-schule@kaarst.de',
    'Realschule Kaarst': 'rsk@kaarst.de',

    'Adam-Riese-Schule': 'adam-riese-schule@meerbusch.de',
    'Brüder-Grimm-Schule': 'bruedergrimm@meerbusch.de',
    'Eichendorff-Schule': 'eichendorff-schule@meerbusch.de',
    'Maria-Montessori-Gesamtschule': 'maria-montessori-gesamtschule@meerbusch.de',
    'Martinus-Schule': 'martinus-schule@meerbusch.de',
    'Mataré-Gymnasium': 'matare@meerbusch.de',
    'Mauritius-Schule': 'mauritius-schule@meerbusch.de',
    'Meerbusch-Gymnasium': 'smg@meerbusch.de',
    'Nikolaus-Schule': 'nikolaus-schule@meerbusch.de',
    'Pastor-Jacobs-Schule': 'pastor-jacobs-schule@meerbusch.de',
    'Realschule Osterath': 'rso@meerbusch.de',
    'Theodor-Fliedner-Schule': 'theodor-fliedner-schule@meerbusch.de'
  };
  // Veröffentlichte Sekretariatszeiten. Die städtischen Neusser Angaben stammen
  // aus dem Schulverzeichnis 2025/26; fehlende Werte werden nicht geschätzt.
  const schoolHours = {
    'Adolf-Clarenbach-Schule': 'Mo–Do 08:00–12:00 (Angabe 2025/26)',
    'Albert-Schweitzer-Schule': 'Mo, Fr 07:30–13:00 (Angabe 2025/26)',
    'Burgunderschule': 'Mo, Di, Do 07:30–15:00 (Angabe 2025/26)',
    'Dreikönigenschule': 'Mo, Mi, Do 07:15–12:15 (Angabe 2025/26)',
    'Friedrich-von-Bodelschwingh-Schule': 'Mo, Mi, Do 07:30–13:00; Di 07:30–12:30 (Angabe 2025/26)',
    'Gebrüder-Grimm-Schule': 'Mo–Do 08:00–13:00; Fr 08:00–12:00 (Angabe 2025/26)',
    'Geschwister-Scholl-Grundschule': 'Mo, Di 07:00–11:00; Mi, Do 07:00–10:00; Fr 07:00–13:00 (Angabe 2025/26)',
    'Görresschule': 'Mo 11:30–15:00; Di, Do 08:30–15:00 (Angabe 2025/26)',
    'Grundschule Allerheiligen': 'Mo–Fr 07:45–12:00',
    'Gymnasium Norf': 'Mo–Do 07:00–15:00; Fr 07:00–14:30',
    'Gesamtschule Norf': 'Mo, Mi 08:00–11:00; Di, Do 08:00–15:00; Fr 08:00–14:00',
    'Karl-Kreiner-Schule': 'Mo–Fr 07:30–12:15; Di, Mi zusätzlich 12:00–15:00 (Angabe 2025/26)',
    'Kreuzschule': 'Mo–Fr 08:00–14:00 (Angabe 2025/26)',
    'Leoschule': 'Mo, Do 07:45–13:45; Di, Mi 07:45–13:30 (Angabe 2025/26)',
    'Martin-Luther-Schule': 'Mo–Fr 08:00–14:00 (Angabe 2025/26)',
    'Martinus-Schule Holzheim': 'Mo 08:00–10:30; Di, Mi 08:00–15:30; Fr 08:00–12:00 (Angabe 2025/26)',
    'Münsterschule': 'Mo–Do 08:00–13:00; Fr 08:00–11:00 (Angabe 2025/26)',
    'Pestalozzischule': 'Mo–Do 08:00–13:30; Fr 08:00–12:30 (Angabe 2025/26)',
    'Richard-Schirrman-Schule': 'Mo, Do 07:15–13:30; 1. Mi im Monat 07:15–13:30 (Angabe 2025/26)',
    'St.-Andreas-Schule': 'Mo–Do 07:40–13:00',
    'St.-Hubertus-Schule': 'Mo, Do 07:30–13:00',
    'St.-Konrad-Schule': 'Mo–Do 07:30–13:30; Fr 07:30–13:00 (Angabe 2025/26)',
    'St.-Martinus-Schule': 'Mo, Mi, Do 08:00–12:30 (Angabe 2025/26)',
    'St.-Stephanus-Schule': 'Mo, Mi 07:30–13:30 (Angabe 2025/26)'
  };
  schools.forEach(s => {
    s.phone = schoolPhones[s.label] || schoolPhones[s.name] || '';
    s.email = schoolEmails[s.label] || schoolEmails[s.name] || '';
    s.hours = schoolHours[s.label] || schoolHours[s.name] || '';
  });

  const routeKey = 'itk-neuss-route-v2';
  const prefsKey = 'itk-neuss-route-settings-v1';
  const incidentImportKey = 'itk-neuss-last-incidents-v1';
  const state = { route: [], prefs: { start: 'current', custom: '' }, password: '', authed: false, locations: [], pending: null, lastIncidentImport: null };
  const subs = [];
  const emit = () => { subs.forEach(f => { try { f(); } catch (e) { console.error(e); } }); };
  const on = f => { subs.push(f); };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const res = (ok, message, extra) => Object.assign({ ok, message }, extra || {});
  const typeLabel = t => t === 'pickup' ? 'Schule' : t === 'jamf' ? 'Geräte' : 'Lieferung';
  const START_OPTIONS = [['current', 'Aktueller Standort'], ['Hamfelddamm 4, 41469 Neuss', 'ITK Rheinland · Hamfelddamm 4'], ['custom', 'Eigene Adresse …']];

  /* ---------- Speicher ---------- */
  function load() {
    try { const saved = JSON.parse(localStorage.getItem(routeKey) || '[]'); if (Array.isArray(saved)) state.route = saved; } catch {}
    try { state.prefs = Object.assign({}, state.prefs, JSON.parse(localStorage.getItem(prefsKey) || '{}')); } catch {}
    try { localStorage.removeItem(incidentImportKey); } catch {}
  }
  function persist() { try { localStorage.setItem(routeKey, JSON.stringify(state.route)); } catch {} }
  function savePrefs() { try { localStorage.setItem(prefsKey, JSON.stringify(state.prefs)); } catch {} }
  function setStart(start, custom) {
    state.prefs = { start, custom: custom ?? state.prefs.custom };
    savePrefs(); emit();
  }
  function startAddress() {
    const p = state.prefs;
    if (p.start === 'custom') return String(p.custom || '').trim();
    if (p.start !== 'current') return p.start;
    return '';
  }

  /* ---------- Route ---------- */
  function normalize(s) { return String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function findSchools(q) {
    const n = normalize(q).trim();
    return schools.map((s, i) => Object.assign({ index: i }, s))
      .filter(s => !n || normalize(s.label).includes(n) || normalize(s.kommune).includes(n) || normalize(s.address).includes(n) || String(s.itas || '').includes(n));
  }
  function addSchool(index, type) {
    const school = schools[Number(index)];
    if (!school) return res(false, 'Die ausgewählte Schule wurde nicht gefunden.');
    state.route.push({ id: 'school-' + Date.now() + '-' + Math.random().toString(16).slice(2), name: school.label || school.name, address: school.address, itas: school.itas || '', kommune: school.kommune || '', type, done: false });
    persist(); emit();
    return res(true, `${school.label || school.name} zur Route hinzugefügt.`);
  }
  function removeStop(i) { if (!state.route[i]) return; state.route.splice(i, 1); persist(); emit(); }
  function moveStop(i, delta) {
    const j = i + delta;
    if (!state.route[i] || j < 0 || j >= state.route.length) return;
    [state.route[i], state.route[j]] = [state.route[j], state.route[i]];
    persist(); emit();
  }
  function toggleDone(i) { if (!state.route[i]) return; state.route[i].done = !state.route[i].done; persist(); emit(); }
  function setStopNote(i, note) {
    const stop = state.route[i];
    if (!stop) return;
    stop.note = String(note ?? '').slice(0, 400);
    persist();
  }
  function moveToFront(i) {
    const first = state.route.findIndex(s => !s.done);
    if (!state.route[i] || first < 0 || i === first) return;
    const [stop] = state.route.splice(i, 1);
    state.route.splice(first, 0, stop);
    persist(); emit();
  }
  function clearRoute() { state.route = []; persist(); emit(); }
  const zipOf = a => { const m = String(a || '').match(/\b(\d{5})\b/); return m ? Number(m[1]) : null; };
  function sortRoute() {
    const done = state.route.filter(s => s.done), open = state.route.filter(s => !s.done);
    if (open.length < 2) return res(false, 'Zum Sortieren werden mindestens zwei offene Stopps benötigt.');
    const dec = open.map(s => ({ s, zip: zipOf(s.address) }));
    if (dec.every(x => x.zip === null)) return res(false, 'In den Adressen wurden keine Postleitzahlen gefunden.');
    let cursor = (done.length ? zipOf(done[done.length - 1].address) : null) ?? zipOf(startAddress()) ?? dec[0].zip;
    if (cursor === null) cursor = dec.find(x => x.zip !== null).zip;
    const pending = dec.slice(), ordered = [];
    while (pending.length) {
      let best = 0, bestDelta = Infinity;
      for (let i = 0; i < pending.length; i++) {
        const z = pending[i].zip, delta = z === null ? Infinity : Math.abs(z - cursor);
        if (delta < bestDelta) { best = i; bestDelta = delta; }
      }
      const next = pending.splice(best, 1)[0]; ordered.push(next);
      if (next.zip !== null) cursor = next.zip;
    }
    state.route = [...done, ...ordered.map(x => x.s)];
    persist(); emit();
    return res(true, 'Stopps anhand ihrer Postleitzahlen näherungsweise sortiert.');
  }

  /* ---------- Karten ---------- */
  const MAPS_LEG_SIZE = { apple: 15, google: 10 };
  function getCurrentCoordinates() {
    if (!navigator.geolocation) return Promise.reject(new Error('Für die Rückfahrt zum aktuellen Ausgangspunkt ist Standortzugriff erforderlich.'));
    return new Promise((resolve, reject) => navigator.geolocation.getCurrentPosition(
      position => resolve(`${position.coords.latitude},${position.coords.longitude}`),
      () => reject(new Error('Standortzugriff nicht möglich. Erlaube den Standortzugriff oder wähle einen festen Ausgangspunkt.')),
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 }
    ));
  }
  function legUrl(kind, origin, destination, via) {
    if (kind === 'apple') {
      const p = new URLSearchParams();
      if (origin) p.set('source', origin);
      p.set('destination', destination); p.set('mode', 'driving');
      via.forEach(w => p.append('waypoint', w));
      return 'https://maps.apple.com/directions?' + p.toString();
    }
    const p = new URLSearchParams({ api: '1', travelmode: 'driving', destination });
    if (origin) p.set('origin', origin);
    if (via.length) p.set('waypoints', via.join('|'));
    return 'https://www.google.com/maps/dir/?' + p.toString();
  }
  function mapsLegs(kind, opts) {
    const only = opts && opts.onlyOpen;
    const stops = state.route.filter(s => !only || !s.done).map(s => s.address).filter(Boolean);
    if (!state.route.length) throw new Error('Füge zuerst mindestens einen Stopp zur Route hinzu.');
    if (!stops.length) throw new Error(only ? 'Es gibt keine offenen Stopps mehr.' : 'Die Stopps enthalten keine verwendbaren Adressen.');
    const returnTo = String((opts && opts.returnTo) || startAddress()).trim();
    if (!returnTo) throw new Error('Für die Rückfahrt zum aktuellen Ausgangspunkt ist Standortzugriff erforderlich.');
    const routePoints = [...stops, returnTo];
    const size = MAPS_LEG_SIZE[kind], legs = [];
    let origin = (opts && opts.fromCurrent) ? '' : (startAddress() || returnTo);
    for (let i = 0; i < routePoints.length; i += size) {
      const chunk = routePoints.slice(i, i + size), dest = chunk[chunk.length - 1];
      legs.push({ url: legUrl(kind, origin, dest, chunk.slice(0, -1)), from: Math.min(i + 1, stops.length), to: Math.min(i + chunk.length, stops.length), returnsHome: i + chunk.length === routePoints.length });
      origin = dest;
    }
    return legs;
  }
  const singleUrl = (kind, address) => legUrl(kind, '', address, []);
  function mapsUrl(kind, opts) { return mapsLegs(kind, opts)[0].url; }

  /* ---------- Export ---------- */
  function exportPdf() {
    if (!state.route.length) return res(false, 'Es gibt noch keine Stopps zum Exportieren.');
    const w = window.open('', '_blank');
    if (!w) return res(false, 'Der Druckdialog wurde blockiert. Erlaube Pop-ups für die Seite und versuche es erneut.');
    const rows = state.route.map((s, i) => {
      const devices = s.devices || [];
      const incidents = [...new Set(devices.flatMap(d => (d.incidents || []).map(x => x.incidentReference || x.incidentId).filter(Boolean).map(String)))];
      const serials = [...new Set(devices.map(d => d.serialNumber || d.serial_number || d.serial || '').filter(Boolean).map(String))];
      const incidentNumbers = esc(incidents.join(', '));
      const serialNumbers = esc(serials.join(', '));
      return `<tr><td>${i + 1}</td><td>${incidentNumbers}</td><td>${esc(s.name || '')}</td><td>${esc(s.address || '')}</td><td>${serialNumbers}</td><td>${esc(s.note || '')}</td></tr>`;
    }).join('') + `<tr><td>${state.route.length + 1}</td><td></td><td>Ausgangspunkt</td><td>${esc(startAddress() || 'Aktueller Standort')}</td><td></td><td></td></tr>`;
    const date = new Date().toLocaleDateString('de-DE');
    const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Campus Cruiser – Route</title><style>
      @page{size:A4 landscape;margin:10mm}*{box-sizing:border-box}body{margin:0;color:#142332;font:12px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}h1{margin:0 0 4px;font-size:22px}p{margin:0 0 14px;color:#526273}table{width:100%;table-layout:fixed;border-collapse:collapse}col:nth-child(1){width:5%}col:nth-child(2){width:16%}col:nth-child(3){width:19%}col:nth-child(4){width:26%}col:nth-child(5){width:17%}col:nth-child(6){width:17%}th,td{padding:7px;border:1px solid #d5dee8;text-align:left;vertical-align:top;overflow-wrap:anywhere}th{background:#edf2f7;font-size:11px}td:nth-child(1){white-space:nowrap}td:last-child{white-space:pre-wrap}.foot{margin-top:12px;font-size:10px;color:#627181}tr{break-inside:avoid;page-break-inside:avoid}@media screen{body{max-width:1200px;margin:24px auto;padding:20px}}@media print{button{display:none}}
      </style></head><body><button onclick="window.print()">Als PDF sichern / drucken</button><h1>Campus Cruiser – Route</h1><p>${date} · ${state.route.length} ${state.route.length === 1 ? 'Stopp' : 'Stopps'}</p><table><colgroup><col><col><col><col><col><col></colgroup><thead><tr><th>Nr.</th><th>Vorfall-Nr.</th><th>Schule / Standort</th><th>Adresse</th><th>Seriennummer</th><th>Notizen</th></tr></thead><tbody>${rows}</tbody></table><div class="foot">Erstellt mit Campus Cruiser</div><script>window.addEventListener('load',()=>setTimeout(()=>window.print(),300));</script></body></html>`;
    try {
      w.document.open(); w.document.write(html); w.document.close();
      return res(true, 'Druckansicht geöffnet. Wähle dort „Als PDF sichern“ (iPhone) oder „Als PDF speichern“ (Android).');
    } catch (e) { try { w.close(); } catch {} return res(false, 'Die PDF-Druckansicht konnte nicht geöffnet werden: ' + (e.message || e)); }
  }
  async function shareRoute() {
    if (!state.route.length) return res(false, 'Es gibt noch keine Route zum Teilen.');
    const returnTo = startAddress();
    const returnLabel = returnTo || 'aktueller Standort';
    const text = state.route.map((s, i) => `${i + 1}. ${s.type === 'pickup' ? '' : typeLabel(s.type) + ': '}${s.name} — ${s.address}${s.note ? `\n   Notiz: ${s.note}` : ''}`).join('\n') + `\n${state.route.length + 1}. Rückfahrt zum Ausgangspunkt — ${returnLabel}`;
    let url = ''; if (returnTo) { try { url = mapsUrl('apple', { returnTo }); } catch {} }
    try {
      if (navigator.share) { const data = { title: 'Schulroute Neuss', text }; if (url) data.url = url; await navigator.share(data); return res(true, 'Teilen geöffnet.'); }
      if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text + (url ? '\n\nApple Karten: ' + url : '')); return res(true, 'Routenliste wurde in die Zwischenablage kopiert.'); }
      window.prompt('Route kopieren:', text + (url ? '\n\nApple Karten: ' + url : '')); return res(true, '');
    } catch (e) { return e.name === 'AbortError' ? res(true, '') : res(false, 'Teilen nicht möglich: ' + (e.message || 'Safari hat die Aktion verhindert.')); }
  }

  /* ---------- Jamf über den Zwischenserver ---------- */
  function apiUrl(path) {
    const base = String(window.JAMF_API_BASE_URL || '').trim();
    if (!base) throw new Error('Die Backend-Adresse fehlt in config.js.');
    return new URL(path.replace(/^\/+/, ''), base.replace(/\/+$/, '') + '/').href;
  }
  function authHeader() { const bytes = new TextEncoder().encode('planner:' + state.password); let bin = ''; bytes.forEach(b => bin += String.fromCharCode(b)); return 'Basic ' + btoa(bin); }
  async function jamfFetch(path, options = {}) {
    let response;
    try { response = await fetch(apiUrl(path), { method: 'GET', headers: { Authorization: authHeader(), Accept: 'application/json' }, signal: options.signal }); }
    catch (e) { if (e.name === 'AbortError') throw e; throw new Error('Backend nicht erreichbar. Prüfe Internetverbindung, Backend-Adresse und CORS. (' + e.message + ')'); }
    const raw = await response.text(); let data;
    try { data = raw ? JSON.parse(raw) : {}; } catch { throw new Error(`Backend-Antwort ist kein JSON (HTTP ${response.status}).`); }
    if (!response.ok) throw new Error(data.error || `Backend meldet HTTP ${response.status}.`);
    if (!data || typeof data !== 'object') throw new Error('Backend hat eine unerwartete Antwort geliefert.');
    return data;
  }
  const listOf = d => Array.isArray(d) ? d : (Array.isArray(d && d.items) ? d.items : Array.isArray(d && d.data) ? d.data : []);
  function ownerObj(d) { const o = d.owner ?? d.user ?? d.username; return Array.isArray(o) ? (o[0] || {}) : (typeof o === 'object' && o ? o : { username: o || '' }); }
  function ownerName(d) { const o = ownerObj(d); return [o.firstName, o.lastName].filter(Boolean).join(' ') || o.name || o.username || d.username || ''; }
  const addressOf = loc => [loc.street, loc.streetNumber, [loc.postalCode, loc.city].filter(Boolean).join(' '), loc.country || 'Deutschland'].filter(Boolean).join(', ');
  const locationOf = id => state.locations.find(x => String(x.id) === String(id));

  async function login(password) {
    state.password = String(password || '');
    if (!state.password) { state.authed = false; throw new Error('Bitte dein Passwort eingeben.'); }
    document.dispatchEvent(new CustomEvent('cc:loading', { detail: true }));
    try { state.locations = listOf(await jamfFetch('/api/jamf/locations')); state.authed = true; }
    catch (e) { state.password = ''; state.locations = []; state.authed = false; emit(); throw e; }
    finally { document.dispatchEvent(new CustomEvent('cc:loading', { detail: false })); }
    emit();
    return res(true, 'Angemeldet.');
  }
  function logout() { state.password = ''; state.authed = false; state.locations = []; state.pending = null; emit(); }

  async function searchAssets(term, options = {}) {
    const t = String(term || '').trim();
    if (!state.authed) throw new Error('Bitte zuerst anmelden.');
    if (t.length < 2) throw new Error('Bitte mindestens 2 Zeichen eingeben.');
    const data = await jamfFetch('/api/jamf/devices?search=' + encodeURIComponent(t), { signal: options.signal });
    return listOf(data);
  }
  const deviceId = d => String(d.id ?? d.UDID ?? d.udid ?? '');
  function addDevices(devices) {
    if (!devices.length) return res(false, 'Bitte mindestens ein Gerät auswählen.');
    const buckets = new Map(); let unassigned = 0;
    devices.forEach(d => { const id = String(d.locationId ?? (d.location && d.location.id) ?? ''); if (!id) { unassigned++; return; } if (!buckets.has(id)) buckets.set(id, []); buckets.get(id).push(d); });
    let added = 0; const missing = [];
    for (const [id, devs] of buckets) {
      const loc = locationOf(id);
      if (!loc || !loc.city || !loc.postalCode) { missing.push(id); continue; }
      const data = devs.map(d => ({ name: d.name || '', assetTag: d.assetTag ?? d.asset_tag ?? '', serialNumber: d.serialNumber ?? d.serial_number ?? d.serial ?? '', owner: ownerName(d) }));
      const existing = state.route.find(s => String(s.locationId ?? '') === id);
      if (existing) { const have = new Set((existing.devices || []).map(d => String(d.assetTag))); existing.devices = [...(existing.devices || []), ...data.filter(d => !have.has(String(d.assetTag)))]; }
      else state.route.push({ id: 'jamf-location-' + id, locationId: id, name: loc.name || `Standort ${id}`, address: addressOf(loc), latitude: loc.latitude, longitude: loc.longitude, type: 'jamf', done: false, devices: data });
      added++;
    }
    persist(); emit();
    const details = [unassigned ? `${unassigned} Gerät${unassigned === 1 ? '' : 'e'} ohne Location ID` : null, missing.length ? `keine vollständige Adresse für Location ID ${missing.join(', ')}` : null].filter(Boolean).join('; ');
    return res(added > 0, `${added} Standort${added === 1 ? '' : 'e'} zur Route hinzugefügt.${details ? ' ' + details + '.' : ''}`, { added });
  }

  /* ---------- Incidents ---------- */
  async function fetchDevicesByUdid(udids, onProgress) {
    const found = new Map(); let next = 0, done = 0, lastError = '';
    const worker = async () => {
      while (next < udids.length) {
        const udid = udids[next++];
        try { const d = listOf(await jamfFetch('/api/jamf/devices/' + encodeURIComponent(udid)))[0]; if (d) found.set(udid, d); } catch (e) { lastError = e.message; }
        done++; if (onProgress) onProgress(done, udids.length);
      }
    };
    await Promise.all(Array.from({ length: Math.min(5, udids.length) }, worker));
    return { found, lastError };
  }
  async function importIncidents(payload, onProgress) {
    if (!state.authed) throw new Error('Bitte zuerst anmelden.');
    const incidents = Array.isArray(payload) ? payload : payload && payload.data;
    if (!Array.isArray(incidents)) return res(false, 'In den Incident-Daten fehlt eine Liste im Feld „data“.');
    const open = incidents.filter(x => String(x.incidentStatus || '').toLowerCase() === 'open');
    if (!open.length) return res(false, 'Die Incident-Daten enthalten keine offenen Incidents.');
    const udids = [...new Set(open.map(x => String(x.deviceUDID || '')).filter(Boolean))];
    const { found, lastError } = await fetchDevicesByUdid(udids, onProgress);
    if (udids.length && !found.size) return res(false, `Keines der ${udids.length} Incident-Geräte konnte in Jamf abgefragt werden.${lastError ? ' Letzter Fehler: ' + lastError : ''}`);
    const byLocation = new Map(); let unmatched = 0, missingLocation = 0;
    for (const incident of open) {
      const udid = String(incident.deviceUDID || ''), device = found.get(udid);
      if (!device) { unmatched++; continue; }
      const locationId = String(device.locationId ?? (device.location && device.location.id) ?? '');
      if (!locationId) { missingLocation++; continue; }
      const location = locationOf(locationId);
      if (!location || !location.city || !location.postalCode) { missingLocation++; continue; }
      if (!byLocation.has(locationId)) byLocation.set(locationId, { location, devices: new Map() });
      const bucket = byLocation.get(locationId), key = String(device.id ?? udid);
      if (!bucket.devices.has(key)) bucket.devices.set(key, { name: device.name || incident.deviceName || 'Gerät', assetTag: device.assetTag || '', serialNumber: device.serialNumber ?? device.serial_number ?? device.serial ?? '', owner: ownerName(device), incidents: [] });
      const item = bucket.devices.get(key);
      if (!item.incidents.some(x => String(x.incidentId) === String(incident.incidentId))) item.incidents.push({ incidentId: incident.incidentId, incidentReference: incident.incidentReference, typeName: incident.typeName, opened: incident.incidentDateOpened });
    }
    let added = 0;
    for (const [locationId, bucket] of byLocation) {
      const loc = bucket.location, incoming = [...bucket.devices.values()], existing = state.route.find(s => String(s.locationId ?? '') === locationId);
      if (existing) {
        existing.devices = existing.devices || [];
        for (const d of incoming) {
          const cur = existing.devices.find(x => String(x.assetTag || x.name) === String(d.assetTag || d.name));
          if (!cur) { existing.devices.push(d); continue; }
          cur.incidents = [...(cur.incidents || []), ...d.incidents.filter(x => !(cur.incidents || []).some(y => String(y.incidentId) === String(x.incidentId)))];
        }
      } else state.route.push({ id: 'incident-location-' + locationId, locationId, name: loc.name || `Standort ${locationId}`, address: addressOf(loc), latitude: loc.latitude, longitude: loc.longitude, type: 'jamf', done: false, devices: incoming });
      added++;
    }
    if (!added) return res(false, `Keine Standorte zugeordnet: ${unmatched} Gerät(e) nicht in Jamf gefunden, ${missingLocation} ohne vollständige Standortadresse.`);
    persist(); emit();
    if (state.route.filter(s => !s.done).length > 1) sortRoute();
    return res(true, `${open.length} offene Incidents auf ${added} Standort${added === 1 ? '' : 'e'} geladen.`, { added, incidentCount: open.length });
  }
  function setPending(payload) { state.pending = payload; emit(); }
  function pendingCount() { const p = state.pending, a = Array.isArray(p) ? p : p && p.data; return Array.isArray(a) ? a.length : 0; }
  function rememberIncidentImport(payload, message, added) {
    const all = Array.isArray(payload) ? payload : payload && payload.data;
    const open = Array.isArray(all) ? all.filter(x => String(x.incidentStatus || '').toLowerCase() === 'open') : [];
    const compact = { data: open.map(x => ({ incidentId: x.incidentId, incidentReference: x.incidentReference, incidentStatus: 'open', deviceUDID: x.deviceUDID, deviceName: x.deviceName, incidentDateOpened: x.incidentDateOpened, typeName: x.typeName })) };
    state.lastIncidentImport = { payload: compact, message, incidentCount: open.length, locationCount: Number(added) || 0 };
  }
  async function importPending(onProgress) {
    const p = state.pending;
    if (!p) return res(false, 'Es liegen keine übergebenen Incidents vor.');
    const r = await importIncidents(p, onProgress);
    if (r.ok) rememberIncidentImport(p, r.message, r.added);
    state.pending = null; emit();
    return r;
  }
  function lastIncidentPayload() { return state.lastIncidentImport && state.lastIncidentImport.payload; }
  function lastIncidentMessage() {
    const saved = state.lastIncidentImport;
    if (!saved) return '';
    if (Number.isFinite(saved.incidentCount) && Number.isFinite(saved.locationCount)) return `${saved.incidentCount} offene Incidents auf ${saved.locationCount} Standort${saved.locationCount === 1 ? '' : 'e'} geladen.`;
    const match = String(saved.message || '').match(/^(\d+) offene Incidents auf (\d+) Standort/);
    return match ? `${match[1]} offene Incidents auf ${match[2]} Standort${match[2] === '1' ? '' : 'e'} geladen.` : saved.message || '';
  }
  async function reimportIncidents(onProgress) {
    const payload = lastIncidentPayload();
    if (!payload) return res(false, 'Es sind keine gespeicherten Vorfälle zum erneuten Hinzufügen vorhanden.');
    return importIncidents(payload, onProgress);
  }
  function readHandoff() {
    const handoff = new URLSearchParams(location.hash.slice(1)).get('jamfImport');
    if (!handoff) return null;
    history.replaceState(null, '', location.pathname + location.search);
    const [codec, encoded] = handoff.split('.', 2);
    if (!codec || !encoded) throw new Error('Die Incident-Übergabe ist unvollständig.');
    if (codec !== 'j') throw new Error('Unbekanntes Format der Incident-Übergabe.');
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - encoded.length % 4) % 4);
    const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const compact = JSON.parse(new TextDecoder().decode(bytes));
    const payload = Array.isArray(compact.d) ? { data: compact.d.map(([udid, id, reference]) => ({ deviceUDID: udid, incidentId: id, incidentReference: reference, incidentStatus: 'open' })) } : compact;
    if (!Array.isArray(payload.data)) throw new Error('Die übergebenen Incidents enthalten keine Datenliste.');
    return payload;
  }

  load();
  window.CC = {
    state, schools, START_OPTIONS, on, esc, typeLabel, startAddress, setStart,
    findSchools, addSchool, removeStop, moveStop, toggleDone, setStopNote, moveToFront, clearRoute, sortRoute,
    mapsLegs, singleUrl, mapsUrl, getCurrentCoordinates, exportPdf, shareRoute,
    login, logout, isAuthed: () => state.authed, searchAssets, addDevices, deviceId, ownerName, locationOf,
    importIncidents, importPending, reimportIncidents, lastIncidentPayload, lastIncidentMessage, setPending, pendingCount, readHandoff
  };
})();

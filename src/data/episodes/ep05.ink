VAR player_name = "Alex"
VAR understood_halb_sieben = true
VAR bergmann_topic = "muenster"
VAR duzed_hoffmann = false
VAR noted_lamp_defect = true
VAR rel_hoffmann = 50

-> kitchen_start

=== kitchen_start ===
# scene: stusie_kitchen
# lighting: morning_gold
# speaker: narrator
# register: narrator
# phone_ping: mina_ep5_kitchen
# vocab: die_kueche, die_muelltrennung, die_tonne, der_mitbewohner
# english: Day 4, Thursday, 5:55 PM. Golden afternoon light fills the StuSie shared kitchen. Mina and Jonas stand in front of four color-coded trash bins — and a stern yellow note from Herr Hoffmann.
Tag 4, Donnerstag, 17:55 Uhr. Warmes Abendlicht fällt in die Gemeinschaftsküche. Mina und Jonas stehen vor vier bunten Mülltonnen — und einem gelben Zettel von Herr Hoffmann.

# speaker: mina
# mood: amused
# register: du
# xray: v1=ist;v2=liegt
# vocab: mein, dein, die_milchtuete, der_biomuell
# english: Jonas — honestly, is that your empty milk carton in the organic bin?! And whose broken coffee mug is lying right next to my French press?
Jonas — ehrlich, ist das deine leere Milchtüte im Biomüll?! Und wessen kaputter Becher liegt direkt neben meiner Kaffeekanne?

# speaker: jonas
# mood: confused
# register: du
# xray: v2=ist;v2=haben
# vocab: mein, sein, aufraeumen, schnell
# english: Hey, the milk carton is NOT mine — maybe it is his from Room 206! Come on, we only have five minutes — at 6:00 sharp Herr Hoffmann arrives!
Hey, die Milchtüte ist nicht meine — vielleicht ist das seine aus Zimmer 206! Los, wir haben nur fünf Minuten — um Punkt 18 Uhr kommt Herr Hoffmann!

# speaker: thought
# register: thought
Classic German dorm emergency: four different trash bins (brown, yellow, green/blue, black) and a strict Hausmeister arriving in five minutes! Tap every German item name to decode it and sort all five items into the right German bin.

# speaker: narrator
# register: narrator
# prop: stusie_muelltrennung
# vocab: der_restmuell, der_gelbe_sack, das_altpapier, der_biomuell
# english: You team up with Mina and Jonas to sort the kitchen waste properly.
Ihr sortiert zusammen den Müll in der Gemeinschaftsküche.

-> kitchen_tidy_satzbau

=== kitchen_tidy_satzbau ===
# speaker: jonas
# mood: warm
# register: du
# xray: v2=sind;v2=wischen
# vocab: sauber, die_kueche, aufraeumen
# english: Every single bin is spotless! Now let us wipe the table and tidy up our kitchen before he knocks!
Alle vier Tonnen sind perfekt sortiert! Jetzt wischen wir noch den Tisch — was ist unser Plan?

# speaker: narrator
# register: narrator
# satzbau: ep05_separable_aufraeumen
# vocab: aufraeumen, unser, die_kueche
# english: Use the separable verb „aufräumen“ and possessive „unsere“!
Benutze das trennbare Verb „aufräumen“ und „unsere Küche“!

{ duzed_hoffmann:
    # speaker: herr_hoffmann
    # mood: stern
    # register: Sie
    # kultur: +3 :: Mülltrennung rettet Eindruck bei Herr Hoffmann
    # rel: hoffmann +5
    # xray: v2=sind
    # vocab: ordentlich, die_muelltrennung
    # english: Aha! You are the newcomer who used „du“ with me on Day 1… Well: today all four bins are spotless. At least you learn fast! Good evening.
    Aha! Sie sind ja der Neuling vom ersten Tag — „nicht per Du“! Nun gut: Heute sind alle vier Tonnen sauber getrennt. Immerhin! Schönen Abend noch.
}
{ not duzed_hoffmann:
    # speaker: herr_hoffmann
    # mood: warm
    # register: Sie
    # kultur: +6 :: Perfekte Mülltrennung & Ordnung
    # rel: hoffmann +10
    # xray: v2=muss
    # vocab: ordentlich, die_muelltrennung, loben
    # english: Good evening! Look at that — every bin cleanly sorted, your kitchen spotless! I must genuinely praise your floor today. Have a lovely evening!
    Guten Abend! Schauen Sie mal — jede Tonne sauber getrennt, Ihre Küche tadellos! Heute muss ich Ihren Flur wirklich loben. Schönen Abend noch!
}
{ not noted_lamp_defect:
    # speaker: herr_hoffmann
    # mood: neutral
    # register: Sie
    # xray: v2=steht
    # vocab: die_lampe, das_protokoll
    # english: By the way: your desk lamp in Room 204 is not on the handover report — please remember to report defects right away next time!
    Übrigens: Ihre kaputte Lampe in Zimmer 204 steht nicht im Protokoll — melden Sie Mängel beim nächsten Mal bitte sofort!
}

# speaker: thought
# register: thought
WHOA — Herr Hoffmann actually SMILED and praised our floor!! Four days in Germany and I just passed the ultimate German Mülltrennung inspection!

-> sunset_invitation

=== sunset_invitation ===
# speaker: mina
# mood: warm
# register: du
# xray: v2=geht;sep=unter
# vocab: die_sonne, untergehen, halb, die_altstadt
# english: Enough dorm rules for one day — you live in Freiburg and want to experience the city, not only sort trash! The sun sets soon: let us go into the Old Town at „halb sieben“!
Genug Hausordnung für heute — du wohnst in Freiburg und möchtest die Stadt erleben, nicht nur Müll trennen! Die Sonne geht gleich unter: Gehen wir um halb sieben in die Altstadt!

# speaker: thought
# register: thought
YES!! I have been dying to actually wander through Freiburg's historic center at golden hour! Wait — quick German clock-time trap: Mina just said „um halb sieben“. What time is that?!

# speaker: mina
# mood: friendly
# register: du
# xray: v2=ist;v2=treffen
# freeze_hint_1: Classic German clock-time surprise! „halb sieben“ means halfway TO seven — NOT half past seven!
# freeze_hint_2: So „halb sieben“ = 18:30 (6:30 PM), and „halb acht“ = 07:30 (7:30 AM)!
# freeze_hint_3: „Halb sieben — also 18:30 Uhr! Klar, ich komme sehr gern mit!“
# english: It is already 6:05 PM — so we meet downstairs at „halb sieben“, right?
Es ist schon 18:05 Uhr — also treffen wir uns um halb sieben unten vor der Tür, oder?

+ [„Halb sieben — also 18:30 Uhr! Klar, ich komme sehr gern mit!“]
    ~ understood_halb_sieben = true
    -> time_correct
+ [„Moment… heißt ‚halb sieben‘ 18:30 oder 19:30 Uhr?“]
    ~ understood_halb_sieben = true
    -> time_ask
+ [„Super, dann treffen wir uns um 19:30 Uhr!“]
    ~ understood_halb_sieben = false
    -> time_wrong

=== time_correct ===
# speaker: mina
# mood: warm
# register: du
# kultur: +6 :: „halb sieben“ = 18:30 Uhr gemeistert!
# vocab: halb, die_uhr, puenktlich
# english: Boom — you already nailed „halb sieben“! Half the exchange students show up an hour late their first week! Now invite Jonas too!
Stark — du kennst „halb sieben“ schon! Die Hälfte der neuen Studierenden kommt in der ersten Woche eine Stunde zu spät! Frag jetzt noch Jonas!

-> invite_jonas_satzbau

=== time_ask ===
# speaker: mina
# mood: warm
# register: du
# kultur: +5 :: Uhrzeit clever nachgefragt
# vocab: halb, die_stunde, verstehen
# english: Good thing you asked! In German, „halb sieben“ always means halfway TO seven — so 18:30! In twenty-five minutes! Invite Jonas too!
Super — gut gefragt! Auf Deutsch heißt „halb sieben“ immer halb auf dem Weg zur Sieben — also 18:30 Uhr! In fünfundzwanzig Minuten! Frag Jonas auch!

-> invite_jonas_satzbau

=== time_wrong ===
# speaker: mina
# mood: amused
# register: du
# kultur: -4 :: „halb sieben“ = 18:30 (nicht 19:30!)
# upgrade: halb_sieben_time
# vocab: halb, die_stunde, spaet
# english: Haha, stop! By 19:30 the sun is completely gone! In German, „halb sieben“ means 18:30 — halfway TO seven! Luckily I caught you. Now invite Jonas!
Haha, stopp! Um 19:30 Uhr ist die Sonne schon weg! Auf Deutsch heißt „halb sieben“ 18:30 Uhr — halb auf dem Weg zur Sieben! Zum Glück sage ich es jetzt! Frag jetzt noch Jonas!

-> invite_jonas_satzbau

=== invite_jonas_satzbau ===
# speaker: narrator
# register: narrator
# type: ep05_type_time
# vocab: mitkommen, halb
# english: Confirm your 6:30 PM plan yourself by typing a sentence with „halb sieben“ and „mitkommen“!
Schreib selbst auf Deutsch: Du kommst um halb sieben mit!

# speaker: mina
# mood: warm
# register: du
# xray: v1=Kommst;sep=mit
# vocab: mitkommen, halb
# english: Awesome! Now invite Jonas too: „Are you coming along at 6:30?“ — go on!
Super! Und jetzt frag noch Jonas: „Kommst du um halb sieben mit?“ — los!

# speaker: narrator
# register: narrator
# satzbau: ep05_time_mitkommen
# vocab: mitkommen, halb, die_altstadt
# english: Invite Jonas along at 18:30 („halb sieben“) using separable „mitkommen“!
Lade Jonas um halb sieben mit „mitkommen“ in die Altstadt ein!

# speaker: jonas
# mood: warm
# register: du
# xray: v2=komme;sep=mit
# vocab: die_jacke, mitkommen, die_altstadt
# english: Of course I am coming along! Let me grab my jacket quickly — in a moment you see the Freiburger Münster glowing in sunset light!
Klar komme ich mit! Ich hole nur schnell meine Jacke — gleich siehst du das Freiburger Münster im Abendlicht!

-> altstadt_roaming

=== altstadt_roaming ===
# scene: freiburg_altstadt_sunset
# lighting: dusk_warm
# speaker: narrator
# register: narrator
# vocab: das_muenster, der_turm, der_sonnenuntergang, wunderschoen
# english: 6:35 PM. You step out onto the warm cobblestones of Augustinerplatz. Above the gabled roofs, the 700-year-old red-sandstone spire of the Freiburger Münster glows pure gold against the Black Forest hills.
18:35 Uhr. Ihr tretet auf das warme Kopfsteinpflaster am Augustinerplatz. Über den Dächern leuchtet der rote Turm des Freiburger Münsters im goldenen Sonnenuntergang vor dem Schwarzwald.

# speaker: thought
# register: thought
WHOA… stop everything for a second. Look at that sky, that cathedral spire, students laughing on the stone steps, and the Black Forest right behind the roofs. THIS is why I moved to Germany! Let's check that historic brass signpost to see what else is around here.

# speaker: narrator
# register: narrator
# prop: freiburg_altstadt_karte
# vocab: der_schlossberg, der_fluss, der_blick, spazieren
# english: You read the historic Freiburg Altstadt signpost on Augustinerplatz.
Du liest den Wegweiser auf dem Augustinerplatz.

# speaker: herr_bergmann
# mood: warm
# register: Sie
# xray: v2=schauen;v1=Gefällt
# vocab: der_abend, das_muenster, wunderschoen, neu
# english: Good evening! You are looking up at our cathedral with such delight — that makes me very happy! Do you like Freiburg so far?
Guten Abend! Sie schauen so begeistert zu unserem Münster hoch — das freut mich sehr! Gefällt Ihnen Freiburg?

# speaker: thought
# register: thought
Wait — a friendly silver-haired local sitting on the warm stone steps just struck up a genuine conversation! No stress, no form, no queue — just real human warmth in German! How should I chat back?

# speaker: herr_bergmann
# mood: friendly
# register: Sie
# xray: v1=Wohnen;v1=sind
# freeze_hint_1: Warm polite „Sie“ fits perfectly with an older Freiburg local! Ask about the cathedral („Wie alt ist das Münster?“) or the green hills („Wie heißt der Berg dort hinten?“).
# freeze_hint_2: Express genuine wonder: „Freiburg ist wirklich wunderschön!“
# freeze_hint_3: „Guten Abend! Ja, ich wohne erst seit vier Tagen hier — Freiburg ist wirklich wunderschön! Wie alt ist das Münster?“
# english: Are you living newly here in Freiburg, or are you visiting?
Wohnen Sie neu hier in Freiburg, oder sind Sie zu Besuch?

+ [„Guten Abend! Ja, ich wohne erst seit vier Tagen hier — Freiburg ist wunderschön! Wie alt ist das Münster?“]
    ~ bergmann_topic = "muenster"
    -> bergmann_muenster
+ [„Guten Abend! Freiburg ist fantastisch! Wie heißt der grüne Berg dort hinten — kann man dort spazieren gehen?“]
    ~ bergmann_topic = "schlossberg"
    -> bergmann_schlossberg
+ [„Hallo! Dein Freiburg ist echt wunderschön — ich liebe diese Stadt schon!“]
    ~ bergmann_topic = "du_warm"
    -> bergmann_du_warm

=== bergmann_muenster ===
# speaker: herr_bergmann
# mood: warm
# register: Sie
# kultur: +7 :: Herzlicher Smalltalk mit einem Freiburger
# xray: v2=nennt;v2=müssen
# vocab: alt, der_turm, die_geschichte, willkommen
# english: Over seven hundred years old — and people call it the most beautiful tower in Christendom! Welcome to our city, young friend. On Saturday you must visit the Münstermarkt right beneath it!
Über siebenhundert Jahre alt — und man nennt ihn den schönsten Turm der Christenheit! Herzlich willkommen in unserer Stadt. Am Samstag müssen Sie unbedingt den Münstermarkt besuchen!

-> episode_finale

=== bergmann_schlossberg ===
# speaker: herr_bergmann
# mood: warm
# register: Sie
# kultur: +6 :: Neugierig Freiburg erkundet
# xray: v2=ist;v2=sehen
# vocab: der_schlossberg, der_blick, der_sonnenuntergang, spazieren
# english: That is our Schlossberg! A gentle twelve-minute walk uphill, and at sunset you can see all the way across the Rhine plain to France! Welcome to Freiburg!
Das ist unser Schlossberg! Nur zwölf Minuten zu Fuß bergauf — und bei Sonnenuntergang sehen Sie über das ganze Tal bis nach Frankreich! Herzlich willkommen in Freiburg!

-> episode_finale

=== bergmann_du_warm ===
# speaker: herr_bergmann
# mood: amused
# register: Sie
# kultur: -3 :: „du“ bei einem älteren Freiburger
# upgrade: altstadt_sie_elder
# xray: v2=klingt;v2=lieben
# vocab: willkommen, wunderschoen, der_schlossberg
# english: Haha, how heartwarming to hear — even with a cheerful „du“! Wait until you walk up our Schlossberg at sunset — you will fall in love with Freiburg even more. Welcome here!
Haha, wie schön das klingt — sogar mit einem fröhlichen „Du“! Gehen Sie am Wochenende unbedingt auf unseren Schlossberg, dann lieben Sie Freiburg noch mehr. Herzlich willkommen!

-> episode_finale

=== episode_finale ===
# speaker: mina
# mood: warm
# register: du
# phone_ping: jonas_ep5_mensa_teaser
# xray: v2=plauderst;v2=fühlt
# vocab: das_zuhause, wunderschoen, der_abend
# english: Look at you — nervous at Track 3 on Day 1, and tonight you are chatting in the sunset by the Münster with real Freiburg locals. Feels a little like home already, right?
Schau dich an — an Tag eins noch nervös an Gleis 3, und heute plauderst du hier im Abendlicht am Münster mit echten Freiburgern. Fühlt sich schon ein bisschen wie Zuhause an, oder?

# speaker: thought
# register: thought
# episode_complete: true
Red-sandstone spire glowing gold, warm evening breeze, friendly locals smiling back when I speak German, and Jonas already texting about lunch at the Uni-Mensa tomorrow. Chores, bureaucracy, and new words are part of the journey — but nights like THIS are why moving to Germany is pure magic. Episode 5: done!
-> END

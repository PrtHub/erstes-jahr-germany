VAR player_name = "Alex"
VAR spotted_light_defect = true
VAR negotiated_bike_price = true

-> kirchplatz_meeting

=== kirchplatz_meeting ===
# scene: stuehlinger_kirchplatz
# lighting: morning_gold
# speaker: narrator
# register: narrator
# phone_ping: tobi_ep13_here
# vocab: das_fahrrad, dunkelgruen, die_probefahrt, gebraucht
# english: Day 22, Monday, 4:15 PM. Golden afternoon sun lights up the twin sandstone spires of Stühlinger Kirchplatz. Jonas waves next to Tobi and a classic dark-green German city bicycle.
Tag 22, Montag, 16:15 Uhr. Goldene Nachmittagssonne leuchtet auf die Türme am Stühlinger Kirchplatz. Jonas winkt dir neben Tobi und einem klassischen dunkelgrünen Stadtrad zu.

# speaker: tobi
# mood: friendly
# register: du
# xray: v2=bin;v2=verkaufe
# vocab: das_fahrrad, bequem, die_bremse, der_reifen
# english: Hey! I am Tobi — nice to meet you! Next month I am flying to Spain for Erasmus, so I am selling my trusty city bike. It is dark green, comfortable, and super reliable!
Hey! Ich bin Tobi — freut mich! Nächsten Monat fliege ich für Erasmus nach Spanien, und ich verkaufe mein treues Stadtrad. Es ist dunkelgrün, sehr bequem und super zuverlässig!

# speaker: jonas
# mood: amused
# register: du
# xray: v1=prüf;v2=bedeutet
# vocab: die_bremse, der_reifen, die_klingel, das_ruecklicht
# english: Hey, check everything carefully first — brakes, tires, bell, lights, and lock! Remember: on German ads „95 € VB“ means negotiable!
Hey, prüf zuerst alles genau — Bremsen, Reifen, Klingel, Licht und Schloss! Denk daran: Bei deutschen Anzeigen bedeutet „95 Euro VB“ Verhandlungsbasis!

# speaker: narrator
# register: narrator
# prop: kleinanzeigen_fahrrad
# vocab: die_bremse, der_reifen, das_ruecklicht, die_klingel
# english: You inspect Tobi's dark-green bicycle point by point before asking for a test ride.
Du prüfst das dunkelgrüne Fahrrad von Tobi Punkt für Punkt.

{ spotted_light_defect:
    # speaker: jonas
    # mood: friendly
    # register: du
    # xray: v2=leuchtet;v1=Merk
    # vocab: das_ruecklicht, verhandeln
    # english: Psst — good eye, the rear light does not work! Keep that in mind for bargaining in a moment!
    Psst — gut gesehen, das Rücklicht leuchtet nicht! Merk dir das gleich für die Verhandlung!
}
{ not spotted_light_defect:
    # speaker: jonas
    # mood: friendly
    # register: du
    # xray: v1=schau
    # vocab: das_ruecklicht
    # english: Looks good — just take one quick look at the rear light at the end too!
    Sieht gut aus — aber schau gleich am Ende noch einmal kurz auf das Rücklicht!
}

# speaker: tobi
# mood: friendly
# register: du
# xray: v1=Möchtest
# vocab: die_probefahrt, der_sattel, bequem
# english: Everything looks good so far, right? Do you want to ride a quick loop around the square?
Sieht doch gut aus, oder? Möchtest du eine kurze Runde über den Platz drehen?

# speaker: narrator
# register: narrator
# type: ep13_type_probefahrt
# vocab: die_probefahrt, testen, das_fahrrad
# english: Ask Tobi yourself in natural German if you can take a quick test ride!
Frag Tobi selbst auf Deutsch: Kann ich kurz eine Probefahrt machen?

# speaker: tobi
# mood: warm
# register: du
# xray: v1=steig;v2=passt
# vocab: die_probefahrt, der_sattel, die_bremse
# english: Sure, hop on! The saddle height already fits nicely — test the brakes and gears right around the trees!
Klar, steig auf! Der Sattel passt schon super — teste gern die Bremsen und die Gangschaltung einmal um die Bäume!

# speaker: narrator
# register: narrator
# satzbau: ep13_perfekt_gefahren
# vocab: gefahren, die_bremse, funktionieren
# english: You glide smoothly around the sunny plaza! Report back to Tobi in Perfekt with „sein“!
Du drehst eine geschmeidige Runde über den sonnigen Platz! Berichte Tobi im Perfekt mit „sein“!

# speaker: tobi
# mood: friendly
# register: du
# xray: v2=läuft;v2=steht
# vocab: der_preis, verhandeln, das_ruecklicht, einverstanden
# english: Right? It rides really smoothly! In my ad it says ninety-five Euros negotiable — what do you think?
Stimmt, oder? Es läuft wirklich leicht! In meiner Anzeige steht fünfundneunzig Euro Verhandlungsbasis — was meinst du?

# speaker: thought
# register: thought
Time for polite German bargaining! Remember: `VB` (*Verhandlungsbasis*) literally invites a fair counter-offer — and if you noticed the dead rear light (`Rücklicht geht nicht`), you can politely ask for `80 Euro` so the saved `€15` covers a new light!

# speaker: narrator
# register: narrator
# prop: fahrrad_verhandlung
# vocab: verhandeln, guenstiger, einverstanden, der_preis
# english: You negotiate politely with Tobi and settle on the final price for your Freiburg bike.
Du verhandelst höflich mit Tobi und kaufst dein eigenes Freiburger Fahrrad.

{ not negotiated_bike_price:
    # speaker: jonas
    # mood: amused
    # register: du
    # kultur: -3 :: Vollen VB-Preis gezahlt trotz kaputtem Rücklicht
    # flag: bought_bike=true
    # upgrade: always_check_bike_lights
    # xray: v2=geht;v2=rollen
    # vocab: das_ruecklicht, der_preis, verhandeln
    # english: Haha, congrats on your first Freiburg bike! Wait — the rear light does not work at all! Next time always negotiate on „VB“! Let us roll over to the bike shop around the corner!
    Haha, Glückwunsch zum ersten Freiburger Fahrrad! Moment — das Rücklicht geht gar nicht! Nächstes Mal bei „VB“ immer höflich verhandeln! Komm, wir rollen kurz zur Fahrradwerkstatt um die Ecke!
}
{ negotiated_bike_price:
    # speaker: tobi
    # mood: warm
    # register: du
    # kultur: +7 :: Defektes Rücklicht erkannt & fair auf 80 € VB verhandelt!
    # flag: bought_bike=true
    # xray: v2=ist
    # vocab: einverstanden, das_ruecklicht, das_schloss
    # english: Fair point — the rear light really is dead! Deal — eighty Euros including the heavy lock! Have awesome rides around Freiburg!
    Fairer Punkt — das Rücklicht ist wirklich kaputt! Einverstanden — achtzig Euro inklusive schwerem Schloss! Viel Spaß beim Radeln in Freiburg!
}

-> bike_shop_lights

=== bike_shop_lights ===
# scene: fahrrad_laden
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# vocab: die_werkstatt, das_ruecklicht, die_polizei, die_luft
# english: 5:10 PM. Five minutes later you and Jonas stop at the cozy corner Fahrradwerkstatt, pump up both tires for free, and snap on a bright USB rear light for 9.90 Euros.
17:10 Uhr. Fünf Minuten später seid ihr in der gemütlichen Fahrradwerkstatt um die Ecke, pumpt beide Reifen kostenlos auf und klickt ein helles neues Rücklicht an.

# speaker: jonas
# mood: friendly
# register: du
# xray: v2=steht;v2=verteilt
# vocab: die_polizei, das_licht, das_bussgeld, der_radweg
# english: Ten Euros well spent — trust me! In October the Freiburg police stand right along the Dreisam bike path at dusk and hand out twenty-Euro fines for missing bike lights!
Zehn Euro super investiert — glaub mir! Im Oktober steht die Freiburger Polizei abends oft am Dreisam-Radweg und verteilt zwanzig Euro Bußgeld ohne Fahrradlicht!

# speaker: narrator
# register: narrator
# satzbau: ep13_rad_stvzo
# vocab: das_licht, funktionieren, denn, die_polizei
# english: Lock in Germany's bike-light rule using „muss“ + Position-0 „denn“!
Formuliere die deutsche Fahrradlicht-Regel mit „muss“ und „denn“!

# speaker: jonas
# mood: warm
# register: du
# phone_ping: hoffmann_ep13_anmeldung_teaser
# xray: v2=fährst;v2=schreibt
# freeze_hint_1: You officially own a dark-green Freiburg bicycle with working lights and a solid lock! Celebrate with Jonas!
# freeze_hint_2: Answer happily in „du“ about riding back to StuSie along the river („Endlich ein eigenes Fahrrad! Fahren wir über die Dreisam zurück?“).
# freeze_hint_3: „Endlich ein eigenes Fahrrad! Komm, wir fahren zusammen am Dreisam-Ufer zurück zur StuSie!“
# english: Lights on, lock ready, tires pumped — now you ride a bike just like a real Freiburg local! Oh, and Herr Hoffmann just texted you about Thursday — time to grab your Wohnungsgeberbestätigung for Monday's Anmeldung!
Licht an, Schloss dabei, Reifen voll — jetzt fährst du offiziell wie echte Freiburger Rad! Oh, und Herr Hoffmann schreibt dir gerade wegen Donnerstag — Zeit für deine Wohnungsgeberbestätigung!

+ [„Endlich ein eigenes Fahrrad! Komm, wir fahren zusammen am Dreisam-Ufer zurück zur StuSie!“]
    -> bike_sunset_ride
+ [„Super — mit dem Fahrrad bin ich am Donnerstag in fünf Minuten bei Herr Hoffmann!“]
    -> bike_practical_ride

=== bike_sunset_ride ===
# speaker: jonas
# mood: warm
# register: du
# kultur: +5 :: Pure Freiburger Fahrrad-Freiheit!
# xray: v2=geht
# vocab: der_radweg, die_dreisam, zusammen
# english: Best idea! Let us roll — autumn breeze along the Dreisam on your brand-new used bike!
Beste Idee! Los geht es — Herbstwind an der Dreisam auf deinem neuen alten Fahrrad!

-> ep13_end

=== bike_practical_ride ===
# speaker: jonas
# mood: amused
# register: du
# kultur: +5 :: Praktisch & organisiert vor der Anmeldung!
# xray: v2=spart;v2=geht
# vocab: sparen, der_donnerstag, schnell
# english: Haha, saves so much time — and on Thursday we will also cook a big dorm dinner before your Bürgeramt boss fight! Let us ride!
Haha, das spart so viel Zeit — und am Donnerstag kochen wir noch ein großes WG-Essen vor deinem Termin im Bürgeramt! Los geht es!

-> ep13_end

=== ep13_end ===
# speaker: thought
# register: thought
# episode_complete: true
Inspected brakes, tires, bell & rear light, asked for a Probefahrt, negotiated politely on 95 € VB, and rolled out onto Freiburg's autumn bike paths 100% StVZO-legal! Next up: Episode 14 — dorm dinner, Herr Hoffmann's Wohnungsgeberbestätigung, and filling the real Anmeldeformular! Episode 13: done!
-> END

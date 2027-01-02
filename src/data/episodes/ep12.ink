VAR player_name = "Alex"
VAR cafe_order = "kirschtorte"
VAR bill_choice = "getrennt_tip"

-> cafe_arrival

=== cafe_arrival ===
# scene: cafe_dreisam
# lighting: morning_gold
# speaker: narrator
# register: narrator
# phone_ping: lukas_ep12_table
# vocab: das_cafe, der_kuchen, die_kirschtorte, die_dreisam
# english: Day 20, Saturday, 2:30 PM. Warm afternoon sun glints off the Dreisam river right outside the tall windows of Café Dreisamblick. Mina, Jonas, and Lukas wave from a marble table by the glass.
Tag 20, Samstag, 14:30 Uhr. Warme Nachmittagssonne glitzert auf der Dreisam direkt vor den Fenstern vom Café Dreisamblick. Mina, Jonas und Lukas winken dir von einem Tisch am Fenster zu.

# speaker: mina
# mood: warm
# register: du
# xray: v1=Schau;v2=musst;end=probieren
# vocab: der_kuchen, die_kirschtorte, der_apfelstrudel, die_apfelschorle
# english: Hey — right on time for classic German Kaffee und Kuchen! Look at the cake menu first: you HAVE to try Schwarzwälder Kirschtorte or warm Apfelstrudel!
Hey — genau pünktlich zu echtem deutschen Kaffee und Kuchen! Schau zuerst auf die Karte: Du musst unbedingt Schwarzwälder Kirschtorte oder warmen Apfelstrudel probieren!

# speaker: narrator
# register: narrator
# prop: cafe_kuchen_karte
# vocab: die_kirschtorte, der_apfelstrudel, der_cappuccino, die_apfelschorle
# english: You read the pure-German Café Dreisamblick chalkboard menu and pick your afternoon treat.
Du liest die Tafelkarte im Café Dreisamblick und wählst deinen Kaffee und Kuchen.

# speaker: kellnerin_lena
# mood: friendly
# register: Sie
# xray: v2=darf
# vocab: bestellen, der_kuchen, das_stueck
# english: Good afternoon! Have you already chosen something from our cake counter? What may I bring you?
Guten Tag! Haben Sie schon etwas an unserer Kuchentheke ausgesucht? Was darf ich Ihnen bringen?

# speaker: narrator
# register: narrator
# type: ep12_type_cafe_order
# vocab: das_stueck, die_kirschtorte, der_cappuccino
# english: Order your cake and drink yourself politely in German!
Bestell deinen Kuchen und dein Getränk selbst höflich auf Deutsch!

{ cafe_order == "kirschtorte":
    # speaker: kellnerin_lena
    # mood: warm
    # register: Sie
    # xray: v1=Kommt
    # vocab: die_kirschtorte, sofort, der_appetit, lecker
    # english: Our Schwarzwälder Kirschtorte — fresh from the kitchen this morning! Coming right up, enjoy!
    Unsere Schwarzwälder Kirschtorte — heute Morgen ganz frisch aus der Backstube! Kommt sofort, guten Appetit!
}
{ cafe_order != "kirschtorte":
    # speaker: kellnerin_lena
    # mood: warm
    # register: Sie
    # xray: v1=Kommt
    # vocab: der_apfelstrudel, sofort, der_appetit, lecker
    # english: Our warm apple strudel — fresh from the kitchen this morning! Coming right up, enjoy!
    Unser warmer Apfelstrudel — heute Morgen ganz frisch aus der Backstube! Kommt sofort, guten Appetit!
}

# speaker: jonas
# mood: friendly
# register: du
# xray: v2=ist;v1=hast;end=telefoniert
# vocab: schmecken, die_familie, die_eltern, telefonieren
# english: Mmm, this cake is heaven! Hey, three weeks in Freiburg already — have you called your family at home recently? What did you tell them about Germany?
Mmm, dieser Kuchen ist himmlisch! Hey, schon drei Wochen in Freiburg — hast du schon mit deiner Familie zu Hause telefoniert? Was hast du über Deutschland erzählt?

# speaker: thought
# register: thought
Notice those two special Goethe A1 Perfekt forms: `telefoniert` (verbs ending in `-ieren` skip `ge-`) and `erzählt` (verbs starting with `er-` skip `ge-` too)! Let's answer Jonas & Mina cleanly!

# speaker: narrator
# register: narrator
# satzbau: ep12_perfekt_familie
# vocab: die_familie, telefonieren, erzaehlen
# english: Tell your friends in Perfekt about calling your family!
Erzähl deinen Freunden im Perfekt von deinem Telefonat mit deiner Familie!

# speaker: mina
# mood: warm
# register: du
# xray: v2=hat;end=besucht;v2=vermisst
# vocab: die_eltern, die_schwester, der_bruder, vermissen
# english: Aw, your parents must be so proud! My sister visited me last winter and loved Freiburg right away — sometimes you still miss home a little, and at the same time Freiburg feels more like home every week!
Ach, deine Eltern sind bestimmt super stolz! Meine Schwester hat mich im Winter besucht und Freiburg sofort geliebt — manchmal vermisst man die Heimat noch ein bisschen, und gleichzeitig fühlt sich Freiburg jede Woche mehr nach Zuhause an!

# speaker: kellnerin_lena
# mood: friendly
# register: Sie
# xray: v1=Hat;v1=Möchten
# vocab: die_rechnung, zahlen, zusammen, getrennt
# english: Did everything taste good? Would you like to pay together or separately?
Hat es Ihnen geschmeckt? Möchten Sie zusammen oder getrennt zahlen?

# speaker: thought
# register: thought
THE iconic German café moment: **`Zusammen oder getrennt?`** — AND remember German tipping: you round up cleanly (`~5–10%`) and say the total right as you pay (`Machen Sie neun Euro — stimmt so!`)!

# speaker: narrator
# register: narrator
# prop: cafe_rechnung_split
# vocab: getrennt, zusammen, das_trinkgeld, stimmt_so
# english: You handle „Zusammen oder getrennt?“ and German café tipping at the table.
Du klärst „Zusammen oder getrennt?“ und das Trinkgeld am Tisch.

{ bill_choice == "getrennt_tip":
    # speaker: kellnerin_lena
    # mood: warm
    # register: Sie
    # kultur: +7 :: „Getrennt, bitte!“ & deutsches Trinkgeld („Stimmt so!“) gemeistert!
    # xray: v2=ist;v2=wünsche
    # vocab: stimmt_so, das_trinkgeld, das_wochenende
    # english: Thank you so much — that is very kind! I wish you all a sunny afternoon by the Dreisam!
    Vielen lieben Dank — das ist sehr nett! Ich wünsche Ihnen allen einen sonnigen Nachmittag an der Dreisam!
}
{ bill_choice == "getrennt_exact":
    # speaker: kellnerin_lena
    # mood: friendly
    # register: Sie
    # kultur: -2 :: Kein Trinkgeld bei gutem Tischservice aufgerundet
    # upgrade: german_tip_round_up
    # xray: v2=passt
    # vocab: genau, das_trinkgeld, zahlen
    # english: Exactly eight Euros forty — fits to the cent! Have a nice afternoon!
    Genau acht Euro vierzig — passt auf den Cent! Einen schönen Nachmittag noch!
}
{ bill_choice == "zusammen_all":
    # speaker: jonas
    # mood: amused
    # register: du
    # kultur: -3 :: Aus Versehen „Zusammen!“ für den ganzen Tisch bezahlt
    # upgrade: split_bill_getrennt
    # xray: v2=hast;end=bezahlt;v2=laden
    # vocab: zusammen, getrennt, einladen
    # english: Whoa — you paid for ALL four of us?! Haha, next time just say „Getrennt, bitte!“ — we owe you dinner next week!
    Oha — du hast für uns ALLE vier bezahlt?! Haha, nächstes Mal einfach „Getrennt, bitte!“ sagen — nächste Woche laden wir dich zum Essen ein!
}

-> dreisam_stroll

=== dreisam_stroll ===
# scene: dreisam_ufer
# lighting: dusk_warm
# speaker: narrator
# register: narrator
# vocab: die_dreisam, das_ufer, der_spaziergang, die_bruecke
# english: 4:00 PM. Golden late-afternoon light washes over the Dreisam riverbanks. Cyclists glide past along the waterfront path beneath golden willows while the Black Forest hills glow in warm amber.
16:00 Uhr. Goldenes Nachmittagslicht liegt über dem Dreisam-Ufer. Fahrräder rollen am Fluss entlang unter goldenen Weiden, und im Hintergrund leuchten die Berge vom Schwarzwald.

# speaker: lukas
# mood: warm
# register: du
# xray: v2=liebe;v2=fahren
# vocab: das_ufer, das_fahrrad, der_radweg, der_schwarzwald
# freeze_hint_1: Pure Saturday wonder in Freiburg! Respond warmly to Lukas about the river, the Black Forest view, and how bikes are everywhere in Freiburg!
# freeze_hint_2: Say how beautiful the river is and ask if you should get a bicycle too („Das Ufer ist wunderschön! Brauche ich in Freiburg auch ein Fahrrad?“).
# freeze_hint_3: „Das Dreisam-Ufer ist wirklich wunderschön! Hier fahren ja alle Fahrrad — brauche ich auch bald eins?“
# english: I love this spot by the river — look: so many people ride bikes along the Dreisam here! How did you like your Saturday afternoon?
Ich liebe diesen Platz am Fluss — schau mal: So viele Menschen fahren hier an der Dreisam Fahrrad! Wie hat dir der Samstag gefallen?

+ [„Das Dreisam-Ufer ist wirklich wunderschön! Hier fahren ja alle Fahrrad — brauche ich auch bald eins?“]
    -> dreisam_bike_spark
+ [„Wunderschön hier — das war bisher mein schönster Nachmittag in Freiburg!“]
    -> dreisam_wonder_glow

=== dreisam_bike_spark ===
# speaker: jonas
# mood: friendly
# register: du
# kultur: +5 :: Neugierig auf Freiburgs Fahrradkultur!
# rel: jonas +6
# xray: v2=bist;v2=verkauft
# vocab: das_fahrrad, gebraucht, der_radweg
# english: One hundred percent! With a bike you get from StuSie to campus in ten minutes flat — and my friend Tobi is selling a great used city bike on Monday!
Hundert Prozent! Mit dem Fahrrad bist du von der StuSie in zehn Minuten an der Uni — und mein Kumpel Tobi verkauft am Montag ein super gebrauchtes Stadtrad!

-> dreisam_wrapup

=== dreisam_wonder_glow ===
# speaker: mina
# mood: warm
# register: du
# kultur: +5 :: Echter Freiburg-Moment mit Freunden!
# rel: mina +6
# xray: v2=freut;v2=machen
# vocab: der_nachmittag, zusammen, das_fahrrad
# english: That makes us so happy! And once you have a bicycle next week, we will ride all the way out into the Black Forest valley together!
Das freut uns riesig! Und mit einem eigenen Fahrrad machen wir nächste Woche zusammen eine Tour bis ins Dreisamtal!

-> dreisam_wrapup

=== dreisam_wrapup ===
# speaker: narrator
# register: narrator
# satzbau: ep12_dreisam_perfekt
# vocab: schmecken, spazieren, gegangen, die_dreisam
# english: Sum up this golden Saturday afternoon in Perfekt!
Fass diesen goldenen Samstagnachmittag im Perfekt zusammen!

# speaker: jonas
# mood: friendly
# register: du
# phone_ping: jonas_ep12_bike_teaser
# xray: v2=habe;end=geschickt;v2=testen
# vocab: das_fahrrad, gebraucht, das_schloss, das_licht
# english: I just texted you Tobi's bike ad — ninety-five Euros negotiable, with lights and a lock! On Monday we will test-ride it together at Stühlinger Kirchplatz!
Ich habe dir gerade die Anzeige von Tobi geschickt — fünfundneunzig Euro Verhandlungsbasis, mit Licht und Schloss! Am Montag testen wir es zusammen am Stühlinger Kirchplatz!

# speaker: thought
# register: thought
# episode_complete: true
Schwarzwälder Kirschtorte ordered in German, family stories shared in Perfekt, „Zusammen oder getrennt?“ & „Stimmt so!“ mastered, and golden hour by the Dreisam river with real friends. Freiburg really feels like home now — and on Monday I'm getting my own bike! Episode 12: done!
-> END

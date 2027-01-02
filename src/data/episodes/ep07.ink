VAR player_name = "Alex"
VAR bought_sausage = false
VAR market_extra_ok = true

-> market_arrival

=== market_arrival ===
# scene: muenstermarkt
# lighting: morning_gold
# speaker: narrator
# register: narrator
# phone_ping: lukas_ep7_market_here
# vocab: der_muenstermarkt, der_marktstand, das_obst, der_bergkaese
# english: Day 6, Saturday, 10:15 AM. Striped red-and-white market umbrellas bloom across the cobblestone square right beneath the towering Freiburger Münster.
Tag 6, Samstag, 10:15 Uhr. Rot-weiße Marktschirme leuchten auf dem Platz direkt am Freiburger Münster. Der Duft von frischem Bergkäse, Obst und gegrillten Würstchen liegt über dem Markt.

# speaker: frau_bauer
# mood: warm
# register: Sie
# xray: v1=Probieren;v2=kommt
# vocab: probieren, der_bergkaese, der_schwarzwald, frisch
# english: Good morning! Try a piece! This mountain cheese comes fresh from the Black Forest — super aromatic!
Guten Morgen! Probieren Sie mal! Dieser Bergkäse kommt ganz frisch aus dem Schwarzwald — wunderbar würzig!

# speaker: thought
# register: thought
Notice that polite Sie-Imperative: „Probieren Sie mal!“ (Try some!). And that slice of Black Forest mountain cheese is INCREDIBLE! Let's order cheese and grapes by weight cleanly in German!

# speaker: narrator
# register: narrator
# satzbau: ep07_market_weight
# vocab: das_gramm, das_kilo, die_traube, der_bergkaese
# english: Order 200 grams of mountain cheese and half a kilo of grapes politely!
Bestell zweihundert Gramm Bergkäse und ein halbes Kilo Trauben!

# speaker: frau_bauer
# mood: friendly
# register: Sie
# xray: v2=sind;v1=darf's
# vocab: das_gramm, mehr, bisschen, genau
# freeze_hint_1: Famous German market phrase! „Darf’s ein bisschen mehr sein?“ = „Is a little bit more okay?“ (230 g instead of 200 g).
# freeze_hint_2: Say „Ja, kein Problem — das passt!“ OR politely ask for exact weight („Lieber genau 200 Gramm, bitte!“).
# freeze_hint_3: „Ja, kein Problem — das passt perfekt!“
# english: Oops, my knife cut 230 grams — may it be a little bit more?
Hoppla, das sind genau zweihundertdreißig Gramm — darf's ein bisschen mehr sein?

+ [„Ja, kein Problem — das passt perfekt!“]
    ~ market_extra_ok = true
    -> market_more_yes
+ [„Lieber genau zweihundert Gramm, bitte — mein Studentenbudget!“]
    ~ market_extra_ok = false
    -> market_more_exact
+ [„Äh… wie bitte? Was heißt ‚ein bisschen mehr‘?“]
    ~ market_extra_ok = true
    -> market_more_ask

=== market_more_yes ===
# speaker: frau_bauer
# mood: warm
# register: Sie
# kultur: +6 :: Markt-Klassiker „Darf's ein bisschen mehr sein?“ gemeistert
# xray: v2=schmeckt
# vocab: der_bergkaese, das_picknick, wunderbar
# english: Wonderful — up on the Schlossberg it tastes twice as good! Look at our prices and pick your picnic bag!
Wunderbar — oben auf dem Schlossberg schmeckt er doppelt so gut! Schauen Sie noch auf die Tafel für Ihr Picknick!

-> market_stand_prop

=== market_more_exact ===
# speaker: frau_bauer
# mood: warm
# register: Sie
# kultur: +5 :: Höflich & klar am Marktstand
# xray: v2=schneide;sep=ab
# vocab: genau, das_gramm, sparen
# english: Of course, I respect a student budget! I will trim it neatly to two hundred grams — take a look at the stand prices too!
Aber gern, ich kenne das Studentenbudget! Ich schneide es genau auf zweihundert Gramm — schauen Sie noch auf die Preise!

-> market_stand_prop

=== market_more_ask ===
# speaker: frau_bauer
# mood: amused
# register: Sie
# kultur: +4 :: Nachgefragt & Marktdeutsch gelernt
# upgrade: market_more_okay
# xray: v2=heißt;v1=sind
# vocab: mehr, bisschen, in_ordnung
# english: Haha, that just means: I cut 30 grams extra — is 230 grams okay? Here is our stand board for the rest of your picnic!
Haha, das heißt einfach: Es sind dreißig Gramm mehr — sind zweihundertdreißig Gramm in Ordnung? Schauen Sie noch auf die Tafel für Ihr Picknick!

-> market_stand_prop

=== market_stand_prop ===
# speaker: frau_bauer
# mood: friendly
# register: Sie
# xray: v2=läutet;v1=bestellen
# vocab: die_glocke, laeuten, laut, deutlich
# english: Excuse me, the big cathedral bell is ringing so loudly right now — please say your mountain cheese order clearly once more!
Entschuldigung, die große Glocke vom Münster läutet gerade so laut — bestellen Sie Ihren Bergkäse bitte noch einmal deutlich!

# speaker: narrator
# register: narrator
# type: ep07_type_cheese
# vocab: das_gramm, der_bergkaese
# english: Type your own cheese weight order at Frau Bauer's stand!
Bestell deinen Bergkäse selbst am Stand auf Deutsch!

# speaker: frau_bauer
# mood: warm
# register: Sie
# xray: v2=packe;sep=ein
# vocab: der_bergkaese, frisch, die_lange_rote
# english: Wonderful, I will wrap the fresh mountain cheese for you! Check our price board too — maybe also a famous Freiburg Lange Rote sausage from the grill?
Wunderbar, ich packe den Bergkäse frisch für Sie ein! Schauen Sie noch auf unsere Preistafel — vielleicht auch eine Freiburger Lange Rote vom Grill?

# speaker: narrator
# register: narrator
# prop: muenstermarkt_stand
# vocab: die_lange_rote, die_zwiebel, der_apfelmost, das_kilo
# english: You check Frau Bauer's Black Forest market stand and pay for your Saturday picnic!
Du wählst dein Picknick am Stand auf dem Münstermarkt.

{ bought_sausage:
    # speaker: jonas
    # mood: warm
    # register: du
    # xray: v2=ist
    # vocab: die_lange_rote, die_zwiebel, der_klassiker
    # english: Whoa — a real Freiburg Lange Rote right off the grill! With onions that is the absolute classic on Münstermarkt!
    Oha — eine echte Freiburger Lange Rote vom Grill! Mit Zwiebeln ist das der absolute Klassiker auf dem Münstermarkt!
}
{ not bought_sausage:
    # speaker: jonas
    # mood: warm
    # register: du
    # xray: v2=schmecken
    # vocab: der_bergkaese, die_traube, der_schlossberg
    # english: Fresh mountain cheese and sweet grapes — up on the Schlossberg they taste twice as good!
    Frischer Bergkäse und süße Trauben — oben auf dem Schlossberg schmecken sie doppelt so gut!
}

# speaker: lukas
# mood: friendly
# register: du
# xray: v1=Trinken;v1=packen
# vocab: der_apfelmost, das_picknick, der_blick
# freeze_hint_1: Casual Saturday chat with Lukas! Decide whether to try a quick glass of local „Apfelmost“ at the market or pack everything straight up to the Schlossberg.
# freeze_hint_2: Both answers are natural German — pick what sounds best to you!
# freeze_hint_3: „Lass uns alles einpacken und oben mit Blick über Freiburg picknicken!“
# english: One quick question here at the stand: should we drink a fresh apple cider first, or pack everything up and picnic up on the Schlossberg?
Noch eine schnelle Frage hier am Stand: Trinken wir erst einen frischen Apfelmost, oder packen wir alles ein und essen oben auf dem Schlossberg?

+ [„Lass uns alles einpacken und oben mit Blick über Freiburg picknicken!“]
    # speaker: lukas
    # mood: warm
    # register: du
    # kultur: +4 :: Spontanes Gespräch am Marktstand
    # rel: lukas +8
    # xray: v2=schmeckt
    # vocab: das_picknick, der_blick, das_muenster
    # english: Super idea! Up on the wooden terrace the cheese tastes even better with the view of the cathedral!
    Super Idee! Oben auf der Holzterrasse schmeckt der Käse mit Blick auf das Münster noch besser!
    -> sonntagsruhe_check
+ [„Gern erst einen frischen Apfelmost hier am Markt — und dann hoch!“]
    # speaker: lukas
    # mood: warm
    # register: du
    # kultur: +4 :: Freiburger Markt-Tradition probiert
    # rel: lukas +6
    # xray: v2=ist
    # vocab: der_apfelmost, der_samstag, die_sonne
    # english: That is a real Freiburg Saturday! One quick sip of Apfelmost, and then up into the sun on the hill!
    Das ist ein echter Freiburger Samstag! Ein kleiner Schluck Apfelmost, und dann ab in die Sonne auf den Berg!
    -> sonntagsruhe_check

=== sonntagsruhe_check ===
# speaker: mina
# mood: friendly
# register: du
# xray: v1=hast
# vocab: der_sonntag, die_sonntagsruhe, geschlossen, einkaufen
# freeze_hint_1: Big Germany culture rule! Tomorrow is Sunday („Sonntag“) — are German supermarkets like REWE open?
# freeze_hint_2: NO! Strict „Sonntagsruhe“ means almost EVERY supermarket & shop is 100% CLOSED on Sunday!
# freeze_hint_3: „Stimmt — morgen ist Sonntagsruhe! Alle Supermärkte sind zu, also kaufe ich heute genug ein.“
# english: Hey, quick check before the Schlossberg — do you have enough food for tomorrow, Sunday?
Hey, kurzer Check vor dem Schlossberg — hast du genug Essen für morgen, Sonntag?

+ [„Stimmt — morgen ist Sonntagsruhe! Alle Supermärkte sind zu, also kaufe ich heute genug ein.“]
    -> sunday_prepared
+ [„Kein Stress, ich gehe morgen einfach kurz zu REWE!“]
    -> sunday_oops

=== sunday_prepared ===
# speaker: mina
# mood: warm
# register: du
# kultur: +6 :: Deutsche Sonntagsruhe gemeistert!
# xray: v1=Gehen;v2=kommen
# vocab: die_sonntagsruhe, der_profi, der_schlossberg, die_wolke
# english: Look at you — already a true Germany pro! Come on: let us head up the Schlossberg, clouds are surely coming in the afternoon!
Schau dich an — schon ein echter Deutschland-Profi! Komm mit: Gehen wir hoch auf den Schlossberg, gleich am Nachmittag kommen sicher Wolken!

-> schlossberg_panorama

=== sunday_oops ===
# speaker: jonas
# mood: amused
# register: du
# kultur: -4 :: Sonntagsruhe vergessen (Supermärkte sind zu!)
# upgrade: sunday_closed_surprise
# xray: v2=sind;v2=kaufen
# vocab: die_sonntagsruhe, geschlossen, der_sonntag
# english: Haha, STOP! Welcome to German Sonntagsruhe: tomorrow REWE, Aldi, and Lidl are all locked shut! Good thing we buy cheese and grapes here today!
Haha, stopp! Willkommen bei der deutschen Sonntagsruhe: Morgen sind REWE, Aldi und Lidl komplett geschlossen! Zum Glück kaufen wir heute hier Bergkäse und Trauben!

-> schlossberg_panorama

=== schlossberg_panorama ===
# scene: schlossberg_view
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# vocab: der_schlossberg, der_blick, die_stadt, das_wetter
# english: 12:10 PM. After a twelve-minute walk uphill through golden trees, you stand on the wooden terrace of the Schlossberg. Below you, Freiburg's terracotta roofs and the soaring red Münster spire gleam in the autumn sun.
12:10 Uhr. Nach zwölf Minuten bergauf durch goldene Bäume steht ihr auf der Holzterrasse am Schlossberg. Unter euch glänzen die roten Dächer der Altstadt und der hohe Turm des Münsters im Sonnenlicht.

# speaker: thought
# register: thought
WHOA… standing up here looking down over the entire city, the cathedral spire, and the Rhine valley stretching all the way to France — this view takes my breath away! Let's call Lukas, Mina, and Jonas over to the railing with a plural „ihr“ Imperative!

# speaker: narrator
# register: narrator
# satzbau: ep07_imperativ_ihr
# vocab: kommen, schauen, das_muenster
# english: Call your three friends over using plural „ihr“ Imperatives („Kommt… und schaut…“)!
Rufe deine drei Freunde im Plural-Imperativ („Kommt … schaut“) ans Geländer!

# speaker: lukas
# mood: warm
# register: du
# xray: v2=wird;v2=schaue
# vocab: die_aussicht, der_wind, kuehl, das_wetter
# english: Unbelievable view, right?! Brrr — it is suddenly getting quite chilly and windy up here! Let me check the Freiburg weather forecast quickly!
Unglaubliche Aussicht, oder?! Brrr — es wird hier oben plötzlich ganz kühl und windig! Ich schaue kurz auf den Wetterbericht!

# speaker: narrator
# register: narrator
# prop: freiburg_wetter_app
# vocab: sonnig, windig, bewoelkt, regnerisch, der_grad
# english: You check the pure-German Freiburg weekend weather forecast with Lukas.
Du liest mit Lukas den Wetterbericht für Freiburg.

# speaker: jonas
# mood: friendly
# register: du
# phone_ping: mina_ep7_cold_teaser
# xray: v1=Pass;sep=auf;v2=hast
# vocab: der_schal, windig, die_gesundheit, heiss, der_tee
# english: Hatschi?! Bless you! Watch out — you have no scarf with you, and the chilly autumn wind today and eleven degrees tomorrow are no joke! Come on, let us walk down and drink hot tea!
Hatschi?! Gesundheit! Pass auf — du hast keinen Schal dabei, und der kühle Herbstwind heute und elf Grad morgen sind kein Spaß! Komm, wir gehen runter und trinken heißen Tee!

# speaker: thought
# register: thought
# episode_complete: true
Mountain cheese and sweet grapes on the Schlossberg overlooking all of Freiburg and France — pure Saturday magic! Although… my throat DOES feel a tiny bit scratchy from that icy Black Forest breeze. Uh-oh — looks like Episode 8 might be a trip to the German Hausarzt & Apotheke! Episode 7: done!
-> END

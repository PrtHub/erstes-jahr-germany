VAR player_name = "Alex"
VAR mensa_meal = "spaetzle"
VAR used_unicard = true
VAR hobby_choice = "wandern"

-> mensa_arrival

=== mensa_arrival ===
# scene: mensa_hall
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# phone_ping: jonas_ep6_mensa_table
# vocab: die_mensa, das_mittagessen, der_speiseplan, das_tagesgericht
# english: Day 5, Friday, 12:30 PM. Sunlight pours through the tall windows of Uni-Mensa Rempartstraße. Students chat over clattering trays as the savory aroma of warm lunch drifts across the hall.
Tag 5, Freitag, 12:30 Uhr. Sonnenlicht fällt durch die hohen Fenster der Uni-Mensa Rempartstraße. Studierende plaudern an langen Holztischen, und der Duft von warmem Mittagessen liegt in der Luft.

# speaker: jonas
# mood: friendly
# register: du
# xray: v2=gibt;v2=nimmt
# vocab: der_bock, die_kaesespaetzle, vegetarisch, nehmen
# english: Hey! Up for real Baden student food? Today they have Käsespätzle! Mina always takes the vegan lentil curry — and I eat way too many fries. Look at the menu board first!
Hey! Bock auf echtes badisches Essen? Heute gibt es Käsespätzle! Mina nimmt immer das vegane Linsencurry — und ich esse viel zu viele Pommes. Schau zuerst auf den Speiseplan!

# speaker: thought
# register: thought
Notice how Jonas casually dropped „Bock auf…?“ (real German student slang for "up for…?") AND stem-changing „Mina nimmt“! Let's read the pure-German Mensa Speiseplan, make sure we use our UniCard for the student price, and pick our lunch!

# speaker: narrator
# register: narrator
# prop: mensa_speiseplan
# vocab: der_studierendenpreis, die_unicard, die_beilage, vegan
# english: You read the Uni-Mensa Rempartstraße daily menu and choose your lunch.
Du liest den Speiseplan der Uni-Mensa Rempartstraße und wählst dein Mittagessen.

-> after_mensa_choice

=== after_mensa_choice ===
{ not used_unicard:
    # speaker: mina
    # mood: amused
    # register: du
    # kultur: -3 :: Gästepreis statt UniCard-Studierendenpreis
    # upgrade: mensa_guest_price
    # xray: v2=zahlst;v2=sparst
    # vocab: die_unicard, der_studierendenpreis, sparen
    # english: Wait — you are paying the guest price?! Next time definitely tap your UniCard at the Mensa register — you immediately save two fifty!
    Moment — du zahlst den Gästepreis?! Nächstes Mal legst du unbedingt deine UniCard auf — dann sparst du sofort zwei Euro fünfzig!
}
{ used_unicard:
    # speaker: mina
    # mood: warm
    # register: du
    # kultur: +5 :: UniCard genutzt & Studierendenpreis gesichert
    # xray: v2=sparst;v2=schmeckt
    # vocab: die_unicard, der_studierendenpreis, lecker
    # english: Nice — using your UniCard saves money right away! And honestly, Freiburg Mensa food tastes awesome.
    Stark — mit deiner UniCard sparst du sofort Geld! Und ehrlich: In Freiburg schmeckt die Mensa richtig gut.
}

{ mensa_meal == "spaetzle":
    # speaker: jonas
    # mood: warm
    # register: du
    # xray: v2=schmecken
    # vocab: die_kaesespaetzle, schmecken, lecker
    # english: Käsespätzle with crispy onions — real Baden student food! They always taste amazing at Rempartstraße!
    Käsespätzle mit Röstzwiebeln — echte badische Küche! Die schmecken in der Rempartstraße immer klasse!
}
{ mensa_meal == "curry":
    # speaker: jonas
    # mood: warm
    # register: du
    # xray: v2=nimmt
    # vocab: vegan, nehmen, der_freitag
    # english: Vegan lentil curry — just like Mina! She picks this climate-friendly dish almost every Friday!
    Veganes Linsencurry — genau wie Mina! Sie nimmt diesen Klimateller fast jeden Freitag!
}
{ mensa_meal == "schnitzel":
    # speaker: jonas
    # mood: amused
    # register: du
    # xray: v2=ist
    # vocab: der_klassiker, das_mittagessen
    # english: Chicken schnitzel with fries — the classic Mensa dish! Real student fuel!
    Hähnchen-Schnitzel mit Pommes — der Mensa-Klassiker! Das ist echtes Studenten-Essen!
}

# speaker: jonas
# mood: friendly
# register: du
# xray: v2=möchtest;end=essen
# vocab: moechte, essen, der_salat, gern
# english: Alright, before the trays — say in clean German: what would you like to eat today?
Also, vor den Tabletts — sag mal auf gutem Deutsch: Was möchtest du heute essen?

# speaker: narrator
# register: narrator
# satzbau: ep06_modal_essen
# vocab: moechte, essen, der_salat
# english: Use the modal verb „möchte“ with infinitive „essen“ at the END!
Bilde einen Satz mit dem Modalverb „möchte“ und „essen“ am Ende!

# speaker: mina
# mood: warm
# register: du
# xray: v1=Hol;v2=sitzt
# vocab: der_innenhof, die_pause, treffen, der_freund
# english: Perfect! Grab an espresso in a reusable cup — let us head outside into the sunlit courtyard! My friend Lukas from geography is already sitting in the sun.
Perfekt! Hol dir noch einen Espresso im Mehrwegbecher — gehen wir raus in den sonnigen Innenhof! Mein Kumpel Lukas aus der Geografie sitzt dort schon in der Sonne.

-> courtyard_hangout

=== courtyard_hangout ===
# scene: uni_courtyard
# lighting: morning_gold
# speaker: narrator
# register: narrator
# vocab: der_innenhof, das_fahrrad, der_herbst, sonnig
# english: 1:15 PM. Golden autumn leaves drift across the warm sandstone courtyard of Kollegiengebäude I. Students lean over espresso cups on sunny stone benches between rows of bicycles.
13:15 Uhr. Goldene Herbstblätter wehen über den sonnigen Innenhof am Kollegiengebäude. Studierende lachen mit Kaffeebechern auf warmen Steinbänken zwischen Reihen von Fahrrädern.

# speaker: lukas
# mood: warm
# register: du
# xray: v2=bin;v2=isst
# vocab: kennenlernen, studieren, die_geografie, essen
# english: Hey! Cool to meet you — I am Lukas! Jonas already talks a lot about you. Look, Jonas eats his fries in thirty seconds every Friday!
Hey! Cool, dich kennenzulernen — ich bin Lukas! Jonas spricht schon viel von dir. Schau mal, er isst seine Pommes jeden Freitag in dreißig Sekunden!

# speaker: thought
# register: thought
Look at that stem change in real speech: „Jonas isst“ (NOT „esst“!). And right behind Lukas's bench is the university „Schwarzes Brett“ (campus bulletin board) packed with student clubs, cycling workshops, and weekend hikes! Let's take a quick look.

# speaker: narrator
# register: narrator
# prop: uni_wochenplan
# vocab: der_montag, der_mittwoch, der_freitag, der_samstag
# english: You glance over the campus bulletin board („Schwarzes Brett“) next to the courtyard arches.
Du schaust auf das Schwarze Brett am Uni-Innenhof.

# speaker: lukas
# mood: friendly
# register: du
# xray: v2=machst;v2=fahre
# vocab: das_hobby, wandern, fotografieren, kochen, lieber
# freeze_hint_1: Tell Lukas what you love doing in your free time using „gern“ or „lieber“ (e.g., „Ich wandere gern“, „Ich fotografiere gern“, or „Ich koche gern“)!
# freeze_hint_2: Watch out for stem-changing „essen“: „er isst“ (NOT „er esst“)!
# freeze_hint_3: „Ich wandere und fotografiere sehr gern — besonders im Schwarzwald!“
# english: So tell me — what do you like doing in your free time? I love cycling and hiking in the Black Forest!
Und erzähl mal — was machst du in deiner Freizeit gern? Ich fahre gern Fahrrad und wandere am liebsten im Schwarzwald!

+ [„Ich wandere und fotografiere sehr gern — besonders hier am Schwarzwald!“]
    ~ hobby_choice = "wandern"
    -> hobby_wandern
+ [„Ich koche gern mit Freunden — aber ich trinke noch lieber Kaffee in der Sonne!“]
    ~ hobby_choice = "kochen"
    -> hobby_kochen
+ [„Ich lerne gern Deutsch — und Jonas esst ja wirklich super schnell!“]
    ~ hobby_choice = "stem_slip"
    -> hobby_stem_slip

=== hobby_wandern ===
# speaker: lukas
# mood: warm
# register: du
# kultur: +6 :: Hobbys & „gern“ natürlich genutzt
# rel: lukas +10
# xray: v2=passt;v2=kannst
# vocab: wandern, fotografieren, der_schwarzwald, koennen
# english: Oh, that fits Freiburg one hundred percent! From campus you can literally walk straight into the forest in fifteen minutes!
Oh, das passt zu hundert Prozent nach Freiburg! Vom Campus aus kannst du in fünfzehn Minuten direkt in den Wald laufen!

-> saturday_plan

=== hobby_kochen ===
# speaker: lukas
# mood: warm
# register: du
# kultur: +6 :: „gern / lieber“ perfekt gesteigert!
# rel: lukas +10
# xray: v2=schlägt;v2=müssen;end=kochen
# vocab: kochen, lieber, der_kaffee, die_sonne
# english: Haha, coffee in the Freiburg sun beats everything — and next week we must cook pasta together in your dorm kitchen!
Haha, Kaffee in der Freiburger Sonne schlägt alles — und nächste Woche müssen wir unbedingt zusammen in eurer Wohnheimküche kochen!

-> saturday_plan

=== hobby_stem_slip ===
# speaker: lukas
# mood: amused
# register: du
# kultur: -3 :: Vokalwechsel „er isst“ (nicht „esst“)
# rel: lukas +5
# upgrade: stem_change_essen
# xray: v2=isst;v2=nimmt
# vocab: essen, nehmen, sprechen
# english: Haha — „Jonas ISST super schnell!“ Careful with that vowel change: ich esse, er isst! And Jonas also „nimmt“ two desserts every time!
Haha — „Jonas isst super schnell!“ Pass auf den Vokalwechsel auf: ich esse, er isst! Und Jonas nimmt jedes Mal auch zwei Desserts!

-> saturday_plan

=== saturday_plan ===
# speaker: narrator
# register: narrator
# type: ep06_type_hobby
# vocab: das_hobby, gern
# english: Tell Lukas YOUR own real hobby in German using „gern“!
Schreib Lukas dein eigenes Hobby auf Deutsch mit „gern“!

# speaker: lukas
# mood: friendly
# register: du
# xray: v2=wollen;v1=Hast
# vocab: der_samstag, wollen, der_muenstermarkt, der_schlossberg
# english: Listen — on Saturday at ten o'clock Mina, Jonas, and I want to explore the Münstermarkt and then hike up the Schlossberg. Do you have time, or do you have to study?
Hör mal — am Samstag um zehn Uhr wollen Mina, Jonas und ich über den Münstermarkt bummeln und danach auf den Schlossberg wandern. Hast du Zeit, oder musst du lernen?

# speaker: thought
# register: thought
An actual Saturday market + Black Forest hill hike invite with new friends in Freiburg!! Time to nail our Modal Verb sentence bracket with „Am Samstag kann ich … mitkommen!“!

# speaker: narrator
# register: narrator
# satzbau: ep06_modal_samstag
# vocab: koennen, der_samstag, mitkommen
# english: Accept Lukas's Saturday invite using „Am Samstag kann ich … mitkommen!“
Sag Lukas für Samstag mit „kann … mitkommen“ zu!

# speaker: lukas
# mood: warm
# register: du
# phone_ping: lukas_ep6_saturday_invite
# xray: v2=wird;v2=ist
# vocab: der_samstag, das_wochenende, freuen, bis
# english: Awesome — that is going to be a legendary Saturday! Here is my number for your phone. See you Saturday at the cathedral!
Mega — das wird ein toller Samstag! Hier ist meine Nummer für dein Handy. Bis Samstag am Münster!

# speaker: thought
# register: thought
# episode_complete: true
Espresso warm in my hand, autumn leaves drifting over bicycles in the sunlit Uni-Innenhof, and a brand-new friend's number buzzing in my DeutschPhone for Saturday morning at the Münstermarkt. Five days in Germany and I don't just survive here — I belong here! Episode 6: done!
-> END

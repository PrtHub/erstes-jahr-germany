VAR player_name = "Alex"
VAR pfand_credit = false
VAR used_pfandbon = false
VAR bought_bag = false
VAR paid_by_card = true
VAR tried_card_bakery = false

-> rewe_arrival

=== rewe_arrival ===
# scene: rewe_pfand
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# phone_ping: jonas_ep4_meeting
# vocab: der_supermarkt, der_pfandautomat, die_flasche
# english: Day 3, Wednesday, 4:10 PM. Inside the bustling REWE supermarket, Jonas waves from next to the humming bottle-return machine with a clinking tote bag.
Tag 3, Mittwoch, 16:10 Uhr. Im vollen REWE-Supermarkt winkt Jonas neben dem summenden Pfandautomat mit einer klirrenden Tasche.

# speaker: jonas
# mood: friendly
# register: du
# xray: v2=geben;sep=ab;v2=vergessen
# vocab: der_pfandbon, das_pfand, einweg, mehrweg
# english: Hey! Rule number one in a German supermarket: we return the empty bottles first, otherwise we forget the Pfandbon! Here — feed them into the machine.
Hey! Regel Nummer eins im deutschen Supermarkt: Erst geben wir die leeren Flaschen ab, sonst vergessen wir den Pfandbon! Hier — schieb sie mal in den Automaten.

# speaker: thought
# register: thought
Okay — a real German Pfandautomat! Plastic bottles, glass beer bottles, aluminum cans… wait, why is there also an empty milk carton in Jonas's bag?! Let's decode every German label on the machine and sort them cleanly.

# speaker: narrator
# register: narrator
# prop: rewe_pfandautomat
# vocab: die_dose, die_packung, drucken, entsorgen
# english: You stand in front of the REWE Pfandautomat with four empty containers.
Du stehst mit vier leeren Verpackungen vor dem REWE-Pfandautomat.

-> after_pfand

=== after_pfand ===
# speaker: jonas
# mood: amused
# register: du
# xray: v2=haben;v2=kommen
# vocab: kein, das_pfand, der_pfandbon, der_cent
# english: Haha — right, milk cartons have NO Pfand! „Kein Pfand“ goes into the yellow bin. Now guard that 58-cent Pfandbon like gold — and let us grab groceries!
Haha — genau, Milchtüten haben kein Pfand! Die kommen in den Gelben Sack. Pass jetzt gut auf den Pfandbon auf — und holen wir unsere Einkäufe!

# speaker: narrator
# register: narrator
# vocab: die_nudeln, die_tomate, der_apfel, das_ei, die_milch
# english: Ten minutes later your basket holds milk, spaghetti, tomato sauce, four apples, and six eggs. The queue at Register 1 stretches all the way into the pasta aisle…
Zehn Minuten später liegen Milch, Nudeln, Tomatensoße, vier Äpfel und sechs Eier im Korb. Die Schlange an Kasse 1 reicht bis zu den Nudeln…

# speaker: pa
# register: pa
# xray: v2=öffnet
# vocab: die_kasse, oeffnen, der_kunde
# english: Attention dear customers: Register 2 is now opening for you!
Liebe Kundinnen und Kunden: Kasse 2 öffnet für Sie!

# speaker: thought
# register: thought
THE LEGENDARY GERMAN SUPERMARKET ANNOUNCEMENT!! „Kasse 2 öffnet!“ Every shopper in the store instantly locks eyes and speed-walks toward Register 2 like it is the Olympics!

-> checkout_lane

=== checkout_lane ===
# scene: rewe_checkout
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# vocab: das_kassenband, der_warentrenner, der_einkauf
# english: You unload your milk, pasta, sauce, apples, and eggs onto the moving black conveyor belt. Right behind your eggs, a local shopper stares silently at the open gap on the belt.
Du legst Milch, Nudeln, Soße, Äpfel und Eier auf das schwarze Kassenband. Hinter deinen Eiern starrt eine Kundin schweigend auf die Lücke auf dem Band.

# speaker: thought
# register: thought
Wait — why is she staring intensely at the conveyor belt behind my eggs?! Oh! That chunky red triangular bar sitting in the tray next to the belt…

# speaker: jonas
# mood: friendly
# register: du
# xray: v2=wartet
# vocab: der_warentrenner, legen, hinten
# freeze_hint_1: In Germany, you ALWAYS place the red „Warentrenner“ divider bar behind your groceries so the cashier knows where your order ends!
# freeze_hint_2: Put the Warentrenner down politely with „Entschuldigung, bitte schön!“ — or ask Jonas what it is!
# freeze_hint_3: „Oh, Entschuldigung! Ich lege den Warentrenner hin — bitte schön!“
# english: Quick whisper from Jonas: Watch out — behind you she wants the divider bar!
Psst — pass auf! Hinter dir wartet sie auf den roten Warentrenner!

+ [„Oh, Entschuldigung! Ich lege den Warentrenner hin — bitte schön!“]
    -> warentrenner_polite
+ [„Äh Jonas — was ist das rote Ding da? Muss ich das auf das Band legen?“]
    -> warentrenner_ask
+ [Nichts machen und einfach nach vorn schauen.]
    -> warentrenner_ignore

=== warentrenner_polite ===
# speaker: jonas
# mood: warm
# register: du
# kultur: +6 :: Heiligen Warentrenner gelegt
# vocab: der_warentrenner, ordentlich
# english: Text-book Freiburg local move! Look — she immediately nods and puts her cheese behind it.
Wie ein echter Profi! Schau — sie nickt sofort und legt ihren Käse dahinter.

-> kevin_greeting

=== warentrenner_ask ===
# speaker: jonas
# mood: warm
# register: du
# kultur: +4 :: Nachgefragt & Warentrenner gelernt
# vocab: der_warentrenner, trennen
# english: That is the sacred Warentrenner! You always drop it behind your groceries — that way the cashier separates your items cleanly!
Das ist der heilige Warentrenner! Den legst du immer hinter deine Sachen — so trennt der Kassierer deine Einkäufe sauber!

-> kevin_greeting

=== warentrenner_ignore ===
# speaker: jonas
# mood: confused
# register: du
# kultur: -4 :: Warentrenner vergessen
# flag: forgot_warentrenner=true
# upgrade: warentrenner_rule
# vocab: der_warentrenner
# english: Whoa, quick! She just slammed the red divider bar down herself — always put the Warentrenner behind your groceries in Germany!
Oha, schnell! Sie knallt den roten Warentrenner gerade selbst aufs Band — in Deutschland legst du den immer hinter deine Einkäufe!

-> kevin_greeting

=== kevin_greeting ===
# speaker: kevin
# mood: neutral
# register: Sie
# xray: v1=Sammeln;acc=Payback-Punkte
# vocab: sammeln, die_karte, hallo
# english: Hello! Do you collect Payback points?
Hallo! Sammeln Sie Payback-Punkte?

# speaker: thought
# register: thought
BEEP! BEEP! BEEP! Kevin is scanning items at 40 miles an hour! And remember the Goethe A1 negation rule: „Payback-Karte“ is a noun without „die“, so negate with „keine“, NEVER „nicht“!

# speaker: narrator
# register: narrator
# satzbau: ep04_kein_payback
# vocab: kein, die_karte
# english: Answer Kevin cleanly with „keine“ (not „nicht“)!
Antworte Kevin höflich mit „keine“!

# speaker: kevin
# mood: friendly
# register: Sie
# xray: v2=piept
# vocab: die_kasse, laut, noch
# english: Sorry, the scanner is beeping so loudly — once more briefly?
Wie bitte? Die Kasse piept gerade so laut — noch einmal kurz?

# speaker: narrator
# register: narrator
# type: ep04_type_negation
# vocab: kein, die_karte
# english: Type your negation reply to Kevin yourself („keine“, NOT „nicht“)!
Antworte Kevin selbst auf Deutsch mit „keine“!

# speaker: kevin
# mood: friendly
# register: Sie
# xray: v1=Haben;acc=einen Pfandbon
# vocab: der_pfandbon, noch, etwas
# freeze_hint_1: Did you print your €0.58 Pfandbon at the entrance? Hand it over NOW before Kevin totals your bill!
# freeze_hint_2: Masculine „der Pfandbon“ takes Accusative „einen Pfandbon“: „Ja! Ich habe noch einen Pfandbon!“
# freeze_hint_3: „Ja, Moment! Ich habe noch einen Pfandbon — bitte schön!“
# english: Alright, no problem! Do you still have anything else — maybe a bottle-return slip?
Alles klar, kein Problem! Haben Sie noch etwas — vielleicht einen Pfandbon?

+ [„Ja, Moment! Ich habe noch einen Pfandbon — bitte schön!“ (-0,58 €)]
    ~ used_pfandbon = true
    -> pfandbon_given
+ [„Nein, ich habe keinen Pfandbon.“ (Pfandbon in der Tasche vergessen)]
    ~ used_pfandbon = false
    -> pfandbon_forgot

=== pfandbon_given ===
# speaker: kevin
# mood: warm
# register: Sie
# kultur: +6 :: Pfandbon + Akkusativ „einen Pfandbon“
# flag: used_pfandbon=true
# xray: v2=ziehe;sep=ab
# vocab: der_pfandbon, abziehen
# english: Super, I will deduct the 58 cents right away!
Super, die achtundfünfzig Cent ziehe ich sofort ab!

-> bag_and_payment

=== pfandbon_forgot ===
# speaker: jonas
# mood: amused
# register: du
# kultur: -3 :: Pfandbon in der Tasche vergessen
# flag: used_pfandbon=false
# upgrade: pfandbon_vergessen
# vocab: der_pfandbon, vergessen
# english: Psst — your Pfandbon is still in your jacket pocket! Keep it for next time, it stays valid at this REWE.
Psst — dein Pfandbon steckt noch in deiner Jackentasche! Heb ihn fürs nächste Mal auf, der bleibt hier gültig.

-> bag_and_payment

=== bag_and_payment ===
{ tried_card_bakery:
    # speaker: jonas
    # mood: amused
    # register: du
    # xray: v2=geht
    # vocab: die_kartenzahlung, zehn
    # english: Haha, don't worry — here at REWE card works under ten Euros too, unlike at Frau Becker's bakery!
    Haha, keine Sorge — hier bei REWE geht Karte auch unter zehn Euro, nicht wie bei Frau Becker!
}
# speaker: kevin
# mood: neutral
# register: Sie
# xray: v1=Brauchen;v1=Zahlen
# vocab: die_tuete, bar, die_kartenzahlung, zahlen
# english: Do you need a bag? And are you paying by cash or by card?
Brauchen Sie eine Tüte? Und zahlen Sie bar oder mit Karte?

# speaker: thought
# register: thought
Here comes the famous rapid-fire checkout combo! Unlike Bäckerei Becker, REWE accepts card for ANY amount — and I brought my own backpack (Rucksack), so I don't need a bag („keine Tüte“)!

# speaker: narrator
# register: narrator
# satzbau: ep04_keine_tuete_karte
# vocab: die_tuete, zahlen, die_kartenzahlung
# english: Tell Kevin you don't need a bag and will pay by card!
Sag Kevin: Du brauchst keine Tüte und zahlst mit Karte!

# speaker: kevin
# mood: friendly
# register: Sie
# xray: v1=Brauchen;acc=den Kassenbon
# vocab: der_kassenbon, brauchen, der_rucksack
# freeze_hint_1: Notice „den Kassenbon“ has the definite article „den“! So to say „I don't need the receipt“, use „nicht“ at the end — NEVER „keinen den Bon“!
# freeze_hint_2: Or say „Ja, gern!“ if you want to inspect the real German REWE Kassenbon & check your Pfandbon discount!
# freeze_hint_3: „Ja, gern — ich möchte den Kassenbon prüfen, bitte.“ OR „Nein, danke — ich brauche den Bon nicht.“
# english: Great, straight into your backpack! Terminal is ready — tap your card! Oh, and do you need the receipt?
Perfekt, direkt in den Rucksack! Das Gerät ist bereit — einfach Karte auflegen! Ach, und brauchen Sie den Kassenbon?

+ [„Ja, gern — ich möchte den Kassenbon prüfen, bitte!“]
    -> check_receipt
+ [„Nein, danke — ich brauche den Bon nicht.“]
    -> skip_receipt
+ [„Äh… ich brauche keinen den Bon.“]
    -> wrong_negation_bon

=== check_receipt ===
# speaker: kevin
# mood: warm
# register: Sie
# kultur: +5 :: Kassenbon aktiv geprüft
# vocab: der_kassenbon, pruefen
# english: Here is your receipt — everything neatly itemized!
Hier ist Ihr Kassenbon — alles ordentlich drauf!

{ used_pfandbon:
    # speaker: kevin
    # mood: friendly
    # register: Sie
    # euro: -7.67 :: REWE Einkauf (inkl. -0,58 € Pfandbon)
    # xray: v2=macht
    # vocab: zusammen, der_euro
    # english: With your Pfand slip deducted, that makes 7.67 Euros altogether — payment approved!
    Mit Ihrem Pfandbon macht das zusammen 7,67 Euro — Zahlung erfolgt!
}
{ not used_pfandbon:
    # speaker: kevin
    # mood: friendly
    # register: Sie
    # euro: -8.25 :: REWE Einkauf (ohne Pfandbon)
    # xray: v2=macht
    # vocab: zusammen, der_euro
    # english: That makes 8.25 Euros altogether — payment approved!
    Das macht zusammen 8,25 Euro — Zahlung erfolgt!
}

# speaker: narrator
# register: narrator
# prop: rewe_kassenbon
# vocab: der_kassenbon, die_summe
# english: You inspect your pure-German REWE receipt by the packing shelf.
Du prüfst deinen REWE-Kassenbon am Packtisch.

-> packing_celebration

=== skip_receipt ===
# speaker: kevin
# mood: warm
# register: Sie
# kultur: +6 :: Perfektes „nicht“ bei „den Bon“
# vocab: der_kassenbon, schoen
# english: Saves paper — and great German!
Spart Papier — und super Deutsch!

{ used_pfandbon:
    # speaker: kevin
    # mood: friendly
    # register: Sie
    # euro: -7.67 :: REWE Einkauf (inkl. -0,58 € Pfandbon)
    # xray: v2=macht
    # vocab: zusammen, der_euro
    # english: With your Pfand slip deducted, that makes 7.67 Euros altogether — payment approved! Have a lovely evening!
    Mit Ihrem Pfandbon macht das zusammen 7,67 Euro — Zahlung erfolgt! Schönen Abend noch!
}
{ not used_pfandbon:
    # speaker: kevin
    # mood: friendly
    # register: Sie
    # euro: -8.25 :: REWE Einkauf (ohne Pfandbon)
    # xray: v2=macht
    # vocab: zusammen, der_euro
    # english: That makes 8.25 Euros altogether — payment approved! Have a lovely evening!
    Das macht zusammen 8,25 Euro — Zahlung erfolgt! Schönen Abend noch!
}

-> packing_celebration

=== wrong_negation_bon ===
# speaker: kevin
# mood: amused
# register: Sie
# kultur: -2 :: „keinen den Bon“ statt „den Bon nicht“
# upgrade: nicht_vs_kein_bon
# vocab: der_kassenbon, nicht
# english: Haha, almost! With „den Bon“ we say „ich brauche den Bon nicht“ — no problem, I will skip the receipt for you!
Haha, fast! Bei „den Bon“ sagt man „ich brauche den Bon nicht“ — kein Problem, dann ohne Bon!

{ used_pfandbon:
    # speaker: kevin
    # mood: friendly
    # register: Sie
    # euro: -7.67 :: REWE Einkauf (inkl. -0,58 € Pfandbon)
    # xray: v2=macht
    # vocab: zusammen, der_euro
    # english: With your Pfand slip deducted, that makes 7.67 Euros altogether — payment approved!
    Mit Ihrem Pfandbon macht das zusammen 7,67 Euro — Zahlung erfolgt!
}
{ not used_pfandbon:
    # speaker: kevin
    # mood: friendly
    # register: Sie
    # euro: -8.25 :: REWE Einkauf (ohne Pfandbon)
    # xray: v2=macht
    # vocab: zusammen, der_euro
    # english: That makes 8.25 Euros altogether — payment approved!
    Das macht zusammen 8,25 Euro — Zahlung erfolgt!
}

-> packing_celebration

=== packing_celebration ===
# scene: rewe_pfand
# lighting: daylight_crisp
# speaker: jonas
# mood: warm
# register: du
# phone_ping: hoffmann_ep4_muell_teaser
# xray: v2=ist;v2=kommt
# vocab: der_rucksack, voll, der_kuehlschrank, geschafft
# english: Legend! Pfandautomat, Warentrenner, Payback, and Kevin's turbo checkout — your backpack is full and our dorm fridge is saved! Wait… a new message from Herr Hoffmann to our whole floor?!
Legende! Pfandautomat, Warentrenner, Payback und Kevins Turbo-Kasse — dein Rucksack ist voll und unser Kühlschrank ist gerettet! Moment… eine neue Nachricht von Herr Hoffmann kommt gerade an unseren ganzen Flur?!

# speaker: thought
# register: thought
# episode_complete: true
My backpack weighs ten pounds with milk, pasta, sauce, apples, and eggs — and I survived a real German supermarket rush without dropping a single egg! Uh-oh… Herr Hoffmann just messaged our entire floor about plastic in the Biomüll bin. Looks like Episode 5 is Mülltrennung time!
-> END

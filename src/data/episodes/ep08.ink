VAR player_name = "Alex"
VAR showed_insurance_card = true
VAR got_krankschreibung = true
VAR understood_dosage = true

-> clinic_arrival

=== clinic_arrival ===
# scene: hausarzt_praxis
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# phone_ping: jonas_ep8_cancel_study
# vocab: die_hausarztpraxis, das_fieber, die_erkaeltung, die_sprechstunde
# english: Day 15, Monday, 9:40 AM. That icy Schlossberg wind caught up with you. Your throat burns, your head throbs, and your thermometer reads 38.4 °C as you step into Dr. Lindner's clinic in Stühlinger.
Tag 15, Montag, 09:40 Uhr. Der kalte Wind vom Schlossberg zeigt Wirkung: Dein Hals tut weh, dein Kopf brummt, und du hast 38,4 Grad Fieber. Du stehst am Eingang der Hausarztpraxis Dr. Lindner.

# speaker: thought
# register: thought
First real German doctor's visit — AND I don't have a scheduled appointment! Let's read the pure-German clinic hours plaque on the door (`Sprechzeiten`, `Akutsprechstunde`, `Versichertenkarte`) before stepping up to the desk.

# speaker: narrator
# register: narrator
# prop: praxis_sprechstunde
# vocab: der_termin, die_versichertenkarte, der_kassenpatient, ab
# english: You read the pure-German clinic hours and walk-in rules on Dr. Lindner's door.
Du liest die Sprechzeiten an der Tür der Hausarztpraxis Dr. Lindner.

# speaker: dr_lindner
# mood: friendly
# register: Sie
# xray: v1=Haben;v1=Sind
# vocab: der_termin, die_versichertenkarte, der_kassenpatient
# freeze_hint_1: Reception/doctor asks: „Do you have an appointment? Are you on statutory insurance (Kassenpatient)? Your health insurance card, please!“
# freeze_hint_2: Use „seit“ / „Akutsprechstunde“ and hand over your „Versichertenkarte“ (NOT your UniCard!).
# freeze_hint_3: „Guten Morgen! Ich habe leider keinen Termin, aber ich habe Fieber. Hier ist meine Versichertenkarte!“
# english: Good morning! Welcome to our walk-in acute hours. Do you have an appointment, or are you here acutely? Please hand me your health insurance card!
Guten Morgen! Haben Sie einen Termin, oder kommen Sie zur Akutsprechstunde? Sind Sie Kassenpatient? Bitte einmal Ihre Versichertenkarte!

+ [„Guten Morgen! Ich habe leider keinen Termin, aber ich habe Fieber. Hier ist meine Versichertenkarte!“]
    ~ showed_insurance_card = true
    -> card_correct
+ [„Guten Morgen! Entschuldigung — langsam, bitte? Was ist die ‚Versichertenkarte‘?“]
    ~ showed_insurance_card = true
    -> card_ask
+ [„Guten Morgen! Hier ist meine UniCard vom Studium!“]
    ~ showed_insurance_card = false
    -> card_wrong

=== card_correct ===
# speaker: dr_lindner
# mood: warm
# register: Sie
# kultur: +6 :: Versichertenkarte & Akutsprechstunde gemeistert
# flag: used_versichertenkarte=true
# xray: v2=komme;v2=nehmen
# vocab: die_versichertenkarte, platz, das_sprechzimmer
# english: Very good, your health insurance card is valid! Take a seat right here in the consultation room — we will look at you right away.
Sehr gut, Ihre Versichertenkarte ist gültig! Nehmen Sie gleich hier im Sprechzimmer Platz — ich schaue sofort nach Ihnen.

-> symptom_interview

=== card_ask ===
# speaker: dr_lindner
# mood: warm
# register: Sie
# kultur: +4 :: Nachgefragt & Versichertenkarte gelernt
# flag: used_versichertenkarte=true
# xray: v2=ist;v2=nehmen
# vocab: die_versichertenkarte, die_krankenkasse, langsam
# english: Of course, I speak slowly: the Versichertenkarte is your card from your health insurance (Krankenkasse)! Ah, there it is — perfect! Come into the consultation room.
Gern, ich spreche langsam: Die Versichertenkarte ist Ihre Karte von der Krankenkasse! Ah, da ist sie ja — perfekt! Kommen Sie ins Sprechzimmer.

-> symptom_interview

=== card_wrong ===
# speaker: dr_lindner
# mood: amused
# register: Sie
# kultur: -4 :: UniCard statt Versichertenkarte gezeigt
# flag: used_versichertenkarte=false
# upgrade: versichertenkarte_rule
# xray: v2=ist;v2=brauchen
# vocab: die_versichertenkarte, die_krankenkasse, brauchen
# english: Haha, that is your student card for the Mensa! At the doctor we need your Versichertenkarte from your health insurance. Ah — there it is in your wallet! Come right in.
Haha, das ist Ihre UniCard für die Mensa! Beim Arzt brauchen wir Ihre Versichertenkarte von der Krankenkasse. Ah — da steckt sie ja! Kommen Sie rein.

-> symptom_interview

=== symptom_interview ===
# speaker: dr_lindner
# mood: friendly
# register: Sie
# xray: v2=haben;v2=waren
# vocab: seit, das_fieber, die_halsschmerzen, die_kopfschmerzen, der_husten
# english: Now tell me calmly: what symptoms do you have, and since when? Where were you on the weekend?
Erzählen Sie mir jetzt ganz in Ruhe: Was tut weh, und seit wann haben Sie Fieber? Wo waren Sie am Wochenende?

# speaker: thought
# register: thought
Time for REAL spoken past tense for „sein“ & „haben“ (Präteritum: „ich war“, „ich hatte“!) plus „seit“ (since)! First, type your symptoms yourself in German!

# speaker: narrator
# register: narrator
# type: ep08_type_symptoms
# vocab: seit, das_fieber, die_halsschmerzen, die_kopfschmerzen
# english: Type your symptoms and since when you have had them in German!
Schreib Dr. Lindner selbst auf Deutsch, was dir wehtut und seit wann!

# speaker: dr_lindner
# mood: friendly
# register: Sie
# xray: v2=war;v2=hatten
# vocab: das_wochenende, der_schlossberg, der_wind, gestern
# english: Ah, the cold wind on the Schlossberg! Put the whole weekend timeline together once more using „war“ and „hatte“.
Ah, der kalte Wind auf dem Schlossberg! Sagen Sie den ganzen Verlauf noch einmal mit „war“ und „hatte“.

# speaker: narrator
# register: narrator
# satzbau: ep08_praeteritum_war_hatte
# vocab: gestern, das_fieber, der_schlossberg
# english: Assemble the Präteritum timeline using „war“ and „hatte“!
Bilde den Satz im Präteritum mit „war“ und „hatte“!

# speaker: dr_lindner
# mood: warm
# register: Sie
# xray: v2=sollen;v2=bleiben
# vocab: sollen, die_erkaeltung, das_bett, das_rezept, die_krankschreibung
# freeze_hint_1: Dr. Lindner gives „sollen“ advice („Sie sollen drei Tage im Bett bleiben“) and asks if you need an official „Krankschreibung“ (AU) for university!
# freeze_hint_2: In Germany, ALWAYS get a free „Krankschreibung (AU)“ if you miss mandatory classes or exams!
# freeze_hint_3: „Ja, bitte! Ich brauche eine Krankschreibung für die Universität — und vielen Dank für das Rezept!“
# english: Your lungs are clear — it is a strong autumn cold. You should stay in bed for three days and drink lots of hot tea! Here is your prescription (Rezept). Do you also need a sick note (Krankschreibung) for university?
Ihre Lunge ist frei — es ist eine starke Erkältung. Sie sollen drei Tage im Bett bleiben und viel heißen Tee trinken! Hier ist Ihr Rezept. Brauchen Sie auch eine Krankschreibung für die Uni?

+ [„Ja, bitte! Ich brauche eine Krankschreibung für die Uni — und vielen Dank für das Rezept!“]
    ~ got_krankschreibung = true
    -> au_yes
+ [„Nein, danke — eine Krankschreibung brauche ich nicht.“]
    ~ got_krankschreibung = false
    -> au_no

=== au_yes ===
# speaker: dr_lindner
# mood: warm
# register: Sie
# kultur: +6 :: Krankschreibung (AU) richtig beantragt
# flag: got_krankschreibung=true
# xray: v2=schreibe;sep=krank
# vocab: die_krankschreibung, bis, der_mittwoch, die_apotheke
# english: Very smart! I will write your sick note from Monday until Wednesday. Now walk right across the street to Löwen-Apotheke with your prescription — get well soon!
Sehr vernünftig! Ich schreibe Sie von Montag bis Mittwoch krank. Gehen Sie jetzt direkt gegenüber zur Löwen-Apotheke — gute Besserung!

-> apotheke_visit

=== au_no ===
# speaker: dr_lindner
# mood: neutral
# register: Sie
# kultur: -3 :: Krankschreibung (AU) abgelehnt
# flag: got_krankschreibung=false
# upgrade: au_krankschreibung
# xray: v2=denken;v2=brauchen
# vocab: die_krankschreibung, die_apotheke
# english: Alright — just remember for exams or jobs in Germany, you always need an official Krankschreibung! Now head across the street to Löwen-Apotheke — get well soon!
Gut — denken Sie bei Prüfungen oder einem Job in Deutschland aber immer an die Krankschreibung! Gehen Sie jetzt zur Löwen-Apotheke — gute Besserung!

-> apotheke_visit

=== apotheke_visit ===
# scene: apotheke_freiburg
# lighting: morning_gold
# speaker: narrator
# register: narrator
# vocab: die_apotheke, der_apotheker, das_rezept, die_tablette, der_hustensaft
# english: 10:35 AM. Inside the warm oak-lined Löwen-Apotheke, sunlight glints off amber apothecary bottles as pharmacist Herr Thomas Kramer takes your prescription with a kind smile.
10:35 Uhr. In der warmen Löwen-Apotheke glänzen braune Glasflaschen im Sonnenlicht. Apotheker Herr Thomas Kramer nimmt Ihr Rezept mit einem freundlichen Lächeln entgegen.

# speaker: apotheker_kramer
# mood: friendly
# register: Sie
# xray: v2=sind;v2=nehmen
# vocab: die_tablette, der_hustensaft, die_dosierung, taeglich, das_essen
# english: Good morning! Here are your throat tablets and soothing cough syrup. Please read the dosage label carefully — when should you take the tablets?
Guten Morgen! Hier sind Ihre Halstabletten und ein guter Hustensaft. Lesen Sie bitte genau das Etikett — wann sollen Sie die Tabletten nehmen?

# speaker: thought
# register: thought
Real German pharmacy label (`Packungsbeilage`)! Let's decode every word (`3× täglich`, `nach dem Essen`, `Zuzahlung`, `vor dem Schlafen`) and pay for our medicine (`12,50 €`)!

# speaker: narrator
# register: narrator
# prop: apotheke_dosierung
# vocab: die_dosierung, die_zuzahlung, die_tablette, der_hustensaft
# english: You decode the German pharmacy dosage instructions and pay at Löwen-Apotheke.
Du liest die Dosierung auf der Packung und bezahlst in der Löwen-Apotheke.

{ not understood_dosage:
    # speaker: apotheker_kramer
    # mood: neutral
    # register: Sie
    # kultur: -4 :: Dosierung „nach dem Essen“ verwechselt
    # upgrade: dosage_empty_stomach
    # xray: v2=nehmen;v2=schont
    # vocab: die_dosierung, nach, das_essen, der_magen
    # english: Careful — NOT before eating! Always take the tablets AFTER eating („nach dem Essen“) so they are gentle on your stomach!
    Vorsicht — nicht vor dem Essen! Nehmen Sie die Tabletten immer NACH dem Essen, das schont den Magen!
}
{ understood_dosage:
    # speaker: apotheker_kramer
    # mood: warm
    # register: Sie
    # kultur: +6 :: Deutsche Apotheken-Dosierung genau gelesen
    # xray: v2=stimmt;v2=nehmen
    # vocab: die_dosierung, nach, das_essen
    # english: Exactly right — three times daily after eating, and one spoon of cough syrup in the evening! Repeat it once with „sollen“ so it sticks.
    Genau richtig — dreimal täglich nach dem Essen, und abends einen Löffel Hustensaft! Sagen Sie es noch einmal mit „sollen“.
}

# speaker: narrator
# register: narrator
# satzbau: ep08_modal_sollen
# vocab: sollen, die_tablette, taeglich
# english: Confirm your dosage using modal verb „sollen“ + infinitive at the end!
Bestätige die Dosierung mit dem Modalverb „sollen“!

# speaker: apotheker_kramer
# mood: warm
# register: Sie
# phone_ping: mina_ep8_anmeldung_clock
# xray: v2=bleiben;v2=trinken
# vocab: die_besserung, das_bett, heiss, der_apfelmost
# english: Perfect! Stay warmly in bed, drink lots of hot tea, and by Thursday you will feel fit again! Get well soon!
Perfekt! Bleiben Sie warm im Bett, trinken Sie viel heißen Tee, und am Donnerstag sind Sie wieder fit! Gute Besserung!

# speaker: thought
# register: thought
# episode_complete: true
I just survived my first German doctor's visit AND pharmacy run completely in German — Versichertenkarte, symptoms in Präteritum, sollen advice, and dosage labels! Oh — Mina just left hot ginger tea outside my door AND reminded me: my booked Bürgeramt Anmeldung appointment is coming up next week, and I still need Herr Hoffmann's signed Wohnungsgeberbestätigung! Episode 8: done!
-> END

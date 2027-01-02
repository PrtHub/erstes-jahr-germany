VAR player_name = "Alex"
VAR bought_bread = false
VAR bread_sliced = false
VAR total_price = "4,20"
VAR tried_card = false

-> sedanstrasse_start

=== sedanstrasse_start ===
# scene: sedanstrasse_morning
# lighting: morning_gold
# speaker: narrator
# register: narrator
# phone_ping: mina_ep3_morning
# vocab: die_baeckerei, der_duft, das_fruehstueck
# english: Day 2, 8:15 AM. Golden sunlight warms the cobblestones of Sedanstraße, and the smell of fresh bread drifts out of Bäckerei Becker.
Tag 2, 08:15 Uhr. Morgensonne liegt auf der Sedanstraße, und der Duft von frischem Brot weht aus der Bäckerei Becker.

# speaker: mina
# mood: friendly
# register: du
# xray: v2=muss;sep=auf
# vocab: aufpassen, das_baechle, guten
# english: Good morning! Watch out for the Bächle right by your shoe — step in one and legend says you have to marry a Freiburger!
Guten Morgen! Pass auf das Bächle neben deinem Schuh auf — wer reintritt, muss hier in Freiburg heiraten!

# speaker: thought
# register: thought
WHOA — almost stepped right into that miniature water stream running down the cobblestone street! Mina laughs and holds the bakery door open.

# speaker: mina
# mood: warm
# register: du
# xray: v2=spricht;v2=fragt
# vocab: bestellen, haette, wollen, die_barzahlung
# english: Inside, Frau Becker talks fast — she always asks „Was darf's sein?“ Remember: order with „Ich hätte gern…“, never „Ich will…“! Let us read the board first.
Drinnen spricht Frau Becker schnell — sie fragt immer „Was darf's sein?“ Merk dir: Bestell mit „Ich hätte gern…“, niemals „Ich will…“! Schauen wir zuerst auf die Preistafel.

-> enter_bakery

=== enter_bakery ===
# scene: baeckerei_becker
# lighting: morning_gold
# speaker: narrator
# register: narrator
# vocab: die_theke, die_schlange, die_speisekarte, das_broetchen
# english: A brass bell rings as you step inside Bäckerei Becker. Golden pretzels, seeded rolls, and dark crusty loaves fill the glass counter — and three locals step into line behind you.
Eine kleine Glocke klingelt. Goldene Brezeln, Körnerbrötchen und dunkle Brote liegen hinter der Theke — und drei Freiburger stellen sich hinter dir in die Schlange.

# speaker: thought
# register: thought
Okay — real German bakery chalkboard right on the wall behind the counter. Zero English! Tap the German words on the Speisekarte to decode the prices (and check the bottom line about card payments!) before Frau Becker calls next!

# speaker: narrator
# register: narrator
# prop: baeckerei_speisekarte
# vocab: die_brezel, das_croissant, das_brot, mitnehmen
# english: You read Bäckerei Becker's chalkboard menu while waiting your turn.
Du liest die Preistafel der Bäckerei Becker.

# speaker: frau_becker
# mood: friendly
# register: Sie
# xray: v2=darf's
# vocab: duerfen, der_morgen
# english: Good morning! What can I get for you?
Guten Morgen! Was darf's sein?

# speaker: thought
# register: thought
Here it is — „Was darf's sein?“ (textbooks NEVER taught me that!). Three locals are waiting behind me. Remember Accusative masculine: „der Kaffee“ → „einen Kaffee“, and polite „Ich hätte gern…“!

# speaker: frau_becker
# mood: friendly
# register: Sie
# xray: v1=Sind;v2=darf's
# vocab: duerfen, heute
# freeze_hint_1: Never say „Ich will…“ at a German bakery! Use „Ich hätte gern…“ or „Ich möchte…“.
# freeze_hint_2: Masculine „der Kaffee“ takes Accusative „einen Kaffee“ („Ich hätte gern ein Buttercroissant und einen Kaffee“).
# freeze_hint_3: „Guten Morgen! Ich hätte gern ein Buttercroissant und einen Kaffee zum Mitnehmen, bitte.“
# english: Well? Are you ready to order? What can I get for you today?
Und? Sind Sie so weit? Was darf's heute sein?

+ [„Guten Morgen! Ich hätte gern ein Buttercroissant und einen Kaffee zum Mitnehmen, bitte.“]
    -> order_polite
+ [„Äh… wie bitte? Was heißt ‚Was darf's sein‘? Ich möchte ein Buttercroissant und einen Kaffee, bitte.“]
    -> order_ask_phrase
+ [„Hallo! Ich will ein Buttercroissant und ein Kaffee.“]
    -> order_blunt

=== order_polite ===
# speaker: frau_becker
# mood: warm
# register: Sie
# kultur: +6 :: Höfliches „Ich hätte gern“ + Akkusativ
# flag: blunt_bakery=false
# rel: frau_becker +8
# vocab: haette, einen_acc
# english: Very gladly — a coffee to go coming right up! Just one moment…
Sehr gern — einen Kaffee zum Mitnehmen mache ich sofort! Einen kleinen Moment…

-> croissant_sold_out

=== order_ask_phrase ===
# speaker: frau_becker
# mood: warm
# register: Sie
# kultur: +5 :: Echtes Nachfragen im Alltag
# vocab: duerfen, moechte, langsamer
# english: Haha, that just means: „What would you like?“ Nice that you ask! One coffee right away — and just a second…
Haha, das heißt einfach: „Was möchten Sie?“ Sehr gut — fragen Sie immer gern! Ein Kaffee sofort — und einen Moment…

-> croissant_sold_out

=== order_blunt ===
# speaker: frau_becker
# mood: confused
# register: Sie
# kultur: -4 :: „Ich will“ klingt an der Theke zu direkt
# flag: blunt_bakery=true
# rel: frau_becker -8
# upgrade: blunt_ich_will
# vocab: wollen, haette
# english: Oh — „Ich hätte gern“ sounds much nicer, young friend! Let me check the croissants for you…
Oh — „Ich hätte gern“ klingt aber viel freundlicher! Ich schaue kurz nach den Croissants…

# speaker: thought
# register: thought
Oof — Mina literally just warned me outside! Never say „Ich will“ at a German counter — always „Ich hätte gern“ + Accusative „einen Kaffee“. Good catch, Frau Becker!

-> croissant_sold_out

=== croissant_sold_out ===
# speaker: frau_becker
# mood: neutral
# register: Sie
# xray: v2=sind;v1=Darf
# vocab: leider, gerade, die_brezel, das_broetchen
# english: Oh, the butter croissants are unfortunately just sold out! May it also be a fresh lye pretzel or a seeded roll instead?
Oh, die Buttercroissants sind leider gerade aus! Darf es auch eine frische Laugenbrezel oder ein Körnerbrötchen sein?

# speaker: thought
# register: thought
REAL GERMANY CURVEBALL! „Leider gerade aus“ = just sold out! No memorized script can save me now — time to pivot cleanly in German with „Dann nehme ich…“!

# speaker: narrator
# register: narrator
# satzbau: ep03_pivot_order
# vocab: dann, nehmen, die_brezel
# english: Pivot smoothly and order a pretzel and a coffee instead!
Bestell stattdessen höflich eine Brezel und einen Kaffee!

# speaker: frau_becker
# mood: friendly
# register: Sie
# xray: v2=ist;v1=Sagen
# vocab: laut, noch, bitte
# english: Excuse me, the espresso machine is so loud right now — please repeat your order clearly one more time!
Entschuldigung, die Kaffeemaschine ist gerade so laut — sagen Sie Ihre Bestellung noch einmal ganz deutlich!

# speaker: narrator
# register: narrator
# type: ep03_type_order
# vocab: haette, die_brezel, einen_acc
# english: Type your polite bakery order yourself — watch out for „einen Kaffee“!
Schreib deine höfliche Bestellung an Frau Becker selbst!

# speaker: frau_becker
# mood: warm
# register: Sie
# xray: v2=kommen
# vocab: warm, lecker, die_tuete
# english: Wonderful! The pretzels just came warm out of the oven — super delicious!
Wunderbar! Die Brezeln kommen gerade warm aus dem Ofen — super lecker!

# speaker: frau_becker
# mood: friendly
# register: Sie
# vocab: sonst, etwas, vielleicht, das_brot, frisch
# freeze_hint_1: „Sonst noch etwas?“ = „Anything else?“ — you can add a whole-grain loaf (€3.60) for your dorm week, or stop here (€4.20)!
# freeze_hint_2: Say „Ja, gern! Noch ein Vollkornbrot, bitte.“ OR „Nein, danke, das ist alles!“
# freeze_hint_3: „Ja, gern! Ich hätte noch gern ein frisches Vollkornbrot für die Woche.“
# english: Anything else? Maybe also a fresh whole-grain loaf for the week?
Sonst noch etwas? Vielleicht noch ein frisches Vollkornbrot für die Woche?

+ [„Ja, gern! Ich hätte noch gern ein frisches Vollkornbrot für die Woche.“ (+3,60 €)]
    ~ bought_bread = true
    ~ total_price = "7,80"
    -> bread_sliced_question
+ [„Nein, danke — das ist alles!“ (4,20 €)]
    ~ bought_bread = false
    ~ total_price = "4,20"
    -> checkout_moment

=== bread_sliced_question ===
# speaker: frau_becker
# mood: friendly
# register: Sie
# vocab: geschnitten, das_stueck, das_brot
# freeze_hint_1: Famous German bakery question! „geschnitten“ = sliced, „am Stück“ = whole unsliced loaf.
# freeze_hint_2: Do you have a big bread knife in Zimmer 204 yet? Probably not!
# freeze_hint_3: Choose „Geschnitten, bitte!“
# english: Sliced or whole loaf?
Geschnitten oder am Stück?

+ [„Geschnitten, bitte!“]
    ~ bread_sliced = true
    # speaker: frau_becker
    # mood: warm
    # register: Sie
    # kultur: +5 :: „Geschnitten, bitte!“ gemeistert
    # english: Coming right up!
    Kommt sofort!
    # speaker: narrator
    # register: narrator
    # english: The slicer hums neatly as your warm whole-grain loaf drops into a crisp paper bag.
    Die Brotschneidemaschine surrt — dein frisches Vollkornbrot landet ordentlich geschnitten in der Papiertüte.
    -> checkout_moment
+ [„Äh… am Stück, bitte!“]
    ~ bread_sliced = false
    # speaker: frau_becker
    # mood: amused
    # register: Sie
    # upgrade: whole_bread_surprise
    # english: Whole loaf it is! I hope you already have a good bread knife in your dorm!
    Am Stück, bitte schön! Ich hoffe, Sie haben im Wohnheim schon ein gutes Brotmesser!
    # speaker: thought
    # register: thought
    Wait… „am Stück“ means UNSLICED whole loaf?! And I don't even own a bread knife yet! Haha, next time definitely „Geschnitten, bitte!“
    -> checkout_moment

=== checkout_moment ===
{ bought_bread:
    # speaker: frau_becker
    # mood: friendly
    # register: Sie
    # xray: v2=macht
    # vocab: zusammen, machen, der_euro
    # english: Alright — pretzel, coffee, and whole-grain loaf: that comes to 7.80 Euros altogether, please!
    So — Brezel, Kaffee und Vollkornbrot: Das macht zusammen 7,80 Euro, bitte!
}
{ not bought_bread:
    # speaker: frau_becker
    # mood: friendly
    # register: Sie
    # xray: v2=macht
    # vocab: zusammen, machen, der_euro
    # english: Alright — pretzel and coffee: that comes to 4.20 Euros altogether, please!
    So — Brezel und Kaffee: Das macht zusammen 4,20 Euro, bitte!
}

# speaker: thought
# register: thought
Time to pay at the counter! Wait — what did that note at the bottom of the chalkboard say about paying by card under €10?! Let's open my wallet at the register.

# speaker: narrator
# register: narrator
# prop: baeckerei_kasse
# vocab: die_kasse, die_barzahlung, das_wechselgeld, der_schein
# english: You step to the bakery register to pay.
Du stehst an der Kasse der Bäckerei Becker.

-> after_checkout

=== after_checkout ===
{ tried_card:
    # speaker: frau_becker
    # mood: neutral
    # register: Sie
    # upgrade: tried_card_under_10
    # vocab: tut_leid, erst, zehn, die_barzahlung
    # english: Sorry — card payment only starts from 10 Euros! Luckily you had cash with you. Here is your change!
    Tut mir leid — Kartenzahlung erst ab zehn Euro! Zum Glück haben Sie Bargeld dabei. Hier ist Ihr Wechselgeld!
}
{ not tried_card:
    # speaker: frau_becker
    # mood: warm
    # register: Sie
    # kultur: +6 :: Direkt bar bezahlt (unter 10 €)
    # vocab: die_barzahlung, das_wechselgeld
    # english: Paying directly in cash — like a real Freiburg local! Here is your change and your warm bag!
    Direkt bar bezahlt — wie ein Profi aus Freiburg! Hier ist Ihr Wechselgeld und Ihre warme Tüte!
}

# speaker: thought
# register: thought
Got my warm pretzel, coffee, and change! Wait — Mina's golden rule before pushing open the bakery door: NEVER walk silently out of a small German shop!

# speaker: narrator
# register: narrator
# satzbau: ep03_polite_exit
# vocab: wiedersehen, der_dank, schoen
# english: Say a warm polite goodbye to Frau Becker before leaving!
Verabschiede dich höflich von Frau Becker!

# speaker: frau_becker
# mood: warm
# register: Sie
# kultur: +5 :: Höflicher Abschied in der Bäckerei
# vocab: der_appetit, wiedersehen
# english: Thank you too — enjoy your meal and see you soon!
Ihnen auch vielen Dank — guten Appetit und bis bald!

-> outside_celebration

=== outside_celebration ===
# scene: sedanstrasse_morning
# lighting: morning_gold
# speaker: mina
# mood: warm
# register: du
# phone_ping: jonas_ep3_rewe_teaser
# xray: v2=meisterst;v2=schmeckt
# vocab: schmecken, lecker, der_appetit
# english: Boom! Sold-out croissants, cash-only checkout, and you handle it all in German! Take a bite — nothing beats a warm Freiburg Laugenbrezel.
Boom! Ausverkaufte Croissants, „Nur Barzahlung“ — und du meisterst alles auf Deutsch! Probier mal: Nichts schmeckt besser als eine warme Freiburger Laugenbrezel.

# speaker: thought
# register: thought
# episode_complete: true
Warm pretzel in one hand, hot coffee in the other, cobblestones shining in the Freiburg morning sun. Yesterday I panicked at a train sign — today I survived a real German bakery rush! Oh, and Jonas just texted about REWE & Pfand bottles for tomorrow afternoon. Episode 3: done!
-> END

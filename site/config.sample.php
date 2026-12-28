<?php
// Copy this file, name the copy config.php, and fill it in.
// Keep config.php to yourself: never upload it to GitHub or send it to anyone.
return [
    // Your password for removing bad wishes. At least 12 characters.
    // Sign in by adding #keeper to the page address.
    // Set it BEFORE you share the link. While it is empty, you can't delete anything.
    'password' => '',

    // false: a new wish shows to everyone straight away.
    // true:  a new wish waits until you allow it. Turn this on if people start posting rubbish.
    'check_first' => false,

    // Optional. Your email address, to be told when there are new wishes (at most every 30 minutes).
    'tell_me_at' => '',

    // The wishes already on the tree when it opens. Edit them BEFORE the first visit.
    // Keep each wish to 80 characters. Designs: 0 Fortune, 1 Gold, 2 Blossom, 3 Goat,
    // 4 Mandarin, 5 Koi, 6 Fireworks, 7 Cloud, 8 Peony, 9 Peaches, 10 Moon, 11 Ingots,
    // 12 Bamboo, 13 Magpies, 14 Sailing, 15 Firecrackers.
    'first_wishes' => [
        ['name' => 'Your name', 'design' => 3, 'wish' => 'Good health, good friends, and more dinners together this year.'],
    ],

    // Words that are refused straight away. Add or take out any you like.
    'blocked_words' => [
        'fuck', 'fucker', 'fucking', 'fucked', 'shit', 'bullshit', 'bitch', 'bastard', 'asshole', 'cunt', 'dick', 'pussy', 'whore', 'slut', 'rape', 'porn', 'sex',
        'pukimak', 'puki', 'sial', 'celaka', 'lancau', 'lanjiao', 'kontol', 'pantat', 'butoh', 'haram jadah', 'anak haram', 'sundal', 'bodoh', 'keling',
        'sohai', 'diu', 'cibai', 'chibai', 'kanina',
        '操你', '他妈的', '傻逼', '妈逼', '屌', '鸡巴', '死全家', '去死', '王八蛋', '婊子', '贱人',
    ],

    'wishes_a_day' => 400,
    'most_wishes'  => 5000,
];

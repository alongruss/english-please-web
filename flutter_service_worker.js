'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"favicon.png": "ccc46c7912ccc7489d934690dc1c19ff",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"flutter_bootstrap.js": "8c099fb3b297c8c9d76d04629fc2321d",
"assets/NOTICES": "a726d1e40e844ce96e11e2c98fadc74c",
"assets/packages/record_web/assets/js/record.worklet.js": "6d247986689d283b7e45ccdf7214c2ff",
"assets/packages/record_web/assets/js/record.fixwebmduration.js": "1f0108ea80c8951ba702ced40cf8cdce",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/AssetManifest.bin": "71e3e907511b5395b14f8607b4793703",
"assets/assets/emoji/t-rex.webp": "56eb9142b9dbf06b01c334ae37796061",
"assets/assets/emoji/cherries.webp": "2c007609d23dd65d8b0f239ae8c76646",
"assets/assets/emoji/kite.webp": "1f3d635cc66f66be7aed09641df7c253",
"assets/assets/emoji/chair.webp": "1a2740423db089eff17f1bbe733be887",
"assets/assets/emoji/zebra.webp": "4c5f7b6a133bac464e37efefb123c380",
"assets/assets/emoji/wind_face.webp": "2b7515cc4cfc0943158e2fc14974ef16",
"assets/assets/emoji/drum.webp": "9dbaaa54e669b4c582da4900d7163736",
"assets/assets/emoji/baby_chick.webp": "d2fb61c88a32cf036a87de4637a7599a",
"assets/assets/emoji/penguin.webp": "3c1c64c4e019a52df13a88fcd1b2f319",
"assets/assets/emoji/pig_nose.webp": "d395749346bb98adad5c896d3b2be0f5",
"assets/assets/emoji/giraffe.webp": "858b12a46c76a4400fbf7810fa3e6530",
"assets/assets/emoji/koala.webp": "281d51be0a6243a0dfb4bf15a5bd74e3",
"assets/assets/emoji/backhand_index_pointing_up.webp": "eea9c11dcb0dcc1525d02dde4cdc56ed",
"assets/assets/emoji/green_circle.webp": "fdc10047fadf89cef102cf7c91409ebd",
"assets/assets/emoji/bird.webp": "b18635bdc6e51b779b2560185041451c",
"assets/assets/emoji/dumpling.webp": "2d2c331aeb3bd74a96dba4b51ba94572",
"assets/assets/emoji/comet.webp": "42318c4d9d1dc41aacbb5fc63ca7537d",
"assets/assets/emoji/bed.webp": "016106f8206a2abeb331d67cbea081ff",
"assets/assets/emoji/mobile_phone.webp": "372eb8c9bf58dca4ae9e51d5a47b1679",
"assets/assets/emoji/loudspeaker.webp": "cf834a9c3ad75a933f629fd72c60f26a",
"assets/assets/emoji/tired_face.webp": "7820eba10adcc45e162a5b63a5ebf9d8",
"assets/assets/emoji/sun_behind_cloud.webp": "57193f3325bf74691500aba2e5f8eb7c",
"assets/assets/emoji/woman_walking.webp": "711bfb059a8da98a0897dac78510f8bf",
"assets/assets/emoji/ant.webp": "1d50664b7312e7a3b9446726e75d1390",
"assets/assets/emoji/black_circle.webp": "3cb0ebf9000841ae98a3bb9b73b9b13b",
"assets/assets/emoji/carousel_horse.webp": "63521041b99a0bc89a14a70fb58d7940",
"assets/assets/emoji/toothbrush.webp": "8d819860cb9232bc78e6016deb3f1b42",
"assets/assets/emoji/person_curly_hair.webp": "d4a58404cfa0de479b09f304a6b023c3",
"assets/assets/emoji/downwards_button.webp": "e64d39532fc44a38d0d747a2465927f8",
"assets/assets/emoji/beverage_box.webp": "d53c4544fcabce320261001c6a4199e8",
"assets/assets/emoji/wolf.webp": "4525d733ca9baaa2f8ab3f8a9f116c29",
"assets/assets/emoji/biting_lip.webp": "861f25a828cdb87019d774d969c6d032",
"assets/assets/emoji/pie.webp": "5828d444d98fb7aee6d69be467ac389c",
"assets/assets/emoji/sailboat.webp": "6a72f7a3a14d70eef9cb70d4a4850602",
"assets/assets/emoji/sports_medal.webp": "e3ccd7aca088807e9bcf138dd7bd5c81",
"assets/assets/emoji/cross_mark.webp": "60ec87ff1ac25fa39c3a2c1afbe25b1f",
"assets/assets/emoji/bus.webp": "29340081dd2e11a2a69964a4d2dc7dac",
"assets/assets/emoji/mushroom.webp": "16a21769f5d010b6a405d19e9445623e",
"assets/assets/emoji/house.webp": "c67c97722a2e121663ceec81c5bd2430",
"assets/assets/emoji/beaver.webp": "0b3607369beff15512849c2e9dc3c1de",
"assets/assets/emoji/cactus.webp": "8172c7db6a235195a84574baf2ef8b66",
"assets/assets/emoji/sandwich.webp": "18648345803faedf16535e6f796e7bed",
"assets/assets/emoji/waving_hand.webp": "e1cb4f2748151bc25869ad37c816ba98",
"assets/assets/emoji/squid.webp": "e5b927ad6bf5e8cf12f4422c5decf2f2",
"assets/assets/emoji/pen.webp": "286306e58c1d8c9aec16da89e48a87af",
"assets/assets/emoji/people_hugging.webp": "4f9379bb999386f90a4ec7c81b6cdc94",
"assets/assets/emoji/snowflake.webp": "658284c88496eecda5c375e3d3f5317b",
"assets/assets/emoji/fallen_leaf.webp": "0089a1eb4e758f53f35ebc42f9258e08",
"assets/assets/emoji/thread.webp": "e560d08b37ca1b854a6eac6e2e483df9",
"assets/assets/emoji/billed_cap.webp": "985c1282b4ba5d91d98716ec33f72b47",
"assets/assets/emoji/blowfish.webp": "cf7bae33232a75f9edd553529c6aa8fb",
"assets/assets/emoji/melon.webp": "666e1baf23ca7e4909400493804a95a2",
"assets/assets/emoji/woman_dancing.webp": "4bab4e5e1dd2e161b9ae85d00095d5fe",
"assets/assets/emoji/croissant.webp": "8f9eddc0157d480fe64e59a90df9ef77",
"assets/assets/emoji/grinning_face_with_big_eyes.webp": "8e5b161d2a8b6abe8f242df7eb9b88ef",
"assets/assets/emoji/deciduous_tree.webp": "a41e115a4d60f91450c2a292f26a96d5",
"assets/assets/emoji/four_oclock.webp": "9f3bfedac91ae6f0fb3ec7c115741cd8",
"assets/assets/emoji/hot_dog.webp": "3c48426cfc7362ce3597e5258f97ac62",
"assets/assets/emoji/framed_picture.webp": "78b4f957308502e52b5dbe6f90e1594f",
"assets/assets/emoji/magnet.webp": "1dbab3a24c734f165045cd3b53038871",
"assets/assets/emoji/bathtub.webp": "6a020c8083d73a0faab10ec77b248dae",
"assets/assets/emoji/cooking.webp": "037d4c2956dd1960646fbd983f0d3b6a",
"assets/assets/emoji/socks.webp": "f7dc3cb17b233a2b9ec026acef151a9d",
"assets/assets/emoji/telescope.webp": "a8a9b8954b1e9f45399f25cbfd8a91da",
"assets/assets/emoji/snowman_without_snow.webp": "c4cc991d260d3f5fee24e57d5e849070",
"assets/assets/emoji/parrot.webp": "24d2d540221d0c4a5502449de7d39979",
"assets/assets/emoji/ice_cream.webp": "7650a0a68e49272b9d7b0db7366b9f57",
"assets/assets/emoji/yo-yo.webp": "a56899a4d6671a10571887295df1a1eb",
"assets/assets/emoji/person_in_bed.webp": "be8a93e0b3c90a780b959e62e4bbc67c",
"assets/assets/emoji/cloud_with_snow.webp": "a03b40c4c537ca81db91456244d3c5dd",
"assets/assets/emoji/basketball.webp": "d215ef160cfdedc2a02b6ecb41d27843",
"assets/assets/emoji/speaker_high_volume.webp": "18d2ef24f69ce496718515802a567982",
"assets/assets/emoji/dress.webp": "c260bf4987b9bd5e173da2af77dfda78",
"assets/assets/emoji/dashing_away.webp": "1340d2cd1c31aabf4fe43890bc33605e",
"assets/assets/emoji/sun.webp": "d3e8c9b500f631aff21046eb2011b57c",
"assets/assets/emoji/owl.webp": "db7eee8175e52180d5743f472d3d1b69",
"assets/assets/emoji/fish.webp": "3e7c4ed64b35a9b855115ef8d5abaec8",
"assets/assets/emoji/two_oclock.webp": "eedeae19ece841b212334f3191adb1e3",
"assets/assets/emoji/umbrella.webp": "76eebab21d5300e41ca9e2e611cce70b",
"assets/assets/emoji/badger.webp": "24be0dad7eef21ac6abdf07b826679f8",
"assets/assets/emoji/running_shoe.webp": "42d91fe9d53777a25d736e9ea8638333",
"assets/assets/emoji/glasses.webp": "71c22545f2c7781efa92f0e4e9f65d6b",
"assets/assets/emoji/goat.webp": "6afea4067896b1bf618b1343be06fb11",
"assets/assets/emoji/crying_face.webp": "8cf570e309470c8aaa7b2dc0ca5f02c5",
"assets/assets/emoji/coat.webp": "31a47fcee55625b16894166caa0493e8",
"assets/assets/emoji/smiling_face_with_smiling_eyes.webp": "465e3b7f0898c6bb7925988cbc2a0f55",
"assets/assets/emoji/hot_beverage.webp": "d5c7262f8e8136175e555ee11002da4a",
"assets/assets/emoji/locked.webp": "cf55c22c840512afe79141b43ff11d64",
"assets/assets/emoji/mirror.webp": "e238d3c2af9e142395cbb8d67a96d1f8",
"assets/assets/emoji/input_numbers.webp": "b4696f2dbda99844632817f440ce9527",
"assets/assets/emoji/mouth.webp": "9975c71c386409c0e01edb50d2575556",
"assets/assets/emoji/person_with_crown.webp": "8d5f3313e96afdd7fba61f10b3695ec1",
"assets/assets/emoji/circus_tent.webp": "1ed88f86b58c8077834c4e836da67a4a",
"assets/assets/emoji/thought_balloon.webp": "513969aff7080692f357a70b0590fdcc",
"assets/assets/emoji/hippopotamus.webp": "1545929228be3695f54010291358d875",
"assets/assets/emoji/camping.webp": "491ad78aa6c3af165ef26b1a1873879f",
"assets/assets/emoji/boy.webp": "236d4827bf09eb290b77556ce47964a7",
"assets/assets/emoji/fireworks.webp": "04cfc276a7444fb46ba69d03611bad17",
"assets/assets/emoji/water_wave.webp": "a85af47febcc2f706d66a7a0a6513770",
"assets/assets/emoji/chicken.webp": "954dab9e3d5c3bb39fc168a970de346e",
"assets/assets/emoji/low_battery.webp": "f3f50d35cc20d1c6f41ee3a3295f95cc",
"assets/assets/emoji/lemon.webp": "8f29e5ef105c62c0269f1462a9dae033",
"assets/assets/emoji/tractor.webp": "28f2ad1f52fe0dd5cae9030ae93c8020",
"assets/assets/emoji/kick_scooter.webp": "cb0480cfdf953663500020784520b2e3",
"assets/assets/emoji/woman_running.webp": "f7e658b90f32edfe084ef55a517a0e89",
"assets/assets/emoji/womans_hat.webp": "91959f209247f78ceb828e401c0afdf0",
"assets/assets/emoji/microscope.webp": "e1889c51fc763addc0312bd5109f30f1",
"assets/assets/emoji/woman_climbing.webp": "17ac4ba05df3c9b4282b4eb47534efad",
"assets/assets/emoji/blue_circle.webp": "54ae36050cb638965e5fec68967336af",
"assets/assets/emoji/bell.webp": "e183e285ec48ac0bf256c8130b6fd0e9",
"assets/assets/emoji/check_mark_button.webp": "05d959a0bde7e72d6b12cc8f9992f88a",
"assets/assets/emoji/nose.webp": "e17261c49c19d0bd2ee45c969aabe3f3",
"assets/assets/emoji/egg.webp": "6f6d5aa4c3dc267e5f593c247939afed",
"assets/assets/emoji/spider.webp": "38541c8c42ae5427f70b16629f67e038",
"assets/assets/emoji/door.webp": "4b173d20acf387f1917f8700328af15d",
"assets/assets/emoji/canoe.webp": "d34445b635dbf4ed52a784ea712c823b",
"assets/assets/emoji/broom.webp": "df18e0946a190e176db3048a4bfa2d6b",
"assets/assets/emoji/package.webp": "ff5f404dc2b421a9f632c95b7f20150a",
"assets/assets/emoji/compass.webp": "2f0ada543c7f3fadc9b4d43d56eb140c",
"assets/assets/emoji/peach.webp": "5779b946f2729700802b58bf2d299cfe",
"assets/assets/emoji/hot_face.webp": "5c3c9231b27c02c569d6a88bcee83a92",
"assets/assets/emoji/shushing_face.webp": "7f3eb9bdfa26a3422ca343c49076d0dd",
"assets/assets/emoji/eye.webp": "3c38951f4e3f3535ce619cdf19671bd0",
"assets/assets/emoji/kiwi_fruit.webp": "d06e525b74b59e62f1bfa2e5d1f0ad0c",
"assets/assets/emoji/man_swimming.webp": "71bd9f53206d1934af68226e13840516",
"assets/assets/emoji/dragon.webp": "8f355137e15cb8df8f0e8a18139a880d",
"assets/assets/emoji/orange_circle.webp": "2ab381be0d8c310f0cdfc78eb11111ea",
"assets/assets/emoji/ice.webp": "e91dbb384dec060aca15a4c6b03fae9c",
"assets/assets/emoji/tent.webp": "d15848d3e9b310290188ba4c6ebd41a7",
"assets/assets/emoji/sunglasses.webp": "6a160fa1b089db6c2da775c15b0e8d72",
"assets/assets/emoji/tomato.webp": "6f82ac0c5305f335fc6f249c8958c7f3",
"assets/assets/emoji/guitar.webp": "126ff0de41ae0f145ad5230adae30adc",
"assets/assets/emoji/dodo.webp": "db8f707aec4d3cb578ec180f64149501",
"assets/assets/emoji/goggles.webp": "9cb2b3b55be5bf32a6f4c0a2ed42c888",
"assets/assets/emoji/red_triangle_pointed_down.webp": "054063353e647d39b7911aadf4f903ee",
"assets/assets/emoji/books.webp": "7bd751473f34b201fb4c6d9eb91cc8db",
"assets/assets/emoji/multiply.webp": "149f19d62832db866aae63a6bc56256a",
"assets/assets/emoji/butterfly.webp": "b37ff53dacc2cb5b75472212c4d4096c",
"assets/assets/emoji/droplet.webp": "d24c4651ec912e2c7e95defe7b944cb0",
"assets/assets/emoji/glass_of_milk.webp": "f65fa1e479a99ce1e91404d8efb05862",
"assets/assets/emoji/monkey.webp": "ee43716759d7869362d2795b75a222d1",
"assets/assets/emoji/strawberry.webp": "11d0df5255e50a7e32db8702dcd08343",
"assets/assets/emoji/open_book.webp": "b6dbc44c42a62380ab324274965f6382",
"assets/assets/emoji/confetti_ball.webp": "23fdaecf86341b57709b016645c200a6",
"assets/assets/emoji/nest_with_eggs.webp": "3324cd51cf61ef34b6e5e72bac4bed5c",
"assets/assets/emoji/hibiscus.webp": "3914b986f497b772a1efffa287cdacf1",
"assets/assets/emoji/sparkles.webp": "e2a7f0cf8ca1c9ca2209a63da77be0cf",
"assets/assets/emoji/honeybee.webp": "81da8ed43a5c95de3e8bc41397f251aa",
"assets/assets/emoji/rose.webp": "4451f19f1a96f6273820f91a9071b50e",
"assets/assets/emoji/teapot.webp": "d0a6f08e257b7ff88d50725d9a798fd1",
"assets/assets/emoji/trophy.webp": "a1b6bfaecd8fd55aea4bdb284f2edc87",
"assets/assets/emoji/birthday_cake.webp": "c5a84a320a085d4f7292dcc9e3159b92",
"assets/assets/emoji/seal.webp": "0cba928cd48310d5648a7ca9e47c9f6e",
"assets/assets/emoji/balloon.webp": "a9e91ff6e2276984cb4ffa7a9661f4c9",
"assets/assets/emoji/helicopter.webp": "2cef1f9b1e69d2f9a804b540dddc999e",
"assets/assets/emoji/lollipop.webp": "9d6415689466d37fb7e105fea78f807b",
"assets/assets/emoji/anchor.webp": "26fce5d675fb2d7d8852dbdd52214148",
"assets/assets/emoji/mammoth.webp": "fd25980d7b79a5779fe6dd4d38ce26b9",
"assets/assets/emoji/round_pushpin.webp": "4ba6966c012d5b9cbce5e11327b339da",
"assets/assets/emoji/airplane.webp": "dd5574c7f492fadc521e9ad373beee5a",
"assets/assets/emoji/alien.webp": "cf2052434f80ddcdd6842516b365542b",
"assets/assets/emoji/ship.webp": "dae22043b8db47b8cacc2a10a4d8fd9f",
"assets/assets/emoji/llama.webp": "d51ced5a8f703536fa76f1b9905c4aa6",
"assets/assets/emoji/rabbit_face.webp": "5309d9d7ed0c4913dff3d52d8d54a948",
"assets/assets/emoji/polar_bear.webp": "721329d18fc15cf863fe00cc5e2ccac0",
"assets/assets/emoji/cheese_wedge.webp": "d5459080d3f03bea74f02305e1445ac6",
"assets/assets/emoji/ox.webp": "5d7e3f6ce2e6eb4933010f66c3e4af99",
"assets/assets/emoji/sloth.webp": "fb3640e9f0c058202eeb41fad4d290eb",
"assets/assets/emoji/eggplant.webp": "824d66ac53669ce815069519392bbc1e",
"assets/assets/emoji/snowman.webp": "aaa5524e487ff5a5e9947830c100f0f7",
"assets/assets/emoji/performing_arts.webp": "f84d0236b485b28fe30469f3cbff2979",
"assets/assets/emoji/globe_showing_europe-africa.webp": "ff4e05c8a421d90b4f9612857c201f11",
"assets/assets/emoji/counterclockwise_arrows_button.webp": "14385c101f491e8d716d18b18576ae70",
"assets/assets/emoji/spoon.webp": "ed52bca07af555f41b39ae0d93894709",
"assets/assets/emoji/couch_and_lamp.webp": "0cc7496942c09b5311ce7e3af7414ca1",
"assets/assets/emoji/pear.webp": "31e8dd0f13f4b3965a14327a1810a7dc",
"assets/assets/emoji/flamingo.webp": "3718705ca213614115500f8eb065fb70",
"assets/assets/emoji/jellyfish.webp": "55ae56de312ec0e54ebbb135c65951f4",
"assets/assets/emoji/unicorn.webp": "8553fab25f3e9cda3cd2018cc2153663",
"assets/assets/emoji/foot.webp": "ae20868ed000a9622e2133ca724409f5",
"assets/assets/emoji/coconut.webp": "4ad4a27f629d59ba75b599604273e45d",
"assets/assets/emoji/fire_engine.webp": "5d5ecef3d7dd33bfbd5feea8286f5bf5",
"assets/assets/emoji/carrot.webp": "f536de4642995976ad1fcafe7ba08850",
"assets/assets/emoji/girl.webp": "35a67dbd4050c9933b63df7f7623a34b",
"assets/assets/emoji/red_heart.webp": "1e41654c3b3d4e2b31c10b6500fbd48b",
"assets/assets/emoji/party_popper.webp": "b52ce4a2212224642c67899f1e8050c5",
"assets/assets/emoji/jar.webp": "bff49f239c326268704774629fc3a246",
"assets/assets/emoji/pretzel.webp": "b0693f4dd86a6065b2985ca25cfb08cb",
"assets/assets/emoji/fire.webp": "e4a70e09140db321f257e3dd7729760f",
"assets/assets/emoji/ewe.webp": "7395042cb4c65479b5b911ac5171bffe",
"assets/assets/emoji/red_question_mark.webp": "a9439bbdb67c6bc0564ee4b9378c5574",
"assets/assets/emoji/toilet.webp": "bb4eeda69e72b8f70421dfe4316701c4",
"assets/assets/emoji/bat.webp": "9b919e6f9ae9e7d631f04d4f320fbb09",
"assets/assets/emoji/man_walking.webp": "97cc6ded2a18620446d137caedbefab9",
"assets/assets/emoji/bug.webp": "e8e3a404b836f018e507b0f435d07af4",
"assets/assets/emoji/dog.webp": "1824de5f8fac255c0616efb781e9984c",
"assets/assets/emoji/desert_island.webp": "c9c1da1fb18249d83b85aed5d1a20e21",
"assets/assets/emoji/key.webp": "33e345c54f3f7b9ff0a84be8fa3dd154",
"assets/assets/emoji/gorilla.webp": "117b561b884f485296b35c15a45e0383",
"assets/assets/emoji/spouting_whale.webp": "dcfcadf12fff87abfac50784f7c7b868",
"assets/assets/emoji/fountain.webp": "5ea50b7ac60d5b42c1c26962f2799ad2",
"assets/assets/emoji/doughnut.webp": "52f8fc2dff19a0a556495615cd2f5614",
"assets/assets/emoji/popcorn.webp": "8c6f53f20e327b274780c194eb6d953f",
"assets/assets/emoji/angry_face.webp": "ccb0fbd6f13409ea310acebe1f7043be",
"assets/assets/emoji/top_hat.webp": "02b7ff6d735c0bf7aa1edbfdf5905883",
"assets/assets/emoji/crocodile.webp": "361049eb2bf637bc58946cc8eac90066",
"assets/assets/emoji/fox.webp": "236ce7bcdf676fb56f026bab3b502c5b",
"assets/assets/emoji/crescent_moon.webp": "9f73e2228a33c0b80fdbb9e2437f8717",
"assets/assets/emoji/rocket.webp": "5694a81376a70c44695042577aa3cc97",
"assets/assets/emoji/pink_heart.webp": "3df70911863670fff1b6e2b173adf4ef",
"assets/assets/emoji/chess_pawn.webp": "88430b213f2eda774e8b7483adc5845a",
"assets/assets/emoji/teddy_bear.webp": "a4ebd97947fde9bbc9303ddc798dabe1",
"assets/assets/emoji/astonished_face.webp": "ccbb2d8295984c5ac1abc7fa4638038c",
"assets/assets/emoji/red_paper_lantern.webp": "a9ce54f1539e2d0c76211cfbfff7bf3f",
"assets/assets/emoji/scarf.webp": "9f8c6a15b480cbe32240a65b4512253f",
"assets/assets/emoji/mouse_face.webp": "6a5e3911203b3608241a93fa0e8452f6",
"assets/assets/emoji/rhinoceros.webp": "c199ee2baff0ab365f98bfa5d736dff8",
"assets/assets/emoji/tiger.webp": "3580bbaf8475134e09f01115e7b99fb6",
"assets/assets/emoji/cookie.webp": "ec296e50fc0c60ab616abaccd3d8118f",
"assets/assets/emoji/avocado.webp": "a20fe8ba496ae9586dc7d965baf0d09e",
"assets/assets/emoji/kangaroo.webp": "c94f36c61fd2b90eae5ddd3011f67123",
"assets/assets/emoji/evergreen_tree.webp": "1aa318789f40a3b18bd662050bb83bd5",
"assets/assets/emoji/feather.webp": "3b5e789514800653bcc00f7b4647f64b",
"assets/assets/emoji/thumbs_up.webp": "611c265d7fabc52a4a7c0916d2e5a4a7",
"assets/assets/emoji/four_leaf_clover.webp": "43ac689c367059fc64eecedf66a8c9d0",
"assets/assets/emoji/man_dancing.webp": "9a68554d57422c22a6db4dd6637d1917",
"assets/assets/emoji/chocolate_bar.webp": "a36b077dd9d6fa1627f558ae042f9239",
"assets/assets/emoji/octopus.webp": "7e580db7c3b5434ae7b3c3d8ad96d4dc",
"assets/assets/emoji/wrapped_gift.webp": "30979d08b3b52428f2f2a230fc78790d",
"assets/assets/emoji/speedboat.webp": "4637fe591f1e86c5710a9ef26637ebe5",
"assets/assets/emoji/otter.webp": "35373931205962c60bc5cae93457b16c",
"assets/assets/emoji/wind_chime.webp": "d383ea128247ff4445aa1830ca64bac4",
"assets/assets/emoji/raised_hand.webp": "34769eb7779877918a1a2130bae449d5",
"assets/assets/emoji/taco.webp": "5f5fe8d08dd9da8f04959b49ca8c62a3",
"assets/assets/emoji/lion.webp": "d5155838c6a762359d9479977f0fd64c",
"assets/assets/emoji/floppy_disk.webp": "0afab1358e1312591def1f2994237467",
"assets/assets/emoji/graduation_cap.webp": "dcdfc3dc294222e21886e21a4a6f3ae5",
"assets/assets/emoji/broccoli.webp": "8113957e8a4dc0e59f926682b6de40ed",
"assets/assets/emoji/lobster.webp": "4fcb7bc21cdfc7668f5d9dee68f7ad3c",
"assets/assets/emoji/lizard.webp": "38ec7ad97b137066c5f78339e5652c81",
"assets/assets/emoji/world_map.webp": "41d6e4bbcd89e69c52b05e0babe3e939",
"assets/assets/emoji/horse.webp": "5d9957f1ebe5bdd20ba71c27118cf79a",
"assets/assets/emoji/mango.webp": "0856bd0ac4c999c03a19287e0e24860f",
"assets/assets/emoji/beetle.webp": "600a88b3176826875db5eb63251d6fff",
"assets/assets/emoji/snail.webp": "bf6ef83474906824099e9f2d4f7a57b6",
"assets/assets/emoji/man_climbing.webp": "e6a97b6f6afe000ce7460848f35c0f7a",
"assets/assets/emoji/candy.webp": "f969a3bdcd0a75f8561b0faa91cc2f65",
"assets/assets/emoji/yarn.webp": "69414983b1f3b74d067ffcd092f8457f",
"assets/assets/emoji/cold_face.webp": "96e744f9597332e206b1ccfcd0166177",
"assets/assets/emoji/coral.webp": "1df0fd35f9b902d6bcb4b6c1840d29da",
"assets/assets/emoji/tram.webp": "113f2e95704c456c03840838ff4690f6",
"assets/assets/emoji/eagle.webp": "222b811a132b16c4cd9d4301dca314d6",
"assets/assets/emoji/castle.webp": "de659f562c7197fa7dada282a6c8e774",
"assets/assets/emoji/bubble_tea.webp": "c5638bf77aa1232edf63b33f22ab0553",
"assets/assets/emoji/blueberries.webp": "1f7c3fd085bdb38d1c6ff74014d0d81d",
"assets/assets/emoji/sunflower.webp": "86c81e497dd5bc73bdeaebf0dc0d881d",
"assets/assets/emoji/shooting_star.webp": "9eb166d250dbabd30a9d3c649a2edcdf",
"assets/assets/emoji/lady_beetle.webp": "255528d1aa8d085fbe1b01d2db00d752",
"assets/assets/emoji/tropical_fish.webp": "161710d6d608d817d0f41bce68fc9cd0",
"assets/assets/emoji/ferris_wheel.webp": "daa539d5bd38bdef187eaa974e00b5af",
"assets/assets/emoji/red_circle.webp": "d1983abf54fd94d8b65ec6a8e5c03baf",
"assets/assets/emoji/leg.webp": "15e54705b8dd1d28fb87507e7948722a",
"assets/assets/emoji/paintbrush.webp": "fcc76d9dce2a69391c6f40f3ad5703fe",
"assets/assets/emoji/rainbow.webp": "611ee3402cbe31edb568698d5f9e51b7",
"assets/assets/emoji/spiral_shell.webp": "6792a7db960d36dcb85bdf4b78d76cdb",
"assets/assets/emoji/swan.webp": "4fb17e65375f2e45eac2d0457caa5c01",
"assets/assets/emoji/palm_tree.webp": "373fadfd80db99f39999cccff8912a03",
"assets/assets/emoji/money_bag.webp": "d4b3b2b78df061fdb6bd1649deece72b",
"assets/assets/emoji/one_oclock.webp": "037bbf3811c0f9fc555ace004993a2fe",
"assets/assets/emoji/volcano.webp": "2105304c4ea8fcdb9a1539c9a4a36a34",
"assets/assets/emoji/ghost.webp": "9908c2fbe0046b62bb528b911ff9f932",
"assets/assets/emoji/high_voltage.webp": "6c91878790c9478185f4b663b89e8e3e",
"assets/assets/emoji/artist_palette.webp": "80f02f0cd2375823b7171fd4e82251e4",
"assets/assets/emoji/bowl_with_spoon.webp": "792ebd6eeb8ebf8aba46db9eddc51ec7",
"assets/assets/emoji/cloud_with_lightning_and_rain.webp": "f5a854651fa79c74ceed8fe0447ae0ab",
"assets/assets/emoji/seedling.webp": "cd2c9c311eecde2f4739dabb9eca2535",
"assets/assets/emoji/sun_with_face.webp": "78de2cea64550a4571d9bfe0f6d63b81",
"assets/assets/emoji/nesting_dolls.webp": "95bd66fb49516d5be510c52dea14e7b0",
"assets/assets/emoji/pizza.webp": "b752cd0bbeeb469f39df2ef056ec9fdd",
"assets/assets/emoji/bell_with_slash.webp": "acbe4b933f31605cf064aca10f5efb72",
"assets/assets/emoji/bread.webp": "0ffe13886f0d7f5f59feeea6021ea8c4",
"assets/assets/emoji/taxi.webp": "1ec5ae4e2502f1555dc08e8c8526ae1f",
"assets/assets/emoji/whale.webp": "6c970ab432d66aa041dec8ebcfadf3d0",
"assets/assets/emoji/diving_mask.webp": "18b33f3dd401243ec559825b45bfda3a",
"assets/assets/emoji/hamburger.webp": "46ec4fc9c20f19ab991294f9c7c1c16e",
"assets/assets/emoji/shaved_ice.webp": "89e4ca485c075738245f84730ca4677b",
"assets/assets/emoji/upwards_button.webp": "5bf07294d6d0174d02aee66522c3d176",
"assets/assets/emoji/cat.webp": "8b95df8d4b0c4f7d062a12930cf21534",
"assets/assets/emoji/thumbs_down.webp": "98cc59a0d605e3fecbf2e6fa6f1aaaf7",
"assets/assets/emoji/pancakes.webp": "3e4ff1f256bf808b25497660d60f0407",
"assets/assets/emoji/tangerine.webp": "3141b97d7801bbe3007913e10fc17569",
"assets/assets/emoji/roller_skate.webp": "ea2174fdf5e93980773f3287b49d6be5",
"assets/assets/emoji/hamster.webp": "f0e5563ab27da7ef71416aab7a8127d8",
"assets/assets/emoji/star.webp": "9a65c4dcb8c9de30ff22f6f8fd0a54a6",
"assets/assets/emoji/tulip.webp": "b0523bf75c1f8fa19893709b4de48ebd",
"assets/assets/emoji/locomotive.webp": "2767409ac69fb2988d0ba7febad5cf0e",
"assets/assets/emoji/magic_wand.webp": "8835a4b7ec97e5d030e6705b4506551f",
"assets/assets/emoji/frog.webp": "e66d83bd163cdc5d7d48fc2c82a2ce6f",
"assets/assets/emoji/abacus.webp": "00540e771df6a2454fa817c2c8dd67bd",
"assets/assets/emoji/crown.webp": "4cd7407c4310bd12e2f62eb4d85a9f5c",
"assets/assets/emoji/banana.webp": "8f81c824c7377abe266b4610766a491e",
"assets/assets/emoji/dolphin.webp": "8a323bb85bceed3590838fd93ab78f6c",
"assets/assets/emoji/camera.webp": "0cf56f8edea68405471382bb5c2d8607",
"assets/assets/emoji/french_fries.webp": "270b53b1b8f5b2cf44425757152cad4e",
"assets/assets/emoji/pineapple.webp": "0bac1c3ac687fcd68cdba2ba30489b9f",
"assets/assets/emoji/soap.webp": "1e804904bcbd5b9cd1da51fdfd64547e",
"assets/assets/emoji/purple_circle.webp": "f90972e23ef40adab2d4f37280b5f362",
"assets/assets/emoji/cupcake.webp": "a099b8ab732e857421bfc9e95e83e563",
"assets/assets/emoji/police_car.webp": "5832c390a63e7840c4a58b45dcdffe73",
"assets/assets/emoji/school.webp": "d8c24129817d8fbd13283f888344ec5f",
"assets/assets/emoji/racing_car.webp": "ef58721136e6eb15ef87e45f7720d367",
"assets/assets/emoji/peacock.webp": "a64b08e7c5e745c7c7fcdff22145ae1d",
"assets/assets/emoji/glowing_star.webp": "9d67eada4fde185f24d672bd2c4eb0d7",
"assets/assets/emoji/leaf_fluttering_in_wind.webp": "6573d2a1ba5e75627a0739c6f4626637",
"assets/assets/emoji/grapes.webp": "bb3756953c5fc08da69efd9bb8d5e603",
"assets/assets/emoji/worm.webp": "fd8c7282fecb35a4e9ba5afe0dcf7b5f",
"assets/assets/emoji/trumpet.webp": "eb54e0e03d724ad3c9367ccfa5e77dff",
"assets/assets/emoji/rooster.webp": "0089bc6751b85f6e6677b3c900b45c24",
"assets/assets/emoji/red_apple.webp": "825872087b005d69638c4b8c18f3cc68",
"assets/assets/emoji/three_oclock.webp": "63fd92bf69a4da2a94d93040c539dc1d",
"assets/assets/emoji/honey_pot.webp": "1bbb06806efb560b15388d0c6d8178c2",
"assets/assets/emoji/ringed_planet.webp": "dabc5b356236e539a75fd90ab9817617",
"assets/assets/emoji/goal_net.webp": "9717a8255e0e0f4e5a611b58c710d9cb",
"assets/assets/emoji/five_oclock.webp": "e094e47327706e298ca2b99711495978",
"assets/assets/emoji/man_standing.webp": "3fe8640169dcb7894cb6a4510e844f76",
"assets/assets/emoji/bust_in_silhouette.webp": "7e1a9096608811fb91544cae66c6aee1",
"assets/assets/emoji/pushpin.webp": "2a5e43ce8e199d2641a65bbbbc53df1f",
"assets/assets/emoji/moai.webp": "e33769808ecd3048674657c9123ba59f",
"assets/assets/emoji/motorcycle.webp": "a2fdc09e8155b44d9ad02a1e34e042fa",
"assets/assets/emoji/bicycle.webp": "acf656e1e2f0ad90cdb323807d7c0cd3",
"assets/assets/emoji/left_arrow.webp": "7ee857837384f122016e0e516b857c6e",
"assets/assets/emoji/cloud.webp": "63be20ab2943510fa02c57eb8ee5f90a",
"assets/assets/emoji/eyes.webp": "885e4c16bd8e9f57de0a3d7ff80d2771",
"assets/assets/emoji/ribbon.webp": "a4cd9b37cf8be43c91b7f550dc888087",
"assets/assets/emoji/soft_ice_cream.webp": "4ddd7e3506bd72dd5b80c170bda7b020",
"assets/assets/emoji/waffle.webp": "6cf50266dfc7039e771852cbef62485e",
"assets/assets/emoji/shrimp.webp": "5ccee9872e1f6761d5387e66b291cfba",
"assets/assets/emoji/maple_leaf.webp": "30d476884a2d163e6599c2c657f2a6ca",
"assets/assets/emoji/sparkler.webp": "d7148e26f6d686b20cf9c6f378b09698",
"assets/assets/emoji/t-shirt.webp": "c7795bdfbcf509b73156a81afb7d2005",
"assets/assets/emoji/man_running.webp": "39206d0a7c96091afabc911e41c4d21d",
"assets/assets/emoji/battery.webp": "8d7916cdf59a6ef1dfeb0b0f8e258f0b",
"assets/assets/emoji/sunrise.webp": "e7700a5223312967472f0cdeb47dd9a7",
"assets/assets/emoji/duck.webp": "b7b8e3f275f1e79d2dfa45b1b89de59d",
"assets/assets/emoji/window.webp": "7f27c402cf1bb3ceeb44cfe6d3015d85",
"assets/assets/emoji/soccer_ball.webp": "81d924bccf055cb360a8d836640cf195",
"assets/assets/emoji/rabbit.webp": "e281106f28c09c454373cc08c9120074",
"assets/assets/emoji/night_with_stars.webp": "7c3b1880435ac83ec41f8f9e0799ad57",
"assets/assets/emoji/studio_microphone.webp": "c3e29d0a77b636b38a7a3f7bc1537ff5",
"assets/assets/emoji/plus.webp": "7f70b4fd5bc767165558e7e7072e1d47",
"assets/assets/emoji/skunk.webp": "c6204844d03963a00add4108507c008c",
"assets/assets/emoji/raccoon.webp": "f2cb98e40458b9037f3a50920be9f08f",
"assets/assets/emoji/alarm_clock.webp": "617ca50a89928f0f7c10a1b174b3fab1",
"assets/assets/emoji/puzzle_piece.webp": "6f9c6a41d18ebcd0ba4db459db2c2f86",
"assets/assets/emoji/panda.webp": "b43a8ae92a1e65c16f4ddb8454550de0",
"assets/assets/emoji/ear.webp": "10377b0601e9b187eb93e07539bacf8f",
"assets/assets/emoji/potable_water.webp": "77f9438da63cae113f7dddeb94175e6b",
"assets/assets/emoji/input_latin_letters.webp": "faa8efc5ed953075bd8a89ac42a54190",
"assets/assets/emoji/spiral_calendar.webp": "04e01fb2cd1916dc230196b358a5d24b",
"assets/assets/emoji/cow.webp": "7f1ac855b8bc6a1450e3f2c1fff21ccd",
"assets/assets/emoji/fortune_cookie.webp": "f577be77ddc8ffc530abf68ee3e0548b",
"assets/assets/emoji/ambulance.webp": "b05ca0fe789ec0e5d1955bb585ff3def",
"assets/assets/emoji/cityscape.webp": "365063d159670c770a09e49baa60aee8",
"assets/assets/emoji/skateboard.webp": "32822ab1333705279d79d892379dd9f5",
"assets/assets/emoji/crayon.webp": "61a45f28be9a8160000a2b2a72f7c849",
"assets/assets/emoji/ear_of_corn.webp": "0773c1c10029c12e62e6ae5649348391",
"assets/assets/emoji/crystal_ball.webp": "8e6910bad26789f797fb529b51eef2fa",
"assets/assets/emoji/fearful_face.webp": "6cd2a2937ebba9069a29bda57c7e0eb6",
"assets/assets/emoji/cloud_with_rain.webp": "8b74faeb0a2382fed5414570b20ac25b",
"assets/assets/emoji/hedgehog.webp": "2b435d0d9a3d1206233dd8064439646c",
"assets/assets/emoji/violin.webp": "c26fcf21a88c3329513ebbff4a327b91",
"assets/assets/emoji/gem_stone.webp": "084fa913cde41580f6fb0e3663389cb1",
"assets/assets/emoji/sauropod.webp": "6f16969e1866754b66d4a117504da39d",
"assets/assets/emoji/roller_coaster.webp": "2400147f26df7ec2a2e3d92f7eb7590d",
"assets/assets/emoji/watermelon.webp": "7f21cd311d1d19bb82cab31a291a3595",
"assets/assets/emoji/robot.webp": "716bb37434d7bd8d6096a96e397f827d",
"assets/assets/emoji/shark.webp": "6b7561469a5a24f0adb42d209eb2968d",
"assets/assets/emoji/automobile.webp": "b287ab986095c1af3e0fb2ced46fcb98",
"assets/assets/emoji/dove.webp": "773d02c411714960690c410fbc6698f4",
"assets/assets/emoji/woman_red_hair.webp": "09dfefe5305b8170e9a57eab0f8701ba",
"assets/assets/emoji/tooth.webp": "663915aa49a55516578f2187eb535c26",
"assets/assets/emoji/play_button.webp": "455af32bbe02af20ca0ba543175ac778",
"assets/assets/emoji/shield.webp": "2ffe8fcb7601b5c3b0b1d3ac6596ee99",
"assets/assets/emoji/playground_slide.webp": "c4c351213059801d5b25186fdbed3e58",
"assets/assets/emoji/woman_swimming.webp": "6f5c6fe57b2367246fc4f8312e87997e",
"assets/assets/emoji/globe_showing_americas.webp": "97ef824df5b80657ff26efdad2dd4a5f",
"assets/assets/emoji/snake.webp": "08a5ca55932f4ba0a8415914b2d708af",
"assets/assets/emoji/cherry_blossom.webp": "fc29b0b1e713c8a4088cf1768a777adb",
"assets/assets/emoji/crab.webp": "c405c914c692df6600054dc0c13cd95d",
"assets/assets/emoji/woman_standing.webp": "ffee93efbb16115c70fde44c3a47c9c4",
"assets/assets/emoji/brown_circle.webp": "0e4b8539c10832b6973bbeaa693953a8",
"assets/assets/emoji/elephant.webp": "0498629828340c1e508b33017145af4a",
"assets/assets/emoji/yellow_circle.webp": "22bcfc7c1dd0f7a0249e2b810a5cb787",
"assets/assets/emoji/wing.webp": "753cb752932affe971d115a54b3a9998",
"assets/assets/emoji/tongue.webp": "ef64096125d6ef29d23fe080f9bf11fb",
"assets/assets/emoji/flying_saucer.webp": "e64fad734ef0095bc31592d769aaeb05",
"assets/assets/emoji/hatching_chick.webp": "4ed3229a81958cec1cb97da868ec96b4",
"assets/assets/emoji/game_die.webp": "2688e04e3bb316c225654112829b97d7",
"assets/assets/emoji/turtle.webp": "606d77abbb94aac2f325331d4f3d7552",
"assets/assets/emoji/beach_with_umbrella.webp": "7d0281afa82b8ad695aedf4d8ce33e01",
"assets/assets/emoji/coin.webp": "8b5eb1ef66837d218660010a965dc95d",
"assets/assets/emoji/boar.webp": "51f1118b69da9c43bec3a2ef21ee7a58",
"assets/assets/emoji/saxophone.webp": "ff8a3c14827489804773e38ecd1a685d",
"assets/assets/emoji/pig.webp": "e7fecf42e4dc316d214a3f111ad99a85",
"assets/assets/emoji/gear.webp": "8493cda0ed94d770d857b028ccbb1995",
"assets/assets/emoji_animated/zebra.webp": "a485d9f850919630aca5635b118a410c",
"assets/assets/emoji_animated/wind_face.webp": "4e6036f9036c16e08f5109ec4b421ca1",
"assets/assets/emoji_animated/bird.webp": "6bd7faea5b27d94c0288bce15cb04449",
"assets/assets/emoji_animated/tired_face.webp": "d09f636c33439278c7fe2d20e35e0153",
"assets/assets/emoji_animated/ant.webp": "47a144b9ea39a86b98ca83264b3eccb9",
"assets/assets/emoji_animated/squid.webp": "4d9e081383b0dc2bf4681c98e1dbc830",
"assets/assets/emoji_animated/grinning_face_with_big_eyes.webp": "2e57f393ad8817774b1e0046efcfe431",
"assets/assets/emoji_animated/cloud_with_snow.webp": "5e07c910444d0ec50aabe3636627455e",
"assets/assets/emoji_animated/sun.webp": "470689a9d69e831b85b5abbbf6ec237a",
"assets/assets/emoji_animated/fish.webp": "d6fac16572bb372c73c3c001771b56b1",
"assets/assets/emoji_animated/goat.webp": "6fa23a6ee7a496869543a2be93312510",
"assets/assets/emoji_animated/crying_face.webp": "03c9be69462ad49fda24ee3190993935",
"assets/assets/emoji_animated/water_wave.webp": "71ca25f38d1e19d68a40daa94f388045",
"assets/assets/emoji_animated/chicken.webp": "31662a0a08b3570cf699c84115974e2e",
"assets/assets/emoji_animated/honeybee.webp": "9f11fd04e51ab54c56ef4e699bf23c40",
"assets/assets/emoji_animated/ship.webp": "91af578b0c6502070537b3b8673bc1fd",
"assets/assets/emoji_animated/rabbit_face.webp": "9264d7933b87bcf843e61c4d683a29af",
"assets/assets/emoji_animated/jellyfish.webp": "a8b9ccbb948d909a6a138edf4de0f934",
"assets/assets/emoji_animated/ewe.webp": "8ee7bcf579fc2a7cbfad79d337822872",
"assets/assets/emoji_animated/dog.webp": "6dffd2ad5e34a773da0da368dc53ceb7",
"assets/assets/emoji_animated/angry_face.webp": "3cfedd0a875b78ba62b3d11e25ff3761",
"assets/assets/emoji_animated/fox.webp": "4015ff0e5bcc580a029b8aa75ad23d63",
"assets/assets/emoji_animated/teddy_bear.webp": "21e8ea15c40e7ab8de76b12881a117ac",
"assets/assets/emoji_animated/astonished_face.webp": "841e47321e2dd5c9efee4128e4bca1ee",
"assets/assets/emoji_animated/mouse_face.webp": "1292eeb30f5be135cc85e383df531b1e",
"assets/assets/emoji_animated/tiger.webp": "1f6ceb31c035545f1ee1712ee7b644e3",
"assets/assets/emoji_animated/octopus.webp": "4c4dc31f9e3a1d679a78627883bf5cc4",
"assets/assets/emoji_animated/lion.webp": "5b64950e45d4d9e23ed653dff2079845",
"assets/assets/emoji_animated/horse.webp": "a0f91f88b5f690bcabcafaca4734b671",
"assets/assets/emoji_animated/snail.webp": "266189c4613d4ec0383bc1d99065611e",
"assets/assets/emoji_animated/rainbow.webp": "1a78a01bd427150a76df779d183043d3",
"assets/assets/emoji_animated/cloud_with_lightning_and_rain.webp": "f299b940d53fd4e39309ed7657f43c9a",
"assets/assets/emoji_animated/taxi.webp": "c3f03854dccd3e228fec065c73b525ae",
"assets/assets/emoji_animated/whale.webp": "f67d4a794ba337c3749851183d8c392c",
"assets/assets/emoji_animated/cat.webp": "01663ae30fd10b49b1d6841fd938d27d",
"assets/assets/emoji_animated/frog.webp": "2b1f6dd8877640888c5b4e53f8dec3e3",
"assets/assets/emoji_animated/worm.webp": "a31c7c30ceafa47f99f9e53630681efe",
"assets/assets/emoji_animated/cloud.webp": "4d476c7a99c87dd0fde057aa5f36df92",
"assets/assets/emoji_animated/duck.webp": "a714ade3f269c34c2fd788e4a02245d2",
"assets/assets/emoji_animated/panda.webp": "f9921df891e65a1347dd43b20df4f0d0",
"assets/assets/emoji_animated/cow.webp": "2c20070a160a901fc1d13ff58e68dfde",
"assets/assets/emoji_animated/fearful_face.webp": "f8389c7a8fcf57c97d9a1501220e8eb8",
"assets/assets/emoji_animated/robot.webp": "db864e918bdc8c0f8bdb86bca73ebc8b",
"assets/assets/emoji_animated/tooth.webp": "ca636e546f8a374e1cc19dbe5a5acfdc",
"assets/assets/emoji_animated/snake.webp": "d71e6db1f45b4f4f2a206d876e52aecd",
"assets/assets/emoji_animated/elephant.webp": "5be1b9cd9ff3191f16e92b59b16256d3",
"assets/assets/emoji_animated/wing.webp": "268981ef3caf110c94448e2c22162cd6",
"assets/assets/emoji_animated/tongue.webp": "2356de13bd5850a988fdf743956be794",
"assets/assets/emoji_animated/turtle.webp": "9e769fea6e5a81ca8b5eea2a39ad6eaa",
"assets/assets/emoji_animated/pig.webp": "02573074bc719e08fad837d19f7b9bd7",
"assets/assets/content/walk.json": "a3b4ec150787162cfe747a0b1b2a3eb1",
"assets/assets/content/units.json": "f73d63bafec79561b093740d2b162d90",
"assets/assets/content/rewards.json": "eb980f6424b84f7bc85f2f8b674cb268",
"assets/assets/content/steps.json": "c057754e97667a7ea259fc4f27171395",
"assets/assets/content/items.json": "093a9581e500ad30357d87bdc6df0555",
"assets/assets/content/poses.json": "6d5811f2cd3d018268f755098f708147",
"assets/assets/content/shelf.json": "e007fdc8be0b9bdc04c54e068f80fa50",
"assets/assets/content/emoji.json": "17017c9756f80cd731fa9dbabfa334e7",
"assets/assets/content/animated_emoji.json": "8ee1355d1435d0e6ce1d5ec6f71a19f8",
"assets/assets/content/skills.json": "c46734bdb847c4927f513ea025b5fc9a",
"assets/assets/licenses/kokoro-LICENSE.txt": "86d3f3a95c324c9479bd8986968f4327",
"assets/assets/licenses/fluentui-emoji-LICENSE.txt": "d4a904ca135bb7bc912156fee12726f0",
"assets/assets/licenses/nunito-OFL.txt": "1be2e7edc99bc4a3d9d56d68c48b5f39",
"assets/assets/licenses/assistant-OFL.txt": "66b7a75bf58f3fa089fd7abb26740a6e",
"assets/assets/clothes/heart_glasses.webp": "2e7b40adc5f31a1a8fd882e2819a6e3f",
"assets/assets/clothes/shell_necklace.webp": "d996f8ead8ae10730b8cb0410d0e148e",
"assets/assets/clothes/cape_front.webp": "7af0392cf5e2812e1b3e3de21b90ad93",
"assets/assets/clothes/wings.webp": "f7a335610cd6c877bf5cd0537526da8e",
"assets/assets/clothes/bunny_ears.webp": "a1f00249cff1842b8defd49f3743f849",
"assets/assets/clothes/bow_tie.webp": "d07e5e6dbf7e8ee99180795c064d05ec",
"assets/assets/clothes/headphones.webp": "e3b4f3e8d42a6ccd0ff4332a1ca5943c",
"assets/assets/clothes/fire_helmet.webp": "114c5af84d4ee06cac3beffcf6817813",
"assets/assets/clothes/wig_back.webp": "bd0c901ca87c5d62476b83595eb22fd3",
"assets/assets/clothes/lampshade.webp": "a1761d092e7208d5a4339fcb92c673d8",
"assets/assets/clothes/cone.webp": "debbae778e4a16be049b025b90eb1a2b",
"assets/assets/clothes/clown_nose.webp": "cce7d5b467fc6713233786aab558da2c",
"assets/assets/clothes/cape.webp": "0b2d2f4203de957b6535b3718d6bd81a",
"assets/assets/clothes/unicorn_horn.webp": "1ada7b077eac253e91e0897d54296cd8",
"assets/assets/clothes/tie.webp": "25374e34d519e4ac29c31d31f004f752",
"assets/assets/clothes/scarf.webp": "e56ad72a42d1c4f7f23b32381f7beae8",
"assets/assets/clothes/captain_hat.webp": "535f4376c0aae11e30bd7c2fc6ffb05e",
"assets/assets/clothes/elephant_trunk.webp": "7094fcf5936056e4827f6d053d82a043",
"assets/assets/clothes/lion_mane.webp": "a4fa56a381d6fdb47a78155c4fa81db6",
"assets/assets/clothes/flower_crown.webp": "6a60151035b8e7e734ce960bb7de10ef",
"assets/assets/clothes/wig_front.webp": "18064e04e7485470043e3910e02f18d5",
"assets/assets/clothes/moustache.webp": "5161543f164ac9e48ad327c413cf57e6",
"assets/assets/clothes/headlamp.webp": "c69a011e2f8553f37ba4008d75fbcb04",
"assets/assets/clothes/wig.webp": "17c608f7a261a67047dae0905781dfb0",
"assets/assets/clothes/pot.webp": "d1381a6dfce4e6268db60f0038952913",
"assets/assets/clothes/cape_back.webp": "d1864120d33d71628c343c04b9859acb",
"assets/assets/clothes/beard.webp": "24127604ef001247fce01f79bf5a5f76",
"assets/assets/clothes/snake.webp": "dd86f6dd32c154caad357c5a55eda94b",
"assets/assets/clothes/explorer_hat.webp": "5c921103a23c38757328519a1df1f86c",
"assets/assets/fonts/Nunito-Black.ttf": "9afc4e1b9c34464fa21f6ff45fc6a2cc",
"assets/assets/fonts/Assistant-Regular.ttf": "c23f20fe88ca7ec7c0718e420d84fdf5",
"assets/assets/fonts/Assistant-Bold.ttf": "582fe4a0badb0fd915a26b8d8e76d07d",
"assets/assets/fonts/Assistant-SemiBold.ttf": "6214ee36293b7baf780d505cfb8e2b73",
"assets/assets/fonts/Nunito-SemiBold.ttf": "7c2eae83e9b6f580bab7919b2f6aaf59",
"assets/assets/fonts/Assistant-ExtraBold.ttf": "327cc259b4f5ad1c10f145533e5a0bcc",
"assets/assets/fonts/Nunito-Bold.ttf": "c14dda06e6980a9892e0c4a0ebc337b0",
"assets/assets/fonts/Nunito-Regular.ttf": "b5df2fb7b8a2fa9e983fb52bdac8a20a",
"assets/assets/fonts/Nunito-ExtraBold.ttf": "1c9de1762e10f9cc87dd1abe7e2542d2",
"assets/assets/words/bowl_front.webp": "53a6a4325828106df12461c11e16bb1e",
"assets/assets/words/glass_front.webp": "90b94dc07543b2f0e14abba47f0341e3",
"assets/assets/words/bowl.webp": "dcb210ece0b5dd4641ed37107c2890e1",
"assets/assets/words/hot_face.webp": "55d0a4c815112e86c0c9fe6bf854c7c1",
"assets/assets/words/spoon.webp": "f0259a260c485156c9e78c3af9243025",
"assets/assets/words/ears.webp": "0f280fcc837bb1adf92d4804e92578fb",
"assets/assets/words/fire.webp": "22ea62f6600d209eea785b8a586799a1",
"assets/assets/words/juice_sip.webp": "6a6c5a10b4a11d8a0d66e3bb24979ca2",
"assets/assets/words/crying.webp": "5e3a71121db96981c0110119525f8d24",
"assets/assets/words/juice_full.webp": "85162b78b9acfc9c9efa238c7d61879f",
"assets/assets/words/cold_face.webp": "708f4cee5893823ab62f7de067a4af15",
"assets/assets/words/juice_fill.webp": "5f5cec5efb5890781a95fe76ac8775fe",
"assets/assets/words/glass_back.webp": "cc5ab36accb4274f081e76271cb9edec",
"assets/assets/words/shushing.webp": "44a07ecb1cd0e095f643ac16c4d6ac5e",
"assets/assets/steps/woman_swimming_front.webp": "1a2d4090e8912c593170e764e1d1e669",
"assets/assets/steps/woman_walking.webp": "db281682539a37175637ba3b19b98429",
"assets/assets/steps/woman_dancing.webp": "976eebfe81ec8245cce89aa4eb793cf2",
"assets/assets/steps/person_in_bed.webp": "5fb0703b77510b87e7188f58143e85e8",
"assets/assets/steps/woman_running.webp": "848bc544ea389ac5716496cbfc86bb51",
"assets/assets/steps/woman_climbing.webp": "c330322fe33c8aa1bd1595ea836d6a25",
"assets/assets/steps/man_swimming.webp": "a5bace0dae16a7d6c25731413fcf34bc",
"assets/assets/steps/man_walking.webp": "3e3714bfb5481d45be049e5b681c6d9a",
"assets/assets/steps/man_swimming_front.webp": "cd0d6a718bc68a6c74f83b585b87f045",
"assets/assets/steps/man_dancing.webp": "0e3bdf8fefd0ba26c24a7932526bbe03",
"assets/assets/steps/man_climbing.webp": "cfe0dddd8fff6ad4522bc2d883bbf40f",
"assets/assets/steps/man_running.webp": "cd7f88c2e6ec14f6105ec9f7799d89d4",
"assets/assets/steps/woman_swimming.webp": "93ad8c1301c2631d716da4d82d475c75",
"assets/assets/sfx/rest.wav": "01fcdc03fd0e0507a478511e345f5e04",
"assets/assets/sfx/combo_1.wav": "c2b0f1ede09e2d315732722d1fd8a17a",
"assets/assets/sfx/coin_0.wav": "846502bef3ad3cffdfe916a725315fd0",
"assets/assets/sfx/star_2.wav": "d1bbedf4e4e09eb061c88beb3a07ae73",
"assets/assets/sfx/jar_0.wav": "2031c7eadb23693bd7170a0e922780d0",
"assets/assets/sfx/land_3.wav": "139385deccc7ef9147db98f9a9f51b04",
"assets/assets/sfx/coin_6.wav": "e87f98d85cc1cd8e3f641acbee9cdfd0",
"assets/assets/sfx/correct_0.wav": "85c9a6b43589c930259ffbdc40b3c1f0",
"assets/assets/sfx/coin_3.wav": "4ffc44379f37a53bcaa7d023d813ecce",
"assets/assets/sfx/wrong.wav": "f7b1405827f5315ca08af3b8bf4d4d86",
"assets/assets/sfx/coin_2.wav": "dc9c6b4dba383c25328d913ff34e1d15",
"assets/assets/sfx/correct_7.wav": "7f8ed848ca283c13d073126049fa73e9",
"assets/assets/sfx/jar_7.wav": "effaa2f3d1615afb2016bad384cfca02",
"assets/assets/sfx/correct_4.wav": "1600636ac083c803c979e7e2319be721",
"assets/assets/sfx/land_0.wav": "b03e42e7c809ef6b1564ca071384bb2d",
"assets/assets/sfx/coin_5.wav": "aeaec67eefb9d81bafe301d8c3e74b57",
"assets/assets/sfx/coin_1.wav": "20256ea1debd5f533523fa6762d4a863",
"assets/assets/sfx/land_1.wav": "61d7357c23ec724bc3d30ac05a55968f",
"assets/assets/sfx/correct_6.wav": "3b0eadf6e238405b57c2284ee5afad0e",
"assets/assets/sfx/jar_4.wav": "c912f89129d7979b8d66f613975fb9dd",
"assets/assets/sfx/push_1.wav": "5d5e2bb8ba3b84211cf5a95598fde814",
"assets/assets/sfx/combo_2.wav": "1856141be529200324735e975b4466ed",
"assets/assets/sfx/push_0.wav": "084379d8379b8074679e9f1a0de5c314",
"assets/assets/sfx/combo_0.wav": "d162f92b4e64c3cc6815f06643e3f420",
"assets/assets/sfx/star_0.wav": "6a0633b1c5340932628fe83ff5d78189",
"assets/assets/sfx/step_3.wav": "2f6d7704307122d426082f37e1c9b11f",
"assets/assets/sfx/correct_3.wav": "d24f8abc732c89646e469623b282f5fb",
"assets/assets/sfx/reveal.wav": "67b3715137087cac35c32a3214b12610",
"assets/assets/sfx/step_0.wav": "9ab1d0d00260fac3043856b4c5f9fdbd",
"assets/assets/sfx/step_4.wav": "02eeca2c7fa0475376f6d77a449c3ff7",
"assets/assets/sfx/jar_6.wav": "1c576dfb4a77fa931f98ba83ad87c3db",
"assets/assets/sfx/step_2.wav": "22f776a2fd7447cbd6d8881cfe957843",
"assets/assets/sfx/correct_5.wav": "41af9f48bc2a5282a7ee3038efbad8cb",
"assets/assets/sfx/coin_4.wav": "c77bb7c49b1470dccb0583ebadebeb8d",
"assets/assets/sfx/jar_5.wav": "11fec5219259869fd67f2ff0fd59e20d",
"assets/assets/sfx/treasure.wav": "15cb52ea59d6775a9c614ed509d7042e",
"assets/assets/sfx/correct_1.wav": "c2eb8d64c1b1d526d17e7319b5a3d748",
"assets/assets/sfx/coin_7.wav": "d84f53d1b6b094fae0a3c239dd9ffe2e",
"assets/assets/sfx/jar_3.wav": "1abbb8d36d8d1b156c388fb20f2df220",
"assets/assets/sfx/locked.wav": "8da297a052845ff86faf18e6cee45e32",
"assets/assets/sfx/jar_1.wav": "7bca0af6c23c1e8e7de031e049a4b701",
"assets/assets/sfx/land_2.wav": "26eae088160df8b7c9091b80cc4e4b18",
"assets/assets/sfx/coin_8.wav": "44bae10242fa45ee069cd4f6daecf0d8",
"assets/assets/sfx/coin_9.wav": "871a33e391c6dafb3406954d4666b7de",
"assets/assets/sfx/back.wav": "fbb87af0eb48f9d439e1746ee3df73c0",
"assets/assets/sfx/correct_2.wav": "4d35ab07a3611404f6a63b805f7b8e40",
"assets/assets/sfx/jar_2.wav": "7f5f6d8e5cb590e6450a228bb45ca663",
"assets/assets/sfx/star_1.wav": "62f9fedc2c640bc09bbd9d0a396012c6",
"assets/assets/sfx/step_1.wav": "09e811ae650f0a3ee1e37e4ea72d913c",
"assets/assets/sfx/push_2.wav": "b4e84064132341a397e33a7b51ae427a",
"assets/FontManifest.json": "cf5841f1c3f777cbf40c3eff3812a07e",
"assets/fonts/MaterialIcons-Regular.otf": "361c9dea186db46f65d148638f70dbe3",
"assets/AssetManifest.bin.json": "41f84a1ba622f73a6b6ac27e27380682",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"index.html": "cb9f84fb3d8dab38e61c42303d5a0eb3",
"/": "cb9f84fb3d8dab38e61c42303d5a0eb3",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"main.dart.js": "cdf2c9bcc4b6fb5013dac0e9b1d03517",
"manifest.json": "4850b3ab989666c459469e295d7ddc5a",
"icons/Icon-512.png": "7b1fcdd7cb50016cf671e36413a9a8a9",
"icons/Icon-maskable-512.png": "d497ff6095cd3c334070130dad931a2f",
"icons/Icon-maskable-192.png": "d1d4db69caaab95574cc4b6c49aa6e75",
"icons/Icon-192.png": "78c43140daf4da3b39047f596e88c3f1",
"icons/apple-touch-icon.png": "d1d4db69caaab95574cc4b6c49aa6e75",
"version.json": "f9ee8d5675eff78634037f484437059e",
"fonts/roboto/v32/KFOmCnqEu92Fr1Me4GZLCzYlKw.woff2": "e507bd45228483ae2f864d36f26bb43e"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}

/* ---------- the lion dance ---------- */
/* A lion peeps out every few seconds. Tap it in time and it jumps out and dances, a string of firecrackers burns up to a box, and the box bursts open.
   It is a southern lion in the style danced in Malaysia, leaping between high poles 高桩.
   It is drawn over the page, so it works the same with the 3D tree and with the picture. lion.webp holds eight poses: looking out, laughing, and six for the dance */
/* the big words, as shapes, because few phones have a brush font with the traditional 發. Each is [shape, width], 600 tall for 發 and 400 for the letters */
const BIGWORDS = {
  fa: [
    'M668 359Q666 361 663 358Q660 357 658 357Q658 364 651 367Q644 371 636 373Q628 375 624 378Q624 378 623 372Q622 366 612 369Q612 374 616 375Q620 377 620 377Q612 382 607 375Q601 369 601 363Q598 362 597 363Q595 365 595 366Q593 370 589 369V362Q569 356 553 338Q536 320 523 297Q509 274 496 255L479 255Q479 258 479 263Q479 274 479 286Q479 299 485 309Q495 307 503 311Q512 315 519 320Q522 321 524 323Q526 324 528 325Q531 329 529 331Q528 333 526 334Q521 336 521 339Q496 342 478 335Q460 328 450 315Q428 288 438 239Q431 237 423 238Q415 239 406 242Q404 242 401 243Q398 243 396 244Q399 288 384 315Q369 342 345 358Q344 355 341 356Q338 357 336 355Q339 340 347 312Q355 284 355 255Q353 252 350 251Q346 250 344 247Q350 240 348 234Q347 228 345 223Q344 218 343 216Q353 217 364 217Q374 216 385 215Q395 214 404 213Q414 212 423 213Q423 205 432 204Q440 202 452 202Q452 199 450 197Q447 194 449 190Q431 170 416 147Q401 123 384 102Q367 80 343 66Q311 102 282 141Q254 180 226 220Q243 218 264 219Q285 219 304 225Q322 231 329 246Q323 250 317 251Q318 264 315 274Q312 285 307 293Q306 296 303 301Q298 309 294 317Q290 325 290 335Q282 334 274 336Q266 337 258 339Q250 341 241 343Q232 344 221 344Q217 344 216 350Q215 355 215 360Q215 366 215 367Q235 364 257 363Q280 363 299 369Q319 376 329 395Q315 408 306 423Q296 437 299 462L297 458Q294 463 294 471Q294 479 294 490Q295 500 295 511Q295 523 292 533Q289 544 282 552Q276 559 270 565Q263 571 261 581Q234 592 208 585Q181 579 162 562Q142 544 138 524Q141 525 144 526Q148 528 152 528Q164 533 178 536Q193 540 205 536Q219 532 227 521Q235 509 239 493Q245 471 246 445Q247 418 247 398Q243 398 239 400Q235 401 231 403Q217 406 203 410Q189 413 176 410Q177 417 182 419Q187 421 187 429Q172 431 162 424Q151 416 142 407Q139 404 136 402Q134 399 131 397Q133 390 140 387Q148 385 157 383Q166 382 170 381Q170 379 171 377Q174 365 176 348Q177 331 168 317Q181 318 193 317Q205 315 217 313Q225 312 235 310Q244 308 255 307Q255 306 256 303Q259 293 261 279Q263 266 260 255Q255 257 250 253Q242 262 228 262Q214 263 203 258Q182 289 158 320Q133 350 103 375Q74 399 37 412Q30 410 24 411Q19 412 14 412Q11 413 7 414Q4 415 0 414Q0 412 1 410Q3 408 5 406Q12 402 9 398Q15 393 19 390Q24 388 34 388Q33 385 30 385Q26 385 26 385Q37 374 51 365Q66 356 69 338Q73 339 73 342Q72 345 72 345Q97 323 122 292Q147 261 167 229Q163 223 159 223Q154 222 149 223Q148 223 147 223Q134 206 123 184Q112 162 102 141Q117 145 136 151Q154 156 167 167Q180 179 181 201Q188 194 191 189Q195 183 198 177Q200 177 200 180Q201 182 203 182Q212 177 216 167Q220 158 225 150Q229 141 236 139Q236 136 235 134Q233 131 234 129Q242 124 248 112Q254 100 258 87Q263 74 263 66Q255 64 250 68Q244 71 239 75Q234 80 226 84Q219 88 207 86Q194 69 180 51Q166 34 153 22Q153 18 156 17Q161 15 160 12Q177 8 195 13Q214 18 225 26Q233 24 247 22Q262 20 275 15Q289 9 293 0Q312 3 329 4Q347 5 361 13Q369 18 374 26Q379 34 379 48Q372 47 363 46Q355 46 352 54Q372 61 387 73Q402 85 416 99Q428 90 443 82Q457 75 464 63Q447 50 439 31Q439 29 445 29Q451 29 453 28Q464 37 481 41Q497 45 512 50Q523 55 532 62Q540 69 542 84Q517 91 497 105Q477 119 454 129Q465 145 479 159Q493 172 506 186Q514 183 523 180Q532 177 535 173Q540 167 537 159Q533 150 528 142Q525 136 524 134Q542 135 562 138Q581 141 596 151Q611 161 615 185Q613 185 613 187Q613 189 610 190Q606 190 606 188Q604 185 603 185Q601 185 602 190Q604 194 601 195Q591 195 579 200Q566 206 554 209Q552 209 545 209Q539 209 533 210Q528 211 527 217Q533 222 544 228Q555 234 565 240Q575 247 578 257Q586 255 592 257Q598 258 598 258Q598 261 597 263Q595 265 595 266Q603 267 614 272Q625 277 633 285Q641 293 641 301Q663 307 670 325Q678 344 668 359ZM597 575Q586 582 580 590Q574 598 558 600Q547 601 538 597Q529 594 520 589Q516 587 514 587Q513 586 510 587Q506 589 505 587Q493 578 485 564Q477 550 471 542Q463 539 459 533Q454 528 449 522Q444 517 435 516Q435 520 435 525Q434 530 433 536Q420 540 404 552Q389 563 369 572Q356 578 341 581Q326 583 309 579Q303 576 298 564Q293 553 297 541Q311 546 322 544Q334 543 343 539Q356 533 368 524Q379 515 393 510Q392 505 396 500Q401 496 406 490Q409 489 411 487Q413 485 415 482Q398 459 384 432Q370 406 347 390Q347 384 344 381Q341 378 337 375Q334 372 331 369Q328 366 331 361Q361 361 387 358Q414 355 447 350Q451 345 452 342Q484 344 510 351Q536 359 550 380Q544 385 538 385Q531 386 525 386Q520 386 516 386Q512 387 508 389Q510 408 502 429Q494 450 485 468Q482 473 481 476Q482 480 493 489Q504 497 512 501Q525 509 542 519Q559 530 574 544Q589 558 597 575ZM455 383Q417 381 389 396Q398 410 410 423Q421 436 438 443Q444 428 449 416Q455 404 455 383ZM609 361Q609 361 608 359Q607 354 609 351Q609 351 606 351Q603 350 601 347L601 356Q604 355 605 359Q606 362 609 361Z',
    674,
  ],
  a: [
    'M597 64Q612 63 619 60Q625 58 651 58H676L687 69Q710 94 691 112Q685 119 679 120Q673 120 662 116Q653 113 593 114Q532 114 532 118Q532 120 545 119Q558 117 565 121Q572 126 576 138L585 162Q590 175 587 180Q585 185 584 232Q583 279 585 321Q588 362 587 402Q587 442 585 450Q581 456 581 466Q581 476 577 481Q573 487 573 497Q573 507 557 521Q520 555 508 559Q498 561 485 558Q472 555 466 548Q443 527 443 524Q443 520 432 511Q422 503 412 499Q404 495 398 489Q392 483 392 480Q392 479 394 479Q396 479 400 480Q404 480 408 482Q424 485 446 485Q459 486 465 485Q470 483 480 476Q501 462 507 445Q513 429 512 383Q511 338 513 227L515 118L495 120L458 122Q427 124 384 146Q362 156 356 156Q350 156 333 146Q325 140 319 140Q314 140 316 134Q323 110 365 103Q387 100 400 96Q413 92 434 89Q456 86 492 80Q567 67 597 64ZM127 57Q133 49 138 54Q139 58 145 58Q153 58 169 66Q185 74 187 79Q191 87 190 90Q189 94 184 101Q176 111 172 121Q167 132 150 157Q141 170 141 172Q140 174 144 178Q150 183 155 194Q158 202 157 204Q157 207 151 216Q143 228 130 232Q117 236 99 244Q88 250 85 252Q82 255 82 260Q82 267 73 278Q64 290 59 290Q53 290 44 280Q35 269 35 262Q35 255 27 235Q18 214 16 200Q13 185 9 174Q0 134 0 119Q0 104 12 101Q20 99 28 92Q37 86 39 86Q40 86 62 74Q76 66 83 64Q90 61 102 61Q122 61 127 57ZM110 113Q110 109 104 109Q97 109 87 111Q76 114 65 119Q49 126 47 129Q44 131 45 140Q45 151 51 177Q58 202 60 202Q62 202 68 192Q74 182 79 177Q83 171 97 145Q110 118 110 113ZM345 4Q348 0 351 0Q353 0 362 5Q373 11 384 16Q391 18 393 21Q394 23 394 32Q393 52 387 50Q381 47 370 57Q358 66 343 83Q322 108 315 116Q307 123 304 127Q301 131 296 137Q292 142 294 144Q295 147 308 161Q333 189 343 222L347 236L353 225Q360 215 366 216Q371 218 375 213Q380 207 403 198Q425 188 438 187Q453 186 459 181Q464 177 467 177Q469 177 480 181Q504 191 498 208Q496 214 484 233Q472 253 472 255Q472 258 479 260Q486 261 486 267Q486 272 489 275Q493 276 492 282Q492 287 488 289Q483 291 483 295Q483 309 455 313Q440 315 421 324Q402 333 401 339Q401 343 399 351Q396 359 396 359Q388 359 374 332Q361 306 356 280Q350 256 348 254Q348 253 346 256Q345 258 342 261Q340 264 338 269Q330 285 315 301Q303 312 300 314Q297 315 287 314Q274 312 271 318Q269 321 267 321Q266 321 259 315Q248 307 245 301Q241 295 240 300Q240 302 239 309Q237 323 236 355Q236 386 234 408Q229 447 229 455Q229 464 233 469Q239 476 237 487Q235 498 232 504Q229 510 230 512Q233 515 221 519Q215 524 207 524Q198 524 196 523Q193 522 190 516L181 495Q170 467 178 438Q183 421 185 385Q189 330 192 312Q193 306 195 205Q198 129 200 112Q201 95 210 74Q219 54 272 34Q295 26 304 21Q312 17 323 15Q333 13 333 11Q333 8 338 8Q342 8 345 4ZM291 62Q291 53 268 69Q254 80 252 87Q251 90 245 112Q240 134 237 192L236 250L249 256Q260 260 263 260Q266 261 272 258Q283 253 285 239Q288 225 283 206Q280 194 276 188Q272 182 260 170Q248 157 246 154Q243 151 246 147Q251 143 251 136Q251 129 263 112Q271 100 281 83Q291 66 291 62ZM422 239Q430 225 424 225Q418 225 401 235Q390 241 389 244Q387 247 388 258Q390 271 390 273Q391 274 398 268Q404 261 412 253Q419 244 422 239Z',
    700,
  ],
  ex: [
    'M64 72Q36 54 36 40Q36 31 56 28Q77 24 112 12Q147 0 153 0Q160 0 168 7Q176 14 176 26Q176 38 158 79Q141 120 115 177Q89 234 76 270Q63 305 57 336Q52 367 52 376Q51 386 46 386Q35 386 25 354Q15 323 15 275Q15 227 28 168Q42 109 64 72ZM46 560Q27 560 13 541Q0 522 0 496Q0 468 13 450Q27 431 46 431Q65 431 79 450Q92 468 92 496Q92 522 79 541Q65 560 46 560Z',
    176,
  ],
  huat: [
    'M110 262 88 318Q84 331 80 345Q76 359 72 369Q68 380 59 386Q51 392 40 395Q30 398 18 397Q7 397 -2 393Q-22 384 -16 363Q6 269 24 213Q43 157 55 125Q67 92 81 56Q82 43 92 32Q101 22 115 15Q128 8 142 5Q156 2 167 4Q179 6 184 14Q189 22 185 37Q168 79 161 97Q154 114 149 128L136 159Q145 159 160 156Q187 150 199 152Q199 149 201 144Q214 88 230 41Q242 2 290 0Q309 0 318 9Q329 19 321 36Q279 155 261 223Q241 303 235 330Q229 358 224 363Q220 368 215 370Q210 372 205 374Q201 376 198 383H197Q193 392 180 396Q168 401 155 400Q143 399 134 391Q125 382 130 366Q134 340 145 309Q155 279 162 262Q168 245 172 230Q168 232 165 233Q161 234 156 236Q151 239 146 241Q141 243 136 245Q123 250 114 255ZM162 231Q163 231 167 230Q164 231 162 231ZM430 29V30Q430 30 430 30Q430 30 430 30V31H430L433 39Q438 52 409 122Q379 196 381 238Q386 267 430 190Q466 130 498 59Q502 49 507 39Q512 28 519 21Q534 5 555 12Q563 4 573 0Q583 -3 592 -1Q601 1 607 8Q614 14 614 25Q615 35 605 69Q594 104 585 132Q575 161 566 195Q542 275 528 345Q528 360 516 370Q503 379 488 382Q473 385 460 381Q444 376 443 358Q443 353 442 348Q443 364 420 375Q413 378 408 381Q376 390 340 376Q323 370 310 358Q297 346 292 330Q276 278 298 194Q307 158 321 124Q334 90 340 75Q346 60 349 54Q352 48 355 42Q363 27 369 21L374 16Q375 15 376 15Q377 15 378 14Q382 12 386 11L393 9H395Q409 7 418 15Q418 15 419 15L423 18L424 20L426 22Q426 22 426 22Q426 22 426 23L427 23V24Q427 24 427 24V25Q428 25 428 25V26Q428 26 428 26Q429 26 429 27Q429 27 429 27V28Q429 28 430 29ZM442 336V334Q442 335 442 338Q442 337 442 336ZM842 50Q858 58 862 74Q853 126 846 177Q838 228 831 262Q824 297 822 314Q819 331 816 348L813 358Q812 363 812 367Q811 371 810 376Q797 391 775 391Q751 391 737 379Q729 373 734 352Q737 344 737 331Q738 317 739 309V308Q725 313 714 321Q703 329 700 331Q698 333 693 334Q688 335 685 336Q676 336 673 339Q646 387 625 392Q611 396 598 394Q585 392 577 378Q562 364 584 303Q596 270 618 224Q641 178 662 144Q706 71 760 20Q769 17 779 12Q789 7 799 6Q809 6 819 9Q830 12 837 17Q854 30 842 50ZM744 171Q734 199 724 222Q715 245 708 263L744 262Q748 232 752 203Q757 174 761 145ZM731 263Q738 263 744 263V262Q738 263 733 263Q728 263 731 263ZM906 398Q867 392 882 342Q892 302 898 277Q904 252 908 236Q912 219 914 208Q917 197 920 187Q924 176 928 163Q933 149 941 127Q924 130 910 124Q890 115 893 86Q895 72 907 61Q914 55 923 48Q941 34 994 18Q1050 1 1089 2Q1100 0 1111 4Q1122 9 1129 16Q1136 24 1137 32Q1137 41 1125 48Q1120 52 1117 60Q1115 69 1112 78Q1110 88 1104 96Q1099 103 1087 105Q1081 108 1071 109Q1060 111 1056 111Q1053 112 1052 114Q1044 138 1033 173Q1021 208 1008 244Q996 281 983 314Q970 347 961 364Q953 382 946 388Q940 394 933 397Q926 399 920 399Q913 398 906 398ZM946 122Q945 122 945 122Q945 123 946 123Z',
    1079,
  ],
  ah: [
    'M255 50Q271 58 275 74Q266 126 258 177Q251 228 244 262Q237 297 235 314Q232 331 229 348L226 358Q225 363 224 367Q223 371 222 376Q209 391 187 391Q164 391 150 379Q142 373 147 352Q149 344 150 331Q151 317 152 309V308Q138 313 127 321Q116 329 113 331Q110 333 106 334Q101 335 97 336Q89 336 85 339Q59 387 37 392Q24 396 11 394Q-3 392 -11 378Q-25 364 -3 303Q9 270 31 224Q54 178 74 144Q119 71 173 20Q181 17 191 12Q202 7 212 6Q221 6 232 9Q243 12 250 17Q267 30 255 50ZM156 171Q147 199 137 222Q127 245 120 263L157 262Q161 232 165 203Q170 174 174 145ZM144 263Q150 263 157 263V262Q151 263 146 263Q141 263 144 263ZM370 262 348 318Q344 331 340 345Q336 359 332 369Q328 380 319 386Q311 392 300 395Q290 398 278 397Q267 397 258 393Q239 384 245 363Q266 269 284 213Q303 157 315 125Q328 92 341 56Q342 43 352 32Q362 22 375 15Q388 8 402 5Q417 2 428 4Q439 6 444 14Q449 22 445 37Q428 79 421 97Q414 114 409 128L396 159Q406 159 420 156Q447 150 459 152Q459 149 461 144Q474 88 490 41Q502 2 550 0Q569 0 579 9Q589 19 581 36Q539 155 521 223Q501 303 495 330Q489 358 484 363Q480 368 475 370Q470 372 466 374Q461 376 458 383H457Q453 392 441 396Q428 401 415 400Q403 399 394 391Q386 382 390 366Q394 340 405 309Q416 279 422 262Q428 245 432 230Q429 232 425 233Q422 234 417 236Q412 239 406 241Q401 243 396 245Q383 250 375 255ZM423 231Q423 231 427 230Q424 231 423 231ZM566 152 569 151 581 141Q610 122 627 129Q636 132 642 137Q647 142 650 149Q652 156 654 160Q657 164 661 171Q665 178 670 183Q682 182 693 176L701 169Q705 165 709 161Q722 153 729 154Q737 156 740 161Q743 166 743 176Q741 191 723 206Q701 230 691 235Q674 244 653 238Q648 237 643 232L632 221Q618 208 607 210Q601 215 595 221Q589 227 583 233Q569 244 561 240Q553 237 549 233Q537 227 534 217Q530 207 533 195Q539 170 566 152ZM556 160Q555 161 557 160Q559 159 562 157ZM963 30Q965 36 967 38Q969 40 970 41Q973 43 968 49Q964 57 956 68Q943 88 939 97Q920 135 910 167Q899 198 892 224Q884 249 878 269Q869 291 858 302Q853 311 838 315Q824 318 809 316Q794 314 784 306Q774 299 776 287Q782 244 792 214Q802 185 810 165Q818 146 823 130Q829 115 833 104Q838 92 845 80Q851 67 859 54Q866 41 874 30Q892 4 905 -1Q917 -6 930 -6Q943 -7 952 -4Q961 0 965 8Q969 17 963 30ZM853 378Q848 397 832 406Q816 416 798 416Q780 417 764 409Q749 402 745 386Q741 370 750 359Q759 347 771 344Q784 340 801 339Q818 338 831 341Q845 344 853 353Q860 362 853 378ZM1134 30Q1135 36 1138 38Q1140 40 1141 41Q1143 43 1139 49Q1134 57 1127 68Q1114 88 1110 97Q1091 135 1081 167Q1070 198 1063 224Q1055 249 1048 269Q1040 291 1029 302Q1023 311 1009 315Q995 318 980 316Q965 314 955 306Q944 299 947 287Q952 244 963 214Q973 185 981 165Q988 146 994 130Q999 115 1004 104Q1009 92 1015 80Q1022 67 1030 54Q1037 41 1045 30Q1063 4 1075 -1Q1088 -6 1101 -6Q1113 -7 1123 -4Q1132 0 1136 8Q1140 17 1134 30ZM1023 378Q1018 397 1002 406Q986 416 968 416Q950 417 935 409Q919 402 916 386Q912 370 921 359Q930 347 942 344Q955 340 971 339Q988 338 1002 341Q1016 344 1023 353Q1031 362 1023 378Z',
    1087,
  ],
}
const lion = (() => {
  const pop = $('lion'),
    box = $('show'),
    cv = $('showc'),
    c = cv.getContext('2d'),
    pic = new Image(),
    TAU = Math.PI * 2,
    rnd = (a, b) => a + Math.random() * (b - a),
    lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v),
    out3 = (u) => 1 - (1 - u) ** 3
  const WORDS = BIGWORDS
  /* for each pose: how much of the lion's world the picture covers, then where its back feet and front feet are */
  const FEET = [
    0,
    0,
    [2.9, [0.341, 0.821], [0.621, 0.855]],
    [3.3, [0.36, 0.782], [0.606, 0.812]],
    [3.6, [0.372, 0.874], [0.597, 0.901]],
    [3.2, [0.356, 0.838], [0.609, 0.868]],
    [2.9, [0.341, 0.821], [0.621, 0.855]],
    [3.3, [0.36, 0.812], [0.606, 0.842]],
  ]
  /* when each part starts, in seconds. The lion lands on the left poles, and hops to the middle for the big finish */
  const DANCE = 0.8,
    DROP = 2.6,
    LIT = 4,
    TALL = 5.1,
    TOP = 6.8,
    BANG = 7.4,
    MID = 8.1,
    END = still ? 6 : 13.2
  let ready = false,
    timer = 0,
    seen = 0,
    up = false,
    show = null,
    W,
    H,
    k,
    S,
    Bx,
    By,
    B,
    sx,
    len,
    U,
    cx,
    gap,
    yL,
    yR
  pic.onload = () => {
    ready = true
  }
  setTimeout(() => {
    pic.src = 'lion.webp?6'
  }, 2500)

  /* ---- peeping out ---- */
  const wait = (ms) => {
    clearTimeout(timer)
    timer = setTimeout(peep, ms)
  }
  const free = () =>
    ready &&
    world &&
    !show &&
    !document.hidden &&
    !document.querySelector('dialog[open]') &&
    $('note3d').hidden &&
    !/throwing|holding|reading|finding|epic/.test(document.body.className)
  function spot(s) {
    const w = innerWidth,
      h = innerHeight,
      taken = [
        ...document.querySelectorAll(
          '.scroll4,.head h1,#count,#hunt,#go3d,.acts .btn,.by,#music,#sound,#lang,#greetb,#hintb',
        ),
      ]
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width)
    for (let i = 0; i < 40; i++) {
      const side = Math.random() < 0.45,
        x = side ? -s * 0.26 : rnd(8, w - s - 8),
        y = rnd(10, h - s - 10)
      if (!taken.some((r) => x + s > r.left - 4 && x < r.right + 4 && y + s > r.top - 4 && y < r.bottom + 4))
        return [x, y, side]
    }
  }
  function peep() {
    if (!free()) return wait(2500)
    const s = innerHeight <= 520 ? 96 : innerWidth < 700 ? 112 : 140,
      p = spot(s)
    if (!p) return wait(4000)
    const [x, y, side] = p,
      stay = still ? 3600 : 1900
    pop.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px;background-image:url(${pic.src})`
    pop.className = 'on'
    up = true
    if (!still)
      pop.animate(
        side
          ? [
              { transform: 'translateX(-90%) rotate(-12deg)' },
              { transform: 'translateX(8%) rotate(16deg)', offset: 0.13 },
              { transform: 'rotate(10deg)', offset: 0.2 },
              { transform: 'rotate(18deg)', offset: 0.5 },
              { transform: 'rotate(10deg)', offset: 0.85 },
              { transform: 'translateX(-95%) rotate(-8deg)' },
            ]
          : [
              { transform: 'translateY(40%) scale(0)' },
              { transform: 'translateY(-6%) scale(1.14) rotate(-7deg)', offset: 0.13 },
              { transform: 'rotate(5deg)', offset: 0.22 },
              { transform: 'rotate(-6deg)', offset: 0.5 },
              { transform: 'rotate(5deg)', offset: 0.86 },
              { transform: 'translateY(40%) scale(0)' },
            ],
        { duration: stay, easing: 'ease-out', fill: 'forwards' },
      )
    if (seen++ < 2 && !$('say').classList.contains('on')) say(L('Quick, tap the lion!', '快点它！狮子来了！'), 1900)
    clearTimeout(timer)
    timer = setTimeout(() => {
      hide()
      wait(rnd(3500, 8000))
    }, stay)
  }
  function hide() {
    up = false
    pop.className = ''
    pop.getAnimations().forEach((a) => a.cancel())
  }
  const caught = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!up || show) return
    /* the rest of this tap must not reach what is behind the lion */ const eat = (q) => q.stopPropagation()
    for (const n of ['pointerup', 'click']) addEventListener(n, eat, true)
    setTimeout(() => {
      for (const n of ['pointerup', 'click']) removeEventListener(n, eat, true)
    }, 600)
    const r = pop.getBoundingClientRect()
    hide()
    play(r.left + r.width / 2, r.top + r.height / 2, r.width)
  }
  pop.addEventListener('pointerdown', caught)
  pop.addEventListener('click', caught)
  wait(9000)

  /* ---- the show ---- */
  function size() {
    W = innerWidth
    H = innerHeight
    k = Math.min(W < 700 || H <= 520 ? 2 : 1.5, devicePixelRatio || 1)
    cv.width = W * k
    cv.height = H * k
    U = Math.min((W * 0.97) / 3.25, H * 0.262, 215)
    S = U * 3
    gap = U * 0.812
    cx = W / 2
    yL = H * (H <= 520 ? 0.9 : 0.88)
    yR = yL - U * 0.26
    B = Math.min(W * 0.26, H * 0.22, 170)
    sx = Bx = cx + gap
    By = W < H ? Math.max(58, H * 0.075) : Math.max(14, H * 0.055)
    len = yR + U * 0.45 - (By + B)
    if (show) show.art = null
  }
  /* one firecracker, drawn once */
  const stick = document.createElement('canvas')
  {
    stick.width = 26
    stick.height = 72
    const g = stick.getContext('2d'),
      m = g.createLinearGradient(0, 0, 26, 0)
    m.addColorStop(0, '#8f1409')
    m.addColorStop(0.35, '#ff4a33')
    m.addColorStop(0.6, '#e02a18')
    m.addColorStop(1, '#7c0f07')
    g.fillStyle = m
    g.beginPath()
    g.roundRect(2, 6, 22, 64, 4)
    g.fill()
    g.fillStyle = '#ffce58'
    g.fillRect(2, 12, 22, 6)
    g.fillRect(2, 58, 22, 6)
  }
  let bits = [],
    puffs = [],
    glow = []
  const paper = (x, y, n, v, cols) => {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, TAU),
        p = rnd(0.2, 1) * v
      bits.push({
        x,
        y,
        vx: Math.cos(a) * p,
        vy: Math.sin(a) * p - v * 0.35,
        a: rnd(0, 6),
        w: rnd(-9, 9),
        s: rnd(3, 7),
        t: 0,
        d: rnd(1.1, 2.4),
        c: cols[(Math.random() * cols.length) | 0],
        coin: v > 400 && Math.random() < 0.3,
      })
    }
  }
  const RED = ['#ff3b26', '#d8230f', '#ff6a4a', '#ffd35c'],
    GOLD = ['#ffd35c', '#ffe9a6', '#ff3b26', '#f4a91f', '#d8230f']
  /* the words, drawn once with a gold face and a dark red edge */
  function words() {
    const zh = lang === 'zh',
      G = WORDS,
      tall = !zh && W < H * 0.95,
      row = zh
        ? [
            [G.fa, 0, 0],
            [G.a, G.fa[1] + 16, 34],
            [G.ex, G.fa[1] + G.a[1] + 34, 30],
          ]
        : tall
          ? [
              [G.huat, 0, 0],
              [G.ah, 0, 470],
            ]
          : [
              [G.huat, 0, 0],
              [G.ah, G.huat[1] + 130, 0],
            ]
    const w = Math.max(...row.map((r) => r[1] + r[0][1])),
      h = zh ? 630 : tall ? 890 : 430,
      q = Math.min(
        (W * 0.93) / (w + (zh ? 130 : 190)),
        (H * (tall ? 0.4 : W < H ? 0.36 : zh ? 0.36 : 0.31)) / (h + 60),
      ),
      pad = 70,
      lean = zh ? 0 : 70,
      v = document.createElement('canvas')
    v.width = (w + pad * 2 + lean) * q * k
    v.height = (h + pad * 2) * q * k
    const g = v.getContext('2d')
    g.scale(q * k, q * k)
    g.translate(pad, pad)
    g.lineJoin = 'round'
    const fill = g.createLinearGradient(0, 0, 0, h)
    fill.addColorStop(0, '#ffe894')
    fill.addColorStop(0.4, '#ffc832')
    fill.addColorStop(0.66, '#ee8f0c')
    fill.addColorStop(1, '#ffcf4a')
    for (const [line, col, dy] of [
      [96, '#5a0a06', 16],
      [84, '#b3190c', 0],
      [26, '#fff3c4', 0],
      [0, fill, 0],
    ])
      for (const [[d], x, y] of row) {
        g.save()
        g.translate(x, y + dy)
        const p = new Path2D(d)
        if (line) {
          g.lineWidth = line
          g.strokeStyle = col
          g.stroke(p)
        }
        g.fillStyle = col
        g.fill(p)
        g.restore()
      }
    return { v, w: v.width / k, h: v.height / k }
  }
  /* stand pose i with its back feet on one point and its front feet on another. u: pixels for one unit of the lion's world */
  function pose(i, b, f, u, turn = 1, sq = 1) {
    const [fit, p, q] = FEET[i],
      n = pic.width / 4,
      z = fit * u,
      tall = i === 4,
      m = tall ? p : [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
      X = tall ? b[0] : (b[0] + f[0]) / 2,
      Y = tall ? b[1] : (b[1] + f[1]) / 2,
      left = f[0] < b[0],
      a = tall ? 0 : Math.atan2(f[1] - b[1], Math.abs(f[0] - b[0])) - Math.atan2(q[1] - p[1], q[0] - p[0])
    c.save()
    c.translate(X, Y)
    c.scale((left ? -1 : 1) * turn, sq)
    c.rotate(a)
    c.drawImage(pic, (i % 4) * n, Math.floor(i / 4) * n, n, n, -m[0] * z, -m[1] * z, z, z)
    c.restore()
  }
  /* a competition pole: a steel post wrapped red and gold with a round platform */
  function post(x, y) {
    const w = U * 0.085,
      h = H - y + 60,
      g = c.createLinearGradient(x - w, 0, x + w, 0)
    g.addColorStop(0, '#6e0f08')
    g.addColorStop(0.4, '#f0412c')
    g.addColorStop(1, '#7a1109')
    c.fillStyle = g
    c.fillRect(x - w, y, w * 2, h)
    c.fillStyle = '#ffc93f'
    for (let k = 1; k < 9; k++) c.fillRect(x - w, y + k * U * 0.36, w * 2, U * 0.05)
    c.fillStyle = '#8a1208'
    c.beginPath()
    c.ellipse(x, y + U * 0.075, U * 0.27, U * 0.085, 0, 0, TAU)
    c.fill()
    c.fillStyle = '#d8230f'
    c.fillRect(x - U * 0.27, y + U * 0.01, U * 0.54, U * 0.065)
    c.fillStyle = '#ffc93f'
    c.beginPath()
    c.ellipse(x, y + U * 0.01, U * 0.27, U * 0.085, 0, 0, TAU)
    c.fill()
    c.fillStyle = '#c9200f'
    c.beginPath()
    c.ellipse(x, y + U * 0.008, U * 0.215, U * 0.062, 0, 0, TAU)
    c.fill()
  }
  function brace(a, b, y) {
    c.strokeStyle = '#d9a441'
    c.lineWidth = Math.max(2, U * 0.035)
    c.beginPath()
    c.moveTo(a, y)
    c.lineTo(b, y)
    c.moveTo(a, y + U * 0.55)
    c.lineTo(b, y)
    c.moveTo(a, y)
    c.lineTo(b, y + U * 0.55)
    c.stroke()
  }
  const ropeX = (u, t) => sx + Math.sin(t * 2.1 + u * 2.6) * 7 * u
  /* with the 3D tree the dance is filmed in the scene (dance.js). Without it, it is drawn here */
  let film = false
  function play(x, y, s = 110) {
    if (show || film || !world) return
    if (world.wushi && !still) {
      film = true
      hide()
      clearTimeout(timer)
      world
        .wushi(() => {
          film = false
          wait(14000)
        })
        .catch((e) => {
          console.warn(e)
          document.body.classList.remove('epic')
        })
        .then((ok) => {
          if (ok === false || ok === undefined) {
            film = false
            stage2(x, y, s)
          }
        })
      return
    }
    stage2(x, y, s)
  }
  function stage2(x, y, s) {
    if (show || !ready) return
    hide()
    clearTimeout(timer)
    show = {
      t: still ? BANG - 0.05 : 0,
      x,
      y,
      s,
      beat: -1,
      pop: 0,
      shake: 0,
      last: performance.now(),
      end: still ? BANG + END : END,
    }
    bits = []
    puffs = []
    glow = []
    size()
    $('say').classList.remove('on')
    document.body.classList.add('dancing')
    box.setAttribute('aria-hidden', 'false')
    $('showt').textContent = L('A lion dances. The firecrackers go off. Huat ah!', '舞狮来了，鞭炮响了，發啊！')
    sfx.gong()
    requestAnimationFrame(loop)
  }
  function stop() {
    if (!show) return
    show = null
    document.body.classList.remove('dancing')
    box.setAttribute('aria-hidden', 'true')
    $('showt').textContent = ''
    setTimeout(() => {
      if (!show) c.clearRect(0, 0, cv.width, cv.height)
    }, 450)
    wait(14000)
  }
  function loop(now) {
    if (!show) return
    requestAnimationFrame(loop)
    const dt = Math.min(0.1, (now - show.last) / 1000)
    show.last = now
    if (document.hidden) return
    draw(show, dt)
  }
  function draw(o, dt) {
    const was = o.t,
      t = (o.t += dt),
      hit = (a) => was < a && t >= a
    if (t >= o.end) return stop()
    const bt = 0.27,
      beat = Math.floor((t - DANCE) / bt),
      u = ((t - DANCE) / bt) % 1
    o.shake *= Math.exp(-dt * 4)
    /* drum and cymbals keep time with the steps */
    if (beat !== o.beat && beat >= 0 && t < o.end - 1.2) {
      o.beat = beat
      const b = beat % 8
      if (b !== 6) sfx.drum(b === 0 || b === 3 ? 1 : 0.6)
      if (b === 2 || b === 5 || b === 7) sfx.cymbal(0.6)
    }
    if (!still && hit(DROP)) sfx.whoosh()
    c.setTransform(k, 0, 0, k, 0, 0)
    c.clearRect(0, 0, W, H)
    if (o.shake > 0.2) c.translate(rnd(-1, 1) * o.shake, rnd(-1, 1) * o.shake)
    const rope = still ? 0 : lim((t - DROP) / 0.9),
      burn = lim((t - LIT) / (TOP - LIT)),
      open = t >= BANG
    /* rays behind the words */
    if (open && !still) {
      const q = lim((t - BANG) / 0.5),
        cx = W / 2,
        cy = H * 0.33
      c.save()
      c.translate(cx, cy)
      c.rotate(t * 0.18)
      c.globalAlpha = 0.34 * q * lim((o.end - t) / 0.8)
      const R = Math.hypot(W, H) * 0.75,
        g = c.createRadialGradient(0, 0, 0, 0, 0, R)
      g.addColorStop(0, '#ffe08a')
      g.addColorStop(0.5, '#ff9a2e80')
      g.addColorStop(1, '#ff5a1800')
      c.fillStyle = g
      c.beginPath()
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * TAU
        c.moveTo(0, 0)
        c.arc(0, 0, R, a, a + TAU / 28)
      }
      c.fill()
      c.restore()
    }
    /* the string of firecrackers, burning from the bottom up */
    if (rope > 0 && !open) {
      const n = Math.round(len / 11),
        down = out3(rope) * (1 + Math.sin(rope * Math.PI) * 0.05),
        top = By + B - 4,
        s = Math.max(0.42, Math.min(0.75, S / 540)),
        left = 1 - burn
      c.strokeStyle = '#ffcf5e'
      c.lineWidth = 2.5
      c.beginPath()
      for (let i = 0; i <= 20; i++) {
        const v = (i / 20) * left
        c[i ? 'lineTo' : 'moveTo'](ropeX(v, t), top + v * len * down)
      }
      c.stroke()
      for (let i = 0; i < n; i++) {
        const v = (i + 0.5) / n
        if (v > left) break
        const x = ropeX(v, t),
          y = top + v * len * down
        for (const d of [-1, 1]) {
          c.save()
          c.translate(x, y)
          c.rotate(d * (-0.62 + Math.sin(t * 5 + i) * 0.05))
          c.drawImage(stick, -13 * s, 0, 26 * s, 72 * s)
          c.restore()
        }
      }
      if (t > LIT && burn < 1) {
        const x = ropeX(left, t),
          y = top + left * len
        o.pop -= dt
        while (o.pop < 0) {
          o.pop += 0.045
          sfx.cracker(rnd(0.4, 1))
          const a = x + rnd(-26, 26),
            b = y + rnd(-20, 24)
          glow.push({ x: a, y: b, r: rnd(16, 44), t: 0, d: 0.13 })
          paper(a, b, 4, 170, RED)
          if (Math.random() < 0.45) puffs.push({ x: a, y: b, r: rnd(8, 16), t: 0, d: rnd(0.7, 1.3) })
        }
        glow.push({ x, y, r: 46, t: 0, d: 0.06 })
      }
    }
    /* the box */
    const bx = still || t < DROP - 0.5 ? 0 : lim((t - DROP + 0.5) / 0.45)
    if (bx > 0 && !open) {
      const near = lim((t - TOP) / (BANG - TOP)),
        j = near * 7 + (t > LIT ? 0.8 : 0),
        yy = By - (1 - out3(bx)) * (B + By + 20)
      c.save()
      c.translate(Bx + rnd(-j, j), yy + B / 2 + rnd(-j, j))
      const q = 1 + near * 0.16
      c.scale(q, q)
      crate(0, near)
      c.restore()
      if (near > 0) glow.push({ x: Bx, y: By + B / 2, r: B * (0.6 + near * 0.9), t: 0, d: 0.05 })
    }
    if (hit(BANG)) {
      sfx.thunder()
      sfx.gong()
      ;[0.12, 0.3, 0.55].forEach((d) => sfx.cymbal(1, d))
      world?.party(still ? 2 : 8)
      if (!still) {
        o.shake = 16
        paper(Bx, By + B / 2, W < 700 ? 120 : 190, Math.min(900, H * 0.95), GOLD)
      }
    }
    if (open && !still) {
      const q = t - BANG
      if (q < 1.4)
        for (const d of [-1, 1]) {
          c.save()
          c.translate(Bx + d * q * W * 0.42, By + B / 2 - q * 160 + q * q * 620)
          c.rotate(d * q * 5)
          crate(d, 1)
          c.restore()
        }
      if (q < 3.2 && Math.random() < dt * 26)
        bits.push({
          x: rnd(0, W),
          y: -12,
          vx: rnd(-30, 30),
          vy: rnd(60, 150),
          a: rnd(0, 6),
          w: rnd(-8, 8),
          s: rnd(4, 8),
          t: 0,
          d: 3.4,
          c: GOLD[(Math.random() * 5) | 0],
          coin: Math.random() < 0.35,
        })
    }
    const bye = lim((t - (o.end - 0.6)) / 0.6)
    /* huat! */
    if (open) {
      const a = o.art || (o.art = words()),
        q = t - BANG,
        e = still ? 1 : lim(q / 0.42),
        z = still
          ? 1
          : e < 1
            ? 1.12 * out3(e)
            : 1 + 0.12 * Math.exp(-(q - 0.42) * 6) * Math.cos((q - 0.42) * 16) + Math.sin(q * 2.4) * 0.012,
        cy = W < H ? H * 0.31 : H * 0.205,
        X = W / 2 + (Bx - W / 2) * (1 - e),
        Y = cy + (By + B / 2 - cy) * (1 - e)
      c.save()
      c.globalAlpha = 1 - bye
      c.translate(X, Y)
      c.rotate(still ? 0 : -0.035 + Math.sin(q * 1.7) * 0.012)
      c.scale(z, z)
      c.drawImage(a.v, -a.w / 2, -a.h / 2, a.w, a.h)
      c.restore()
    }
    /* the poles, then the lion on them */
    const sink = (still ? 0 : 1 - out3(lim(t / 0.55)) + bye * bye) * (H - yR + U * 2.6),
      px = [-1.5, -0.5, 0.5, 1.5].map((n) => cx + n * gap),
      py = [yL, yL, yR, yR]
    for (const n of [0, 2]) brace(px[n], px[n + 1], py[n] + U * 0.42 + Math.min(sink, H))
    px.forEach((x, n) => post(x, py[n] + Math.min(sink, H)))
    const on = (n) => [px[n], py[n]],
      Lr = [on(0), on(1)],
      C = [on(1), on(2)],
      lerp = (a, b, e) => a.map((p, n) => [p[0] + (b[n][0] - p[0]) * e, p[1] + (b[n][1] - p[1]) * e]),
      soft = (q) => q * q * (3 - 2 * q),
      fly = (a, b, q, up) => {
        const l = lerp(a, b, soft(q)),
          h = Math.sin(q * Math.PI) * up
        return l.map((p) => [p[0], p[1] - h])
      }
    let i = 2,
      at = C,
      z = U,
      turn = 1,
      sq = 1
    const hop = Math.sin(u * Math.PI),
      land = 1 - 0.08 * Math.exp(-u * 7)
    if (still) i = 2
    else if (t < DANCE) {
      const q = lim(t / DANCE),
        z0 = (o.s * 1.1) / 3,
        st = [
          [o.x - z0 * 0.55, o.y + o.s * 0.5],
          [o.x + z0 * 0.55, o.y + o.s * 0.5],
        ]
      z = z0 + (U - z0) * soft(q)
      at = fly(st, Lr, q, H * 0.1)
      i = 5
    } else if (t >= BANG && t < MID) {
      at = fly(Lr, C, (t - BANG) / (MID - BANG), U * 0.5)
      i = 5
    } else {
      const b = ((beat % 16) + 16) % 16
      sq = 1 - 0.05 * Math.exp(-(((t - DANCE) / bt) % 3) * 3)
      at = t < BANG ? Lr : C
      i = [2, 6, 2, 3, 3, 7, 2, 6][Math.floor(Math.max(0, beat) / 3) % 8]
      if (t > LIT - 0.55 && t < LIT + 0.3) {
        i = 7
      } else if ((t >= TALL && t < BANG) || (W < H && t > MID + 1.6 && t < MID + 3.3)) {
        i = 4
        sq = 1 - 0.05 * Math.exp(-u * 7)
      }
      /* front feet tap, back feet stay */
      if (i !== 4) at = [at[0], [at[1][0], at[1][1] - hop * U * (i === 6 || i === 7 ? 0.03 : 0)]]
    }
    pose(i, ...at.map((p) => [p[0], p[1] + sink]), z, turn, sq)
    /* smoke, scraps and light */
    puffs = puffs.filter((p) => {
      p.t += dt
      const q = p.t / p.d
      if (q >= 1) return false
      p.y -= 26 * dt
      c.globalAlpha = 0.2 * (1 - q)
      c.fillStyle = '#e9dccb'
      c.beginPath()
      c.arc(p.x, p.y, p.r * (1 + q * 2.4), 0, TAU)
      c.fill()
      return true
    })
    bits = bits.filter((p) => {
      p.t += dt
      if (p.t > p.d || p.y > H + 20) return false
      const f = Math.exp(-dt * 1.5)
      p.vx *= f
      p.vy = p.vy * f + 420 * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.a += p.w * dt
      c.globalAlpha = lim((p.d - p.t) * 2)
      c.fillStyle = p.c
      c.save()
      c.translate(p.x, p.y)
      c.rotate(p.a)
      if (p.coin) {
        c.scale(Math.cos(p.a * 1.7), 1)
        c.fillStyle = '#f4a91f'
        c.beginPath()
        c.arc(0, 0, p.s * 1.5, 0, TAU)
        c.fill()
        c.fillStyle = '#ffe28a'
        c.beginPath()
        c.arc(0, 0, p.s * 1.1, 0, TAU)
        c.fill()
        c.fillStyle = '#b8700c'
        c.fillRect(-p.s * 0.35, -p.s * 0.35, p.s * 0.7, p.s * 0.7)
      } else c.fillRect(-p.s / 2, -p.s * 0.8, p.s, p.s * 1.6 * Math.abs(Math.cos(p.a)))
      c.restore()
      return true
    })
    c.globalCompositeOperation = 'lighter'
    glow = glow.filter((p) => {
      const q = p.t / p.d
      p.t += dt
      if (q >= 1) return false
      const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
      g.addColorStop(0, '#fff7d8')
      g.addColorStop(0.35, '#ffb53c')
      g.addColorStop(1, '#ff4a1000')
      c.globalAlpha = 1 - q
      c.fillStyle = g
      c.beginPath()
      c.arc(p.x, p.y, p.r, 0, TAU)
      c.fill()
      return true
    })
    c.globalCompositeOperation = 'source-over'
    c.globalAlpha = 1
    if (open && !still && t - BANG < 0.5) {
      const q = t - BANG
      c.setTransform(k, 0, 0, k, 0, 0)
      c.globalAlpha = (1 - q / 0.5) ** 2 * 0.85
      c.fillStyle = '#fff3cf'
      c.fillRect(0, 0, W, H)
      c.globalAlpha = 1
    }
  }
  /* a lacquer box with 福 on it. side 0 is the whole box, -1 and 1 are its halves flying apart */
  function crate(side, hot) {
    const b = B / 2,
      r = B * 0.07
    c.save()
    if (side) {
      c.beginPath()
      c.rect(side < 0 ? -b * 1.2 : 0, -b * 1.2, b * 1.2, b * 2.4)
      c.clip()
    }
    const g = c.createLinearGradient(-b, -b, b, b)
    g.addColorStop(0, '#f2412c')
    g.addColorStop(0.55, '#c9200f')
    g.addColorStop(1, '#8a1208')
    c.fillStyle = g
    c.beginPath()
    c.roundRect(-b * 0.9, -b * 0.62, b * 1.8, b * 1.56, r)
    c.fill()
    c.strokeStyle = '#ffce58'
    c.lineWidth = B * 0.03
    c.stroke()
    c.fillStyle = '#e23420'
    c.beginPath()
    c.roundRect(-b, -b * 0.96, b * 2, b * 0.42, r)
    c.fill()
    c.stroke()
    if (hot) {
      c.globalAlpha = hot
      c.fillStyle = '#fff2b8'
      c.fillRect(-b * 0.88, -b * 0.55, b * 1.76, B * 0.03 + hot * 3)
      c.globalAlpha = 1
    }
    c.save()
    c.translate(0, b * 0.2)
    c.rotate(Math.PI / 4)
    c.fillStyle = '#ffd35c'
    c.fillRect(-b * 0.42, -b * 0.42, b * 0.84, b * 0.84)
    c.restore()
    c.fillStyle = '#b3190c'
    c.font = `${B * 0.36}px "Ma Shan Zheng","Kaiti SC",STKaiti,serif`
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText('福', 0, b * 0.22)
    c.restore()
  }
  $('sskip').onclick = (e) => {
    e.stopPropagation()
    stop()
  }
  box.addEventListener('click', () => {
    if (show && show.t > BANG + 1.4) stop()
  })
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') stop()
  })
  addEventListener('resize', () => {
    if (show) size()
    else if (up) hide()
  })
  return {
    play: () => {
      if (!ready) {
        pic.src = 'lion.webp?6'
        let n = 0
        const w = setInterval(() => {
          if (ready || ++n > 40) {
            clearInterval(w)
            lion.play()
          }
        }, 150)
        return n
      }
      play(innerWidth / 2, innerHeight * 0.6)
    },
    stop,
    peep,
    get state() {
      return { ready, up, t: show?.t }
    },
    /* for tests */ at(v) {
      if (show) {
        show.t = v
        show.last = performance.now()
      }
    },
  }
})()

/* ---------- hints: what is hidden on this page ---------- */
function tipWords() {
  const all = found.size === 12,
    flat = !!world?.flat
  $('tcount').textContent = L(`You have found ${found.size} of 12.`, `已找到 ${found.size}/12。`)
  $('thint').hidden = all
  $('treset').hidden = !found.size
  $('treset').dataset.sure = ''
  $('treset').textContent = L('Start again', '重新开始')
  $('tnianb').hidden = !all || flat || !world
  $('tnian').textContent = flat
    ? L('You need the 3D tree for this one.', '这个要在 3D 版才看得到。')
    : all
      ? L('All 12 found, so you can play it any time.', '十二生肖到齐了，随时都可以看！')
      : L(`${12 - found.size} more animals to go.`, `还差 ${12 - found.size} 只生肖。`)
}
$('hintb').onclick = () => {
  tipWords()
  $('tips').showModal()
}
$('tclose').onclick = () => $('tips').close()
$('tlion').onclick = () => {
  $('tips').close()
  lion.play()
}
/* forget the animals found on this device, for the next person or the next demo. Wishes are not touched */
$('treset').onclick = (e) => {
  const b = e.currentTarget
  if (!b.dataset.sure) {
    b.dataset.sure = 1
    b.textContent = L('Sure? Tap again', '确定？再点一次')
    return
  }
  mem.set('river-found', [])
  location.reload()
}
$('tnianb').onclick = () => {
  $('tips').close()
  world?.secret?.()
}
$('tfire').onclick = () => {
  $('tips').close()
  world?.party(5)
}
$('thint').onclick = () => {
  $('tips').close()
  $('hunt').click()
}
$('tips').addEventListener('click', (e) => {
  if (e.target === $('tips')) $('tips').close()
})

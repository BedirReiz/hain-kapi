var o={name:{tr:"Isınma Turu",en:"Warm-up Lap"},levels:[`Kolay Görünüyor | Looks Easy
s 2,12
d 26,12
a block 13,13 3x4
@ x>11.4: a drop`,`Bir Adım Sonra | One Step Later
s 2,12
d 26,12
a block 9,13 3x4
b ^ 15,12 2 hid
@ x>7.6: a drop
@ x>12.2: b pop`,`Geri Dönüş Yok | No Way Back
s 27,12
d 2,12
a block 22,13 3x4
b block 19,13 3x4
c block 16,13 3x4
e block 13,13 3x4
f block 10,13 3x4
g block 7,13 3x4
h ^ 12,12 1 hid
@ x<24: wait 24; collapse a+b+c+e+f+g 24
@ x<15: h pop`,`Güvenli Bölge | Safe Zone
s 2,12
d 26,12
pit 9 3
pit 15 3
b block 12,13 3x4
q sign 13,10 icon safe
@ on:b: wait 14; b drop`,`Tavana Bakma | Don't Look Up
room 1,8 28x5
s 2,12
d 26,12
a v 9,8 2
b v 16,8 3
c ^ 21,12 2 hid
@ x>7.6: a slam 0,7 24
@ x>14: b slam 0,7 20
@ x>18.8: c pop`,`Kestirme Yol | Shortcut
room 1,2 28x11
s 2,12
d 26,4
fill 6,11 3x2
g ghost 11,9 3x1
h ghost 16,7 3x1
fill 1,9 3x1
fill 6,7 3x1
fill 11,6 3x1
c block 16,5 3x1
fill 21,5 8x1
^ 9,12 20
q sign 9,9 icon right
@ on:c: wait 16; c drop`,`Sabırsızlar İçin | For the Impatient
room 1,10 28x3
s 2,12
d 26,12
a ^ 7,12 3 hid
b ^ 11,12 4 hid
c ^ 16,12 4 hid
e ^ 21,12 3 hid
@ x>5: a pop; wait 35; a in; b pop; wait 45; b in; c pop; wait 45; c in; e pop; wait 45; e in`,`Kapı Eşiği | The Doorstep
room 1,10 28x3
s 2,12
d 26,12
a block 22,13 3x4
b v 21,10 4 hid
c ^ 11,12 2 hid
@ x>9: c pop
@ x>20.4: a drop; b pop`,`Çift Kat | Double Decker
room 1,3 28x4
room 1,9 28x4
cut 26,7 2x2
s 2,6
d 2,12
a block 13,7 3x2
^ 13,12 3
b ^ 21,12 2 hid
@ x>11.4&y<7: a drop
@ x<24.5&y>9: b pop`,`Küçük Bir Sürpriz | A Small Surprise
s 2,12
d 26,12
a block 8,13 3x4
b block 18,13 3x4
c ^ 13,12 2 hid
@ x>16.4: b drop
@ near:door:3: door mv -24,0 60; a drop
@ x<15.6&fired:2: c pop`]};var a={name:{tr:"Dikenli Dostluk",en:"Prickly Friends"},levels:[`Takipçi | The Follower
s 4,12
d 26,12
a ^ 1,12 1
b ^ 12,12 2 hid
fill 18,12 2x1
c ^ 22,12 1 hid
@ x>6: a chase x 1.75
@ x>9.5: b pop
@ x>19.5: c pop`,`Yürüyen Bahçe | Walking Garden
s 2,12
d 26,12
a ^ 12,12 2
b ^ 21,12 2
@ x>7: a mv -8,0 60
@ x>14: b mv -6,0 34; wait 34; b mv 7,0 40`,`Blöf | The Bluff
room 1,7 28x6
s 2,12
d 26,12
fill 11,11 3x2
a ^ 11,10 3 hid
fill 19,11 2x2
b ^ 21,12 2 hid
@ x>8&jump: a pop; wait 50; a in
@ x>18.5: b pop; wait 40; b in`,`Önce Kaçar | First It Flees
s 2,12
d 26,12
a ^ 9,12 2
b ^ 22,12 2
@ x>6: a mv 6,0 40; wait 40; a slam -11,0 46
@ x>19: b mv -3,0 14; wait 40; b mv 4,0 30`,`Tepemdeki Gölge | The Shadow Above
room 1,6 28x7
s 2,12
d 26,12
a v 4,6 2
b v 16,6 2
^ 13,12 1
@ t1: a chase x 1.9
@ x>10.5: a stop; a slam 2.6,9 22
@ x>14: b chase x 2.2; wait 45; b stop; b slam 2.4,9 20`,`Çukurdan Gelen | From the Pit
s 2,12
d 26,12
pit 8 3
pit 18 3
a ^ 8,16 3
b ^ 18,16 3
@ x>6&jump: a mv 0,-5 14; wait 35; a mv 0,5 30
@ x>15.8: b mv 0,-5 12; wait 45; b mv 0,5 30`,`Duvarın Dişleri | Teeth in the Wall
room 9,1 12x12
s 10,12
d 19,2
fill 16,11 5x1
fill 9,9 5x1
fill 16,7 5x1
fill 9,5 5x1
fill 16,3 5x1
a ^ 16,10 1 hid
b ^ 13,8 1 hid
c ^ 16,6 1 hid
f v 13,1 4 hid
@ x>13.6&y<12: a pop; wait 50; a in
@ x<15.8&y<10: b pop; wait 45; b in
@ x>13.4&y<8: c pop; wait 45; c in
@ y<5&jump: f pop`,`Nöbet Değişimi | Changing of the Guard
s 2,12
d 26,12
a ^ 8,12 2
b ^ 11,12 2 hid
c ^ 14,12 2
e ^ 17,12 2 hid
f ^ 20,12 2
@* jump: a+b+c+e+f ptog`,`Kıskaç | The Pincer
s 2,12
d 26,12
fill 13,10 4x1
fill 10,11 1x2
a > 1,11 2
b < 28,11 2
@ x>6: a mv 11,0 130; b mv -11,0 130; wait 150; a mv -11,0 60; b mv 11,0 60
c v 14,5 2 hid
@ on:_x: c pop
_x plat 13,9.9 4x0.1`,`Diken Korosu | Choir of Spikes
room 1,8 28x5
s 2,12
d 26,12
a ^ 6,12 1 hid
b ^ 9,12 1 hid
c ^ 12,12 1 hid
e ^ 15,12 1 hid
f ^ 18,12 1 hid
g ^ 21,12 1 hid
h v 22,8 3
i ^ 1,12 1 hid
@ x>4: a pop; wait 18; b pop; wait 18; c pop; wait 18; e pop; wait 18; f pop; wait 18; g pop
@ x>4: i pop; wait 30; i chase x 1.4
@ x>20: h slam 0,7 24`]};var i={name:{tr:"Kaçak Kapı",en:"Runaway Door"},levels:[`Nereye? | Where To?
s 2,12
d 18,12
fill 24,11 5x2
a ^ 21,12 2 hid
@ near:door:3: door mv 8,-2 36; wait 10; a pop`,`Köşe Kapmaca | Musical Corners
room 1,4 28x9
s 14,12
d 26,12
fill 1,9 4x1
fill 6,11 3x1
fill 21,11 3x1
fill 25,9 4x1
a ^ 10,12 2 hid
b ^ 18,12 2 hid
@ x>16: b pop
@ near:door:3: door tp 2,12; a pop
@ x<7&y>10&fired:2: door tp 26,8
@ near:door:4&fired:3: door tp 2,8`,`İki Seçenek | Two Choices
s 14,12
f fdoor 23,12
d 2,12
q sign 17,10 icon right
a block 7,13 3x4
b ^ 11,12 1 hid
@ x<13: b pop
@ x<11: a drop`,`Asansörlü Kapı | Elevator Door
room 1,3 28x10
s 2,12
d 22,12 osc 0,-7 150
fill 12,11 2x2
fill 16,9 3x1
a ^ 16,8 3 hid
b ^ 20,12 8 hid
@ x>13: b pop
@ y<9&x>15: wait 22; a pop`,`Zıplama Sayacı | Jump Counter
room 1,4 28x9
s 2,12
d 10,10
fill 9,11 3x2
fill 13,11 2x1
fill 16,9 3x1
a ^ 9,10 1 hid
@ j1: door mv 7,-2 30; a pop
@ j4: door mv 7,4 34`,`Kapı Düştü | The Door Dropped
room 1,3 28x4
room 1,9 28x4
s 2,6
d 20,6
a block 19,7 3x2
b ^ 18,12 2 hid
cut 1,7 2x2
c block 1,7 2x2
@ near:door:4: door mv 0,6 24; a drop; wait 10; c drop
@ y>9: b pop
@ near:door:3&y>9: door mv -15,0 70
e ^ 10,12 2 hid
@ x<14&y>9: e pop`,`Ayna Kapı | Mirror Door
s 2,12
d 27,12
pit 13 4
a block 13,13 4x4
b ^ 8,12 1 hid
@ t1: door mirror
@ x>5.5: b pop
@ x>11.6: a drop`,`Kilit Meselesi | Lock and Key
room 1,4 28x9
s 14,12
d 26,12
k key 3,8
fill 1,9 5x1
fill 7,11 3x1
a ^ 5,8 1 hid
b block 20,13 3x4
c ^ 11,12 2 hid
@ got:k: a pop; k off; wait 30; a in; c pop
@ x>18.4&got:k: b drop`,`Göz Göze | Eye to Eye
room 1,4 28x9
s 2,12
e fdoor 8,12
f fdoor 14,12
g fdoor 26,12
d 20,12
fill 11,12 1x1
fill 17,12 1x1
fill 23,12 1x1
q sign 14,9 icon no
@ x>18.2: door mv -6,-4 30
fill 13,9 4x1
h block 12,11 1x1`,`Büyük Kovalamaca | The Great Chase
room 1,3 28x10
s 2,12
d 12,12
fill 20,11 3x1
fill 25,9 4x1
fill 15,7 8x1
fill 8,7 4x1
fill 1,6 4x1
a ^ 16,12 2 hid
b block 17,7 2x1
c ^ 9,6 1 hid
@ near:door:3: door mv 14,0 40; wait 8; a pop
@ x>21&fired:1: door mv 0,-4 20
@ near:door:3.5&y<9&fired:2: door mv -24,-3 60
@ x<19&y<8: b drop
@ x<13&y<8: c pop`]};var l={name:{tr:"Belki Platform",en:"Maybe Platforms"},levels:[`Çürük Köprü | Rotten Bridge
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
a crumb 7,13 2x1
b crumb 11,12 2x1
c crumb 15,11 2x1
e plat 18,12 5x1
@ on:e: wait 12; e drop`,`Göz Kırpan | The Blinker
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
a plat 7,12 3x1 per 70,50
b plat 12,11 3x1 per 70,50,60
c plat 17,12 3x1 per 70,50
e plat 22,13 2x1
@ x>19.4: e off; wait 60; e on`,`Yarı Yolda | Halfway There
room 1,3 28x14
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
a plat 5,13 4x1
b ^ 7,12 2 hid
c plat 17,11 3x1
@ on:a: a+b mv 11,0 130; wait 45; b pop; wait 40; b in; wait 10; a drop
@ on:c: wait 30; c mv 0,-5 40`,`Görünmez Yardım | Unseen Help
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
g ghost 7,13 3x1
h ghost 13,13 3x1
i ghost 19,13 3x1
a invis 6,11 3x1
b invis 11,11 3x1
c invis 16,11 3x1
e invis 21,12 2x1`,`Kararsız | Undecided
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
a plat 7,13 3x1
b plat 13,13 3x1
c plat 19,13 3x1
@ j1: a mv 2,-1 20
@ j2: b mv -2,0 24
@ j3: c mv -3,-1 24
@ j4: c mv 0,3 50`,`Sıra Sende Değil | Not Your Turn
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
a plat 7,13 3x1
b plat 11,12 3x1 off
c plat 15,12 3x1
e plat 20,13 3x1 off
@* jump: a+b+c+e tog`,`Asansör Müziği | Elevator Music
room 8,1 14x12
s 10,12
d 20,3
a plat 13,13 4x1
fill 19,4 3x1
fill 8,8 3x1
b v 13,1 4
c > 12,6 1 hid
fill 12,6 1x1
e < 17,9 1 hid
@ on:a: a lin 0,-11 190; wait 60; e pop; wait 50; c pop`,`Ters Merdiven | Wrong Stairs
room 1,2 28x11
s 2,12
d 27,3
fill 5,11 3x2
a block 10,9 3x1
b block 15,7 3x1
c block 20,5 3x1
fill 24,4 5x1
e ^ 12,8 1 hid
f ^ 15,6 1 hid
^ 8,12 21
@ on:a: e pop; wait 25; a drop; e off
@ x>13.4&y<9: f pop; wait 30; f in
@ on:b: wait 22; b drop
@ on:c: c mv 0,2 24`,`Kapılı Platform | Door Delivery
room 1,3 28x14
fill 1,13 4x4
fill 25,11 4x6
s 2,12
d 14,10
a plat 13,11 3x1
b plat 7,12 3x1
c plat 20,12 3x1
e ^ 13,10 1 hid
@ x>10.2: door mv 13,0 40; e pop; wait 60; e in
@ on:a: wait 24; a drop
@ on:c: c mv 0,3 60
@ x>21&jump: door mv 0,-1.5 10; wait 50; door mv 0,1.5 30`,`Dipsiz | Bottomless
room 1,3 28x14
fill 1,13 3x4
fill 26,9 3x8
s 2,12
d 27,8
a crumb 6,12 2x1
b plat 10,12 3x1 osc 3,0 120
c plat 17,11 2x1 per 80,40
g ghost 14,9 3x1
e plat 20,10 4x1
f v 22,3 2
@ on:b: wait 70; b drop
@ on:e: f slam 0,7 26; wait 30; e drop`]};var x={name:{tr:"Ters Dünya",en:"Upside Down"},levels:[`Tavan da Zemin | Ceilings Are Floors
s 2,12
d 26,12
pit 9 12
o orb 7,11
p orb 22,6
a block 14,0 3x5
b ^ 24,12 1 hid
@ x>12.4&y<8: a drop
@ x>21.6: b pop; wait 45; b in`,`Her Zıplayış | Every Single Jump
s 2,12
d 26,12
pit 7 3
^ 14,12 3
v 10,5 2
a v 18,5 2 hid
b ^ 22,12 1 hid
@* jump: grav flip
@ x>16: a pop
@ x>19.5: b pop`,`Düşen Gökyüzü | Falling Sky
s 2,12
d 26,12
a v 12,5 3 hid
b ^ 20,12 3 hid
@ x>9: grav up; wait 12; a pop
@ x>17: grav down; b pop; wait 60; b in`,`Baş Aşağı Kapı | Upside-down Door
s 2,5 up
d 26,5 up
a block 9,1 3x4
pit 14 4
b v 19,5 2 hid
o orb 13,6
p orb 18,11
@ x>7.6: a drop
@ x>16.6&y<9: b pop
@ x>20.5: door mv 0,0.5 8; wait 10; grav flip; wait 40; grav flip`,`Küre Zinciri | Chain of Orbs
room 1,3 28x14
fill 1,13 4x4
fill 25,13 4x4
fill 8,3 5x1
fill 15,12 5x1
fill 21,3 3x1
s 2,12
d 27,12
a orb 6,11
b orb 13,6
c orb 20,10
e orb 24,6
f v 10,4 2 hid
g block 16,12 3x1
@ x>8.5&y<7: f pop
@ x>14.4&y>6: g drop`,`Çatlak Tavan | Cracked Ceiling
s 2,12
d 26,12
pit 8 14
o orb 6,11
a crumb 9,4 3x1
b crumb 12,4 3x1
c block 15,4 3x1
e crumb 18,4 3x1
cut 9,0 12x4
p orb 23,6
f ^ 24,12 1 hid
@ x>13.2&y<8: c drop
@ x>21.6: f pop; wait 50; f in`,`Yalancı Küre | The Lying Orb
s 2,12
d 26,12
o orb 8,12
a v 9,5 4
p orb 14,11
pit 16 6
b v 18,5 2 hid
q sign 8,9 icon up
@ x>15.6&y<9: b pop
@ near:door:4: grav down`,`Tavan Takibi | Ceiling Chase
s 2,12
d 26,12
a ^ 2,12 1 hid
b v 14,5 1
c ^ 17,12 2
e v 21,5 2
@* jump: grav flip
@ x>5: a pop; a chase x 1.5
@ x>10: b mv -6,0 60
@ x>14: c mv 5,0 50`,`Kuyu | The Well
room 10,1 10x15
s 11,15
d 17,2
fill 10,12 6x1
fill 14,9 6x1
fill 10,6 6x1
fill 14,3 6x1
o orb 18,14
b v 15,10 1 hid
p orb 11,11
q orb 18,8
r orb 11,5
c v 14,7 1 hid
a v 11,1 2 hid
@ y<11.6&x>14: b pop
@ y<8.4: c pop
@ y<3&x<14: a pop`,`Pusula Bozuk | Broken Compass
s 2,12
d 26,12
pit 12 5
a block 6,13 3x4
b v 8,5 3 hid
c v 19,5 2 hid
e ^ 21,12 2 hid
@ x>4.6: a drop; grav up
@ x>6.4&y<8: b pop
@ x>10.4&y<9: grav down
@ x>11.2: wait 10; grav up
@ x>17: c pop; grav down
@ x>19: e pop
@ near:door:3: door mv 0,-7 1; grav up`]};var r={name:{tr:"Dar Boğaz",en:"Tight Squeeze"},levels:[`Alçalan Tavan | Lowering Ceiling
s 2,12
d 26,12
a block 4,1 20x4
cut 12,13 2x1
@ x>4.5: a slam 0,8 110; wait 150; a mv 0,-8 60`,`Duvar Geliyor | Here Comes the Wall
s 4,12
d 27,12
a block 0,5 2x8
fill 10,11 2x2
fill 17,12 1x1
b ^ 14,12 1 hid
c ^ 22,12 2 hid
@ x>5: a lin 24,0 225
@ x>12: b pop
@ x>19.4: c pop`,`Pres Makineleri | The Presses
s 2,12
d 26,12
a block 7,1 3x4 osc 0,8 100
b block 13,1 3x4 osc 0,8 100 50
c block 19,1 3x4
@ x>17: c slam 0,8 24; wait 60; c mv 0,-8 40`,`Sandviç | Sandwich
s 2,12
d 26,12
a block 10,13 7x4
v 10,5 7
b ^ 17,12 2 hid
@ on:a: a slam 0,-7 32; wait 70; a mv 0,7 40
@ x>14: b pop`,`İt Beni | Push Me
s 2,12
d 27,12
pit 13 3
a block 29,11 8x2
b block -2,12 3x1
c ^ 20,12 1 hid
@ x>20.3: c pop; wait 60; c in
@ x>17: a lin -8,0 46; wait 60; a lin 8,0 60
@ x>4: b lin 8,0 70`,`Dar Geçit | The Crawlway
room 1,11 28x2
cut 1,8 4x3
cut 24,8 5x3
s 2,12
d 26,12
a block 8,9 2x2
b block 13,9 2x2
c block 18,9 2x2
e ^ 11,12 1 hid
@ x>6: a slam 0,2 10; wait 40; a mv 0,-2 20
@ x>9.5: e pop
@ x>11: b slam 0,2 14; wait 40; b mv 0,-2 20
@ x>15.5: c slam 0,2 16; wait 30; c mv 0,-2 20`,`Domino | Domino
room 1,4 28x9
s 2,12
d 26,12
a block 8,1 2x2
b block 12,0 2x3
c block 16,0 2x3
e block 20,1 2x2
^ 14,12 2 
@ x>6.4: a slam 0,10 22; wait 10; b slam 0,10 22; wait 10; c slam 0,10 22; wait 10; e slam 0,10 22
@ on:e: wait 8; e mv 0,-6 24`,`Asansör Boşluğu | Elevator Shaft
room 11,1 8x15
s 12,15
d 17,2
a plat 11,16 8x1
b block 19,11 4x1
c block 7,8 4x1
e block 19,5 4x1
fill 16,3 3x1
@ t40: a lin 0,-12 230
@ y<14: b lin -4,0 26
@ y<11: c lin 4,0 26
@ y<8: e lin -5,0 26`,`Kapan | The Mousetrap
s 2,12
d 26,12
a block 7,1 1x4
b block 21,1 1x4
fill 12,11 4x2
c btn 18,12 1
e v 9,5 12 hid
@ x>9: a slam 0,8 14; b slam 0,8 14; wait 40; e pop; wait 20; e lin 0,7 190
@ touch:c: b mv 0,-8 24; wait 8; e stop
f ^ 23,12 1 hid
@ x>20&touch:c: f pop`,`Makine Dairesi | The Engine Room
s 2,12
d 26,12
a block 6,13 4x4
v 6,5 4
b block 12,1 2x4 osc 0,8 90
c block 29,12 10x1
e block 18,13 3x4
f block 0,5 1x8
@ on:a: a slam 0,-6 50; wait 70; a mv 0,6 30
@ x>14.4: c lin -10,0 60; wait 70; c lin 10,0 60
@ x>16: e drop
@ x>5: f lin 22,0 330`]};var e={name:{tr:"Yay ve Yel",en:"Springs & Gusts"},levels:[`Hop! | Boing!
room 1,2 28x11
s 2,12
d 26,12
fill 11,8 2x5
fill 20,8 2x5
a spring 9,12
b spring 18,12
c v 17,2 3 hid
e ^ 14,12 2 hid
@ x>12: e pop
@ x>13.4: c pop; b mv -2,0 14`,`Karşı Rüzgâr | Headwind
s 2,12
d 26,12
pit 8 2
pit 18 3
a wind 6,5 8x8 acc -0.9,0
b wind 15,5 8x8 acc 0.9,0
c ^ 22,12 2 hid
@ x>17: c pop; b off`,`Bant Üstünde | On the Belt
s 2,12
d 26,12
a conv 6,13 8x1 spd -1.2
b conv 16,13 7x1 spd 1.6
c ^ 10,12 1
e ^ 20,12 1 hid
f ^ 23,12 2 hid
@ x>15: e pop
@ x>18.6: f pop`,`Buz Gibi | Cold Feet
s 2,12
d 26,12
a ice 5,13 18x1
b ^ 12,12 1
c ^ 23,12 1 hid
e block 16,13 2x1
cut 16,14 2x3
@ x>14.2: e drop
@ x>19: c pop`,`Hava Akımı | Updraft
room 6,1 18x15
s 7,15
d 22,3
fill 6,12 7x1
fill 20,4 4x1
h block 19,4 1x1
fill 15,10 3x1
a wind 13,5 2x11 acc 0,-0.52
b > 13,8 1 hid
fill 12,8 1x1
fill 6,8 4x1
c v 13,1 3
e ^ 17,9 1 hid
@ y<10: b pop
@ on:_z: e pop
@ x>16&y<5: h drop
_z invis 15,9.9 3x0.1`,`Zincirleme Yay | Spring Chain
room 1,2 28x15
fill 1,13 4x4
fill 23,13 6x4
s 2,12
d 27,12
a spring 7,12
fill 7,13 1x4
b spring 12,12
fill 12,13 1x4
c spring 17,12
p plat 17,13 1x1
v 9,2 3
e v 22,2 3 hid
f ^ 24,12 1 hid
@ x>21.2: f pop; wait 50; f in
@ x>13.4: c+p mv 1,0 30; e pop`,`Kaygan Zemin | Slippery Slope
s 27,12
d 2,12
a ice 20,13 5x4
b ice 14,13 5x4
c ice 8,13 5x4
e ^ 13,12 1 hid
f ^ 4,12 2 hid
@ x<22: a drop
@ x<18: e pop
@ x<15: b drop
@ x<7.4: f pop; wait 45; f in`,`Rüzgâr Gülü | Weather Vane
room 1,4 28x13
fill 1,13 5x4
fill 11,13 3x4
fill 18,13 3x4
fill 25,13 4x4
s 2,12
d 27,12
a wind 5,4 20x13 acc 0.8,0 off
b wind 5,4 20x13 acc -0.8,0
@* jump: a+b tog`,`Fabrika | The Factory
s 2,12
d 26,12
a conv 5,13 18x1 spd 1.3
b block 8,1 2x4 osc 0,8 110
c block 14,1 2x4 osc 0,8 110 40
e block 20,1 2x4 osc 0,8 110 80
f ^ 23,12 1 hid
@ x>21: f pop; wait 40; f in`,`Fırtına | The Storm
room 1,3 28x14
fill 1,13 4x4
fill 24,13 5x4
s 2,12
d 27,12
a spring 7,13
fill 7,14 1x3
b ice 11,11 5x1
c wind 9,3 14x10 acc -0.7,0 off
e v 12,3 4 hid
f plat 18,12 3x1
g ^ 24,12 1 hid
@ x>9&y<9: c on
@ on:b: e slam 0,7 70; e pop; wait 40; c off
@ on:f: wait 12; f drop; g pop; wait 50; g in`]};var p={name:{tr:"Kırmızı Çizgi",en:"Red Line"},levels:[`Işık Kapalıyken | While the Light Is Off
s 2,12
d 26,12
a laser 8,5 1x8 per 50,50
b laser 13,5 1x8 per 50,50,50
c laser 18,5 1x8 per 50,50
e laser 22,5 1x8 off
@ x>20: e on; wait 50; e off`,`Testere Rayı | Saw Track
s 2,12
d 26,12
a saw 7,11.5 2 osc 5,0 110
b saw 15,11.5 2
c saw 22,5 2
fill 13,11 2x2
@ x>12: b slam 7,0 60; wait 60; b mv -7,0 60
@ x>19: c slam 0,6.5 24`,`Ok Yağmuru | Arrow Rain
s 2,12
d 26,12
a shot 28,12 shoot -27,0 130
b shot 28,11 shoot -27,0 130 65
fill 12,12 2x1
pit 18 3
c block 8,13 2x4
@ x>6.6: c drop`,`Kıpırdama | Freeze!
s 2,12
d 26,12
a laser 1,11 28x1 off
b laser 1,12 28x1 off
fill 9,12 1x1
cut 17,13 2x1
q sign 17,10 icon down
@ x>8: a on; wait 25; a off
@ x>14: wait 34; b on; wait 40; b off`,`Düşen Testereler | Falling Saws
room 1,4 28x9
s 2,12
d 26,12
a saw 7,4 2
b saw 12,4 1.6
c saw 17,4 1.6
e saw 22,4 2
@ x>6: a slam 0,7.5 20; wait 40; a lin 14,0 230
@ x>10.5: b slam 0,7.5 18; wait 24; b mv 0,-7.5 24
@ x>14.5: c slam 0,7.5 26; wait 24; c mv 0,-7.5 24
@ x>21: e slam 0,7.5 16; wait 40; e mv 0,-7.5 20`,`Kırmızı Düğme | The Red Button
room 1,4 28x9
s 2,12
d 26,12
a laser 20,4 1x9
b btn 8,10 1
fill 7,11 3x2
c laser 5,4 1x9 off
e saw 13,10.5 2 osc 4,0 90
fill 1,9 3x1
@ touch:b: c on; wait 50; a off; c off; wait 110; a on`,`Nişancı Kule | Sniper Tower
room 1,2 28x11
s 2,12
d 26,3
fill 6,11 3x1
fill 11,9 3x1
fill 16,7 3x1
fill 21,5 3x1
fill 25,4 4x1
a shot 28,10 shoot -27,0 110
b shot 1,8 shoot 27,0 120 40
c shot 28,6 shoot -27,0 100 20
e shot 21,2 shoot 0,10 60
f block 16,7 3x1
g ^ 21,4 1 hid
@ on:f: wait 14; f drop
@ x>18&y<7: g pop; wait 50; g in`,`Peşimde Bir Şey Var | Something Behind Me
room 1,4 28x9
s 4,12
d 27,12
a saw 1,11 2
fill 9,11 2x2
pit 14 3
fill 20,10 1x3
fill 18,11 1x2
b ^ 23,12 2 hid
@ x>5: a chase xy 1.45
@ x>21: b pop`,`Tarayıcı | The Scanner
s 2,12
d 26,12
a laser 24,5 1x8
fill 8,12 2x1
fill 16,12 2x1
cut 12,13 2x1
cut 20,13 2x1
b laser 1,5 28x1
@ x>3: a lin -23,0 1
@ x>4: a lin 22,0 170; wait 175; a lin -22,0 220
@ x>11: b mv 0,7 60; wait 70; b mv 0,-7 40`,`Güvenlik Koridoru | Security Corridor
s 2,12
d 26,12
a laser 6,5 1x8 per 60,40
b saw 9,11.5 2 osc 4,0 80
c shot 28,12 shoot -27,0 150
e laser 17,5 1x8 off
f laser 20,5 1x8 off
g block 21,13 3x4
@ x>15.4: e on; wait 30; e off; f on; wait 30; f off; e on; wait 30; e off
@ x>19.6: g drop`]};var d={name:{tr:"Ayna Oyunu",en:"Mirror Game"},levels:[`Sağ Sol, Sol Sağ | Right Left, Left Right
s 2,12
d 26,12
pit 13 3
a ^ 19,12 2
b ^ 8,12 1
@ x>10: rev on
@ x>17: rev off`,`Ters Küre | Twist Orb
room 1,4 28x9
s 14,12
d 26,12
o rorb 17,12
p rorb 11,12
pit 20 3
a ^ 8,12 1 hid
k key 3,12
@ x<10: a pop
@ got:k: rev off; a in`,`Yansıma | Reflection
s 2,12
d 27,12
a ^ 14.5,12 1
@ t1: a mirror
b ^ 8,12 1
c ^ 20,12 1 hid
fill 13,11 4x1
@ x>16: c pop`,`Zıpladıkça | With Every Jump
s 2,12
d 26,12
pit 8 2
pit 14 2
^ 19,12 1
a ^ 22,12 1 hid
@* jump: rev flip
@ x>20: a pop`,`Ortada Buluşalım | Meet Me Halfway
room 1,4 28x9
s 2,12
d 27,12
pit 12 6
a plat 7,11 3x1
b plat 20,11 3x1
c plat 13,10 4x1
e ^ 14,9 2 hid
@ t1: door mirror
@ on:c: wait 24; e pop; wait 40; e in
f ^ 4,12 1 hid
@ x>3.2: f pop; wait 60; f in`,`Gölge | The Shadow
room 1,3 28x10
s 14,12
d 26,12
k key 3,6
fill 1,7 4x1
fill 6,9 3x1
fill 10,11 3x1
a saw 25,4 1.6
b ^ 21,12 2 hid
@ t30: a chase xy 0.85
@ got:k&x>18: b pop`,`Kırmızı Işık, Yeşil Işık | Red Light, Green Light
s 2,12
d 26,12
a laser 1,7 28x1 off
fill 10,9 3x4
fill 18,9 3x4
fill 8,11 2x2
fill 16,11 2x2
@* air: a on
@* gnd: a off
b ^ 21,12 2 hid
@ x>20: b pop; wait 60; b in
v 10,5 3 hid`,`Siyah Beyaz | Black and White
room 1,3 28x14
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
a plat 7,12 3x1 off
b plat 11,10 3x1
c plat 15,12 3x1 off
e plat 19,10 3x1
f ^ 15,11 1 hid
g v 19,3 3 hid
@* jump: a+b+c+e tog
@ j3: f pop
@ j4: g slam 0,6 40; g pop`,`Altüst | Topsy-Turvy
s 2,12
d 26,12
pit 12 4
v 7,5 2
a ^ 20,12 2
@* jump: grav flip
@* y<9: rev on
@* y>9: rev off
b v 17,5 1 hid
@ x>14.5: b pop`,`Kukla | The Puppet
room 1,4 28x9
s 2,12
d 27,12
a plat 14,11 2x1
@ t1: a mirror
pit 12 5
b ^ 6,12 1 hid
c ^ 21,12 1 hid
@ x>4.4: b pop
@ x>13: rev on
@ x>18: rev off; c pop
@ near:door:2.5: door mv 0,-3 14; wait 30; door mv 0,3 14`]};var t={name:{tr:"İhanet",en:"Betrayal"},levels:[`Tanıdık Geldi mi? | Looks Familiar?
s 2,12
d 26,12
a block 13,13 3x4
b ^ 10,12 2 hid
c ^ 16,12 2 hid
@ x>8.4: b pop
@ x>11.4&jump: c pop; wait 50; c in
@ near:door:3: door mv -24,0 1
@ x<17&fired:3: a drop`,`Yol Ayrımı | Crossroads
room 1,3 28x4
room 1,9 28x4
s 14,6
d 26,12
cut 1,7 2x2
a block 26,7 3x2
^ 27,12 2
f fdoor 2,12
b block 8,7 3x2
c ^ 8,12 3
e laser 20,9 1x4 per 60,45
g block 15,13 3x4
@ x>24.4&y<8: a drop
@ x<12&y<8: b drop
@ x>13.4&y>9: g drop`,`Yay Tuzağı | Spring Trap
room 1,2 28x11
s 2,12
d 27,12
a spring 10,12
fill 13,8 2x5
b v 9,2 4 hid
o orb 17,6
c ^ 16,12 4
e v 20,2 3 hid
p orb 23,3
h ^ 25,12 1 hid
@ x>22.6&y>7: h pop
@ x>6: b pop; wait 70; b in
@ x>18.6&y<5: e pop`,`Buzda Dans | Ice Dance
s 2,12
d 26,12
a ice 5,13 4x4
g ice 9,13 4x4
b ice 16,13 8x4
pit 13 3
c laser 8,5 1x8 per 40,50
e saw 18,11.5 2 osc 4,0 100
f block 29,12 4x1
@ x>21: f lin -4,0 20; wait 50; f lin 4,0 30
@ x>9.6: a drop; wait 16; g drop`,`Yerçekimi Presi | Gravity Press
s 2,12
d 26,12
a block 6,1 16x4
cut 13,13 2x1
pit 18 2
@ x>6.5: a slam 0,8 100; wait 140; a mv 0,-8 50
@ x>15: grav up; wait 24; grav down
b ^ 23,12 1 hid
@ x>21: b pop`,`Üç Kapı | Three Doors
room 1,3 28x10
s 14,12
d 26,8
f fdoor 2,12
g fdoor 26,12
fill 23,9 6x1
fill 19,11 3x1
a ^ 23,8 1 hid
b ^ 8,12 2 hid
h ghost 23,9 1x1
fill 1,7 4x1
fill 6,9 3x1
fill 10,11 3x1
@ x>21.6&y<9.5: door mv -24,-2 50; a pop
c saw 10,3 2
@ x<13&fired:1: c slam 0,6.5 30; wait 40; c mv 0,-6.5 30
@ near:door:2.5&x<8: rev on`,`Fısıltı | The Whisper
room 1,3 28x14
fill 1,13 4x4
fill 24,9 5x8
s 2,12
d 27,8
q sign 8,9 icon no
a plat 7,13 3x1
b invis 7,11 3x1
c crumb 12,10 3x1
e plat 17,9 3x1 osc 0,4 110
f laser 21,3 1x14 off
@ x>6: a off
@ on:e: f on; wait 34; f off; wait 60; f on; wait 34; f off; wait 60; f on; wait 34; f off`,`Geri Sayım | Countdown
room 1,2 28x11
s 2,12
d 26,3
k key 26,12
fill 21,11 3x1
fill 16,9 3x1
fill 11,7 3x1
fill 16,5 3x1
fill 21,4 8x1
^ 12,12 1
a block 0,12 1x1
b laser 1,12 28x1 off
c crumb 16,9 3x1
e block 11,7 3x1
g ^ 22,3 2 hid
h ^ 17,12 1 hid
@ x>15: h pop
@ got:k: wait 50; b on
@ on:e: wait 30; e drop
@ on:_p: g pop; wait 40; g in
_p plat 16,4.9 3x0.1`,`Son Ders | The Last Lesson
room 1,4 28x9
s 2,12
d 26,12
a saw 1,4 1.6
o orb 9,11
pit 11 5
b v 14,4 2 hid
p orb 18,5
c ^ 19,12 2 hid
e block 22,13 2x4
@ x>4: a chase xy 1.1
@ x>12&y<8: b pop
@ x>16&y<8: c pop; wait 50; c in
@ x>20.4&y>8: e drop
@ near:door:2.4: rev on; door mv 0,-2 8; wait 24; door mv 0,2 12`,`Hain Kapı | The Traitor Door
room 1,3 28x10
s 14,12
d 18,12
f fdoor 2,12 off
fill 1,7 4x1
fill 6,9 3x1
fill 10,11 3x1
fill 25,9 4x1
fill 21,11 3x1
a ^ 17,12 2 hid
b ^ 6,8 1 hid
c block 19,1 2x2
e laser 1,12 28x1 off
g v 1,3 3 hid
@ near:door:2.4: door mv 9,-4 34; wait 8; a pop; f on
@ x>22&y<10.5&fired:1: door mv -25,-2 60; wait 60; e on; wait 30; e off
@ x<9&y<9&fired:2: b pop; wait 35; b in
@ x<5.4&y<7&fired:2: door mv 25,2 60; g pop; wait 8; grav flip; wait 50; grav flip
@ x>15.5&fired:4: c slam 0,9.9 20
@ x>22&y<10.5&fired:4: door mv -13,4 40; a in
@ near:door:1.6&fired:6: quake 20`]};var s=[o,a,i,l,x,r,e,p,d,t],L=s.flatMap(f=>f.levels);export{s as a,L as b};

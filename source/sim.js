// ---- combat core: no DOM, no globals. The live view, the background worker and the offline runs all use this same function. ----
function makeSim(){
const E='e',P='p';
// gun: [count,type,alpha,rpm,range m,shot speed m/s,sustained/burst,mount,dir,cone deg,name]
const PAN=(n,m,d,c)=>[n,E,117.6,750,1924,1480,.511,m,d,c,'Panther S3'];
const GT2=(n,m,d,c)=>[n,P,41.04,1600,2398,1332,.737,m,d,c,'GT-220 S3'];
const GT1=(n,m,d,c)=>[n,P,16.33,1600,1998,1350,.84,m,d,c,'GT-210 S1'];
const REV=(n,m,d,c)=>[n,P,95.7,1200,2799,1296,.691,m,d,c,'Revenant S4'];
const OM9=(n,m,d,c)=>[n,E,535.8,150,2404,1184,.531,m,d,c,'Omnisky IX S3'];
const seat=(g,n)=>[...g,n];
const F=[0,0,1],U=[0,1,0],D=[0,-1,0],Lf=[-1,0,0],Rt=[1,0,0];
// Idris turrets at their listed positions: left, right, lower pair, rear upper pair, tail (P and K only)
const GAL7=(tail,n)=>[Lf,Rt,[-.7,-.7,0],[.7,-.7,0],[-.5,.6,-.6],[.5,.6,-.6],...(tail?[[0,.3,-.95]]:[])].map((d,i)=>[2,E,264.6,750,3197,1390,.505,'tur',d,105,'Galdereen S5',i+n]),
 REVS=[...[[-.8,0,.6],[.8,0,.6],[-.6,0,-.8],[.6,0,-.8]].map(d=>REV(2,'tur',d,105)),[6,P,24.5,1000,1500,1400,.9,'pdc',U,115,'Point defence'],[5,P,24.5,1000,1500,1400,.9,'pdc',D,115,'Point defence']];
const SHIPS=[
{id:'buc',name:'Buccaneer',cls:'light',crew:1,L:16.75,B:15.25,H:5.5,hull:7980,ar:1987,sh:2527,reg:533,fc:1,dp:15,de:14,scm:240,bst:600,max:1400,pit:49,yaw:42,g:17.5,mp:.75,me:.6,
 guns:[PAN(2,'fix',F,5),REV(1,'fix',F,5),GT1(2,'fix',F,5)],mis:[4,3846,1000,0]},
{id:'arw',name:'Arrow',cls:'light',crew:1,L:17.25,B:12.25,H:4.5,hull:7130,ar:3036,sh:3707,reg:782.6,fc:1,dp:20,de:11,scm:229,bst:515,max:1215,pit:75,yaw:57,g:15.2,mp:.75,me:.6,
 guns:[PAN(2,'fix',F,5),GT1(2,'tur',U,100)],mis:[6,3601,1029,0]},
{id:'gla',name:'Gladius',cls:'light',crew:1,L:21,B:17.5,H:5.5,hull:6110,ar:3036,sh:7414,reg:1565,fc:1,dp:18,de:16,scm:226,bst:520,max:1193,pit:68,yaw:52,g:9.8,mp:.75,me:.6,
 guns:[PAN(2,'fix',F,5),GT2(1,'fix',F,5)],mis:[6,4965,1029,0]},
{id:'wlf',name:'L-21 Wolf',cls:'light',crew:1,L:21.5,B:10.5,H:4.2,hull:8523,ar:2484,sh:5054,reg:1123.2,fc:1,dp:16,de:14,scm:230,bst:510,max:1225,pit:72,yaw:52,g:23.25,mp:.75,me:.6,
 guns:[[2,P,149.7,950,2799,1296,.539,'fix',F,5,'Relentless S4']],mis:[8,1592.5,1100,0]},
{id:'o25',name:'325a',cls:'light',crew:1,L:27.5,B:17,H:8,hull:9300,ar:1766,sh:7414,reg:1565.2,fc:1,dp:15,de:13,scm:260,bst:600,max:1430,pit:54,yaw:48,g:18.53,mp:.8,me:.65,
 guns:[[1,E,1507.4,100,2799,1152,.606,'fix',F,5,'M6A S4'],[2,P,97.2,500,2400,1300,.896,'fix',F,5,'Shredder S3']],mis:[8,5757,1000,0]},
{id:'sab',name:'Sabre',cls:'medium',crew:1,L:24.5,B:24.5,H:5,hull:25013,ar:3354,sh:5250,reg:1107.6,fc:1,dp:33,de:29,scm:223,bst:480,max:1235,pit:62,yaw:48,g:10.8,mp:.75,me:.6,
 guns:[PAN(4,'fix',F,5)],mis:[4,7472,1000,0]},
{id:'f7a',name:'F7A Mk II',cls:'medium',crew:1,L:22.5,B:22,H:6.5,hull:13453,ar:7986,sh:7414,reg:1565,fc:1,dp:39,de:23,scm:220,bst:479,max:1146,pit:50,yaw:40,g:13.9,mp:.75,me:.6,
 guns:[REV(2,'fix',F,5),OM9(2,'fix',F,5),OM9(2,'tur',U,100)],mis:[8,3528,1029,0]},
{id:'m80',name:'M80',cls:'heavy',crew:1,L:31.9,B:17.6,H:5.3,hull:17000,ar:6624,sh:19200,reg:4940,fc:1,dp:67,de:58,scm:225,bst:560,max:1400,pit:38,yaw:30,g:15.76,mp:1.2,me:.65,
 guns:[[2,E,264.6,750,3197,1390,.505,'fix',F,5,'Galdereen S5'],[2,E,176.33,750,2246,1440,.507,'fix',F,5,'Rhino S4']],mis:[20,2891,1000,0]},
{id:'sco',name:'Scorpius',cls:'heavy',crew:2,L:32,B:24,H:13,hull:43660,ar:7949,sh:10138,reg:2607.8,fc:1,dp:82,de:72,scm:230,bst:590,max:1385,pit:42,yaw:34,g:16.95,mp:.75,me:.6,
 guns:[PAN(4,'fix',F,5),seat(PAN(4,'tur',U,105),2)],mis:[16,4165,1000,0]},
{id:'war',name:'Vanguard Warden',cls:'heavy',crew:2,L:48,B:40,H:9.5,hull:42800,ar:22770,sh:20276,reg:5215,fc:1,dp:82,de:72,scm:210,bst:458,max:1075,pit:44,yaw:38,g:9.9,mp:.75,me:.6,
 guns:[[1,P,1641.6,100,5004,1112,.736,'fix',F,5,'Deadbolt V S5'],[4,E,668.8,100,2165,1196,.604,'fix',F,5,'MVSA S2'],[2,P,97.2,500,2400,1300,.896,'tur',U,100,'Turret S2',2]],mis:[12,5014,1000,0]},
{id:'cut',name:'Cutlass Black',cls:'heavy',crew:3,L:37.5,B:26.5,H:11.5,hull:29760,ar:8821,sh:6912,reg:1778,fc:1,dp:52,de:52,scm:217,bst:465,max:1150,pit:39,yaw:35,g:7.9,mp:.75,me:.6,
 guns:[GT2(2,'fix',F,5),seat(PAN(2,'tur',U,105),2)],mis:[16,6002,1000,0]},
{id:'ecl',name:'Eclipse',cls:'bomber',crew:1,L:24.5,B:24.5,H:5,hull:27044,ar:2267,sh:5250,reg:1167,fc:1,dp:18,de:16,scm:210,bst:510,max:1100,pit:38,yaw:31,g:8,mp:.75,me:.6,
 guns:[[2,E,70.7,750,1734,1495,.51,'fix',F,5,'Badger S2']],mis:[3,980000,520,1]},
{id:'red',name:'Redeemer',cls:'heavy',crew:4,L:51,B:25,H:14,hull:66700,ar:48576,sh:20276,reg:1738.5,fc:1,dp:190,de:198,scm:203,bst:400,max:1050,pit:36,yaw:30,g:7.5,mp:.75,me:.6,
 guns:[[2,P,1404,50,3600,1150,.7,'fix',F,6,'C-788 S4'],[2,E,2010,100,3200,1120,.61,'fix',F,12,'Nose S5',2],[2,P,87.1,900,2799,1296,.855,'tur',U,105,'AD4B S4',3],[2,P,87.1,900,2799,1296,.855,'tur',D,105,'AD4B S4',4]],mis:[16,3920,1029,0]},
{id:'per',name:'Perseus',cls:'large',crew:6,L:100,B:50,H:25,hull:389204,ar:559728,sh:253440,reg:13041.6,fc:4,dp:812,de:752,scm:150,bst:350,max:1050,pit:15,yaw:15,g:5.7,mp:.7,me:.5,
 guns:[[2,P,11664,50,9703,1016,.731,'tur',U,110,'Medusa S8',2],[2,P,11664,50,9703,1016,.731,'tur',D,110,'Medusa S8',3],seat(GT2(2,'tur',U,110),4),seat(GT2(2,'tur',D,110),5),[5,P,14.7,1000,1500,1400,.9,'pdc',U,115,'Point defence'],[5,P,14.7,1000,1500,1400,.9,'pdc',D,115,'Point defence']],mis:[20,37975,700,1]},
{id:'ham',name:'Hammerhead',cls:'large',crew:8,L:120,B:72,H:16,hull:403400,ar:102960,sh:253440,reg:13041.6,fc:4,dp:871,de:684,scm:160,bst:340,max:1000,pit:20,yaw:20,g:5.6,mp:.7,me:.5,
 guns:[U,D,Lf,Rt,Lf,Rt].map((d,i)=>[4,E,176.33,750,2246,1440,.507,'tur',d,95,'Rhino S4',i+2]),mis:[32,7166,1000,0]},
{id:'pol',name:'Polaris',cls:'capital',crew:12,L:181,B:87,H:40,hull:3947100,ar:563040,sh:1944000,reg:35640,fc:4,dp:861,de:828,scm:145,bst:250,max:940,pit:10,yaw:8,g:3,mp:.75,me:.6,
 guns:[[2,P,7344,50,5004,1112,.818,'tur',F,130,'Maris S6',2],[4,E,803.3,150,2799,1152,.531,'tur',[-.7,.7,0],105,'Omnisky XII S4',3],[4,E,803.3,150,2799,1152,.531,'tur',[.7,.7,0],105,'Omnisky XII S4',4],seat(PAN(4,'tur',Lf,95),5),seat(PAN(4,'tur',Rt,95),6),[6,P,15.6,1000,1500,1400,.9,'pdc',U,115,'Point defence'],[5,P,15.6,1000,1500,1400,.9,'pdc',D,115,'Point defence']],mis:[28,1590652,520,1]},
{id:'mar',name:'Marauder',cls:'medium',crew:1,L:20,B:19,H:6,hull:7100,ar:3772,sh:7020,reg:1482,fc:1,dp:36,de:22,scm:223,bst:490,max:1220,pit:52,yaw:40,g:14.54,mp:.75,me:.6,
 guns:[PAN(7,'fix',F,5)],mis:[4,1837.5,1000,0]},
{id:'ion',name:'Ares Ion',cls:'heavy',crew:1,L:30,B:27,H:6,hull:38600,ar:17424,sh:20276,reg:5215.6,fc:1,dp:82,de:65,scm:205,bst:385,max:1050,pit:36,yaw:36,g:8.95,mp:.75,me:.6,
 guns:[[1,E,12617.5,55,7284,1048,.726,'fix',F,5,'SF7E S7']],mis:[20,7301,1000,0]},
{id:'inf',name:'Ares Inferno',cls:'heavy',crew:1,L:30,B:27,H:6,hull:38600,ar:17424,sh:20276,reg:5215.6,fc:1,dp:82,de:65,scm:205,bst:385,max:1050,pit:36,yaw:36,g:8.95,mp:.75,me:.6,
 guns:[[1,P,1166.4,480,7274,1179,.853,'fix',F,5,'SF7B S7']],mis:[20,7301,1000,0]},
{id:'msr',name:'Mercury Star Runner',cls:'large',crew:5,L:55,B:51,H:19,hull:41400,ar:33488,sh:86400,reg:4446,fc:4,dp:208,de:198,scm:217,bst:510,max:1300,pit:25,yaw:23,g:6.7,mp:.75,me:.6,
 guns:[PAN(2,'tur',F,100),seat(PAN(2,'tur',U,105),2),seat(PAN(2,'tur',D,105),3)],mis:[6,5390,1000,0]},
{id:'cor',name:'Corsair',cls:'large',crew:4,L:53,B:30,H:25,hull:91000,ar:34776,sh:120000,reg:6175,fc:4,dp:156,de:180,scm:190,bst:390,max:1025,pit:26,yaw:20,g:6.21,mp:.75,me:.6,
 guns:[[4,E,1507.4,100,2799,1152,.606,'fix',F,5,'M6A S4'],[2,E,2258.4,100,4003,1112,.605,'fix',F,5,'M7A S5'],[2,E,70.7,750,1734,1495,.51,'tur',Lf,100,'Badger S2',2],[2,E,70.7,750,1734,1495,.51,'tur',Rt,100,'Badger S2',3],[2,E,70.7,750,1734,1495,.51,'tur',[0,.3,-.95],100,'Badger S2',4]],mis:[8,7840,1000,0]},
{id:'and',name:'Andromeda',cls:'large',crew:4,L:62,B:26.6,H:16.3,hull:103004,ar:46368,sh:120000,reg:6175,fc:4,dp:190,de:198,scm:190,bst:390,max:1000,pit:25,yaw:21,g:5.98,mp:.75,me:.6,
 guns:[[4,E,264.6,750,3197,1390,.505,'fix',F,5,'Galdereen S5'],seat(PAN(2,'tur',U,105),2),seat(PAN(2,'tur',D,105),3)],mis:[52,2667,1000,0]},
{id:'pal',name:'Paladin',cls:'large',crew:4,L:53.5,B:38,H:15.5,hull:149819,ar:42504,sh:86400,reg:4446,fc:4,dp:228,de:158,scm:175,bst:340,max:950,pit:23,yaw:19,g:3.93,mp:.75,me:.6,
 guns:[[4,E,264.6,750,3197,1390,.505,'tur',U,105,'Galdereen S5',2],[2,E,176.33,750,2246,1440,.507,'tur',Lf,100,'Rhino S4',3],[2,E,176.33,750,2246,1440,.507,'tur',Rt,100,'Rhino S4',4]],mis:[10,9089.5,1000,0]},
{id:'cen',name:'Centaurus Mk V',cls:'large',crew:4,L:82.5,B:47.5,H:20.25,hull:170500,ar:70702,sh:240000,reg:12350,fc:4,dp:640,de:594,scm:170,bst:365,max:1075,pit:22,yaw:18,g:6.5,mp:.7,me:.5,
 guns:[[4,E,264.6,750,3197,1390,.505,'fix',F,5,'Galdereen S5'],seat(PAN(4,'tur',U,105),2),seat(PAN(4,'tur',D,105),3)],mis:[32,3920,1000,0]},
{id:'s6i',name:'600i Explorer',cls:'large',crew:5,L:91.5,B:52,H:17,hull:197250,ar:35880,sh:172800,reg:8892,fc:4,dp:517,de:486,scm:165,bst:325,max:975,pit:19,yaw:19,g:4.37,mp:.7,me:.5,
 guns:[[3,E,2258.4,100,4003,1112,.605,'fix',F,5,'M7A S5'],seat(PAN(2,'tur',U,105),2),seat(PAN(2,'tur',D,105),3)],mis:[16,7840,1000,0]},
{id:'gal',name:'Galaxy',cls:'large',crew:6,L:110,B:60,H:25,hull:148700,ar:76360,sh:240000,reg:12350,fc:4,dp:705,de:684,scm:145,bst:315,max:950,pit:14,yaw:14,g:4.1,mp:.75,me:.6,
 guns:[[2,E,264.6,750,3197,1390,.505,'tur',F,105,'Galdereen S5'],[2,E,264.6,750,3197,1390,.505,'tur',Lf,100,'Galdereen S5'],[2,E,264.6,750,3197,1390,.505,'tur',Rt,100,'Galdereen S5']],mis:[32,4165,1000,0]},
{id:'j89',name:'890 Jump',cls:'capital',crew:8,L:210,B:80,H:45,hull:153200,ar:375360,sh:2160000,reg:39600,fc:4,dp:664,de:616,scm:110,bst:280,max:915,pit:10,yaw:10,g:2.54,mp:.75,me:.6,
 guns:[[2,E,1507.4,100,2799,1152,.606,'tur',U,105,'M6A S4',2],[2,E,1507.4,100,2799,1152,.606,'tur',D,105,'M6A S4',3],seat(PAN(2,'tur',Lf,100),4),seat(PAN(2,'tur',Rt,100),5),[4,P,24.5,1000,1500,1400,.9,'pdc',U,115,'Point defence'],[3,P,24.5,1000,1500,1400,.9,'pdc',D,115,'Point defence']],mis:[40,4390,1000,0]},
// Idris-P: the game destroys the body at 3.6 M of 15.515 M part health, so it carries its own share (kf) instead of the general 40%
{id:'idr',name:'Idris-P',cls:'capital',crew:28,L:243,B:127,H:57.5,hull:15515000,kf:.232,ar:2516085,sh:8448000,reg:154880,fc:4,dp:866,de:832,scm:110,bst:220,max:850,pit:6,yaw:6,g:2.03,mp:.75,me:.6,
 guns:[[2,E,2258.4,100,4003,1112,.605,'tur',F,105,'M7A S5',2],...GAL7(1,3),...REVS],mis:[0,1,1000,0]},
// railgun: charged shot, 622,771 damage twice a minute; range and shot speed are the 4.10 values. The ten Stalker V are size 5 torpedoes
{id:'idm',name:'Idris-M',cls:'capital',crew:28,L:243,B:127,H:57.5,hull:15515000,kf:.232,ar:3019302,sh:8448000,reg:154880,fc:4,dp:909,de:873,scm:110,bst:220,max:850,pit:6,yaw:6,g:2.03,mp:.75,me:.6,
 guns:[[1,P,622771.2,2,11996,939,.923,'fix',F,3,'Destroyer S10'],[2,E,5085.5,100,7284,1048,.601,'tur',F,105,'M9A S7',2],...GAL7(0,3),...REVS],mis:[10,44100,520,1]},
// Idris-K = an Idris-P with the kit: beam (36,750 damage a second over 4 km, fired here as ten pulses a second) and a missile turret in place of the front turret
{id:'idk',name:'Idris-K',cls:'capital',crew:28,L:243,B:127,H:57.5,hull:15515000,kf:.232,ar:2516085,sh:8448000,reg:154880,fc:4,dp:866,de:832,scm:110,bst:220,max:850,pit:6,yaw:6,g:2.03,mp:.75,me:.6,
 guns:[[1,E,3675,600,4000,40000,1,'fix',F,3,'Exodus-10 beam'],...GAL7(1,3),...REVS],mis:[32,7840,1000,0]},
{id:'tal',name:'Retaliator',cls:'bomber',crew:7,L:70.5,B:44,H:13.5,hull:138981,ar:42504,sh:20276,reg:1738.5,fc:1,dp:190,de:198,scm:205,bst:400,max:1100,pit:25,yaw:23,g:3.99,mp:.75,me:.6,
 guns:[seat(PAN(2,'tur',[0,.8,.5],105),2),seat(PAN(2,'tur',[0,-.8,.5],105),3),seat(PAN(2,'tur',[-.6,.6,-.5],105),4),seat(PAN(2,'tur',[.6,.6,-.5],105),5),seat(PAN(2,'tur',[0,-.7,-.6],105),6)],mis:[6,980000,520,1]}
];
// Short-handed versions are ships of their own: same hull, fewer guns manned. id = base id + crew.
// The Paladin's pilot fires the two wing turrets, locked forward, when nobody sits in their seats.
const SHORT={sco:[1],war:[1],cut:[1,2],red:[1,2,3],per:[3,4],ham:[3,5,7],pol:[3,6],msr:[1,3],cor:[1],and:[1],pal:[1,2],cen:[1],s6i:[1,3],gal:[1],j89:[5],idr:[9],idm:[8],idk:[9],tal:[3]};
// Fighters that only take part in the one-on-one ladder and the live fights, not in the big matrix
const BAD=(n,m,d,c)=>[n,E,70.7,750,1734,1495,.51,m,d,c,'Badger S2'],BUL=n=>[n,E,47.2,750,1550,1510,.512,'fix',F,5,'Bulldog S1'],RH=n=>[n,E,176.33,750,2246,1440,.507,'fix',F,5,'Rhino S4'];
const X=(id,name,cls,crew,L,B,H,hull,ar,dp,de,mp,me,sh,reg,scm,bst,max,pit,yaw,g,guns,mis)=>({id,name,cls,crew,L,B,H,hull,ar,sh,reg,fc:1,dp,de,scm,bst,max,pit,yaw,g,mp,me,guns,mis,x:1});
const EXTRA=[
X('bla','Blade','light',1,20.5,16.5,5.5,7950,3036,18,13,.75,.6,7414,1565.2,227,500,1191,70,52,17.11,[[2,E,1289.9,100,2700,1125,.57,'fix',F,5,'Warlord S3'],[2,E,669.2,100,2165,1196,.623,'fix',F,5,'Whip S2']],[8,1470,1100,0]),
X('pit','Pitbull','light',1,6,6,3,1950,1242,8,7,.75,.6,2527,533,232,555,1275,77,62,20.05,[BAD(2,'fix',F,5),BUL(4)],[6,1592.5,1100,0]),
X('sky','Skylark','light',1,7,6.5,3.5,6230,1656,14,12,.75,.95,7020,1482,227,535,1240,70,58,17.02,[BAD(3,'fix',F,5)],[10,1592.5,1100,0]),
X('met','Meteor','medium',1,30,17,7.5,30150,8712,36,32,.75,.95,7414,1565.2,229,570,1405,46,38,15.98,[[2,P,3456,50,3600,1112,.755,'fix',F,5,'Leonids S5'],[4,E,271.5,250,2404,1184,.373,'fix',F,5,'FL-33 S3']],[8,8881,1000,0]),
X('bas','Basher','light',1,13.7,11.3,4.5,5194,1472,13,11,.75,.6,2527,533,220,500,1180,67,50,19.85,[[4,E,68.6,750,1734,1495,.598,'fix',F,5,'Snapper S2'],[2,P,30.2,1600,2166,1345,.676,'fix',F,5,'Deathroll S2']],[4,1592.5,1100,0]),
X('x85','85X','light',1,13,10,2.5,2100,1500,15,13,.85,.7,2246,499,235,540,1250,75,60,16,[BUL(2),BAD(2,'tur',D,105)],[0,1,1000,0]),
X('fur','Fury','light',1,7,5.4,3,5830,1518,8,9,.85,.7,2625,525.2,230,550,1263,69,69,17.68,[BAD(4,'fix',F,5)],[4,3528,1029,0]),
X('m60','M60','light',1,11.5,11,3.5,1300,883,15,13,1.05,.9,2246,499.2,290,550,1600,55,55,22.76,[[4,E,357.2,150,2165,1196,.531,'fix',F,5,'Omnisky VI S2']],[4,1592.5,1100,0]),
X('f8c','F8C Lightning','heavy',1,26,25,8,40200,25047,89,52,.75,.6,14362,3889.6,210,445,1075,42,37,11.72,[PAN(2,'fix',F,5),[2,P,295.1,200,2996,1184,.742,'fix',F,5,'Tarantula S3'],[2,P,197.1,200,2703,1196,.756,'fix',F,5,'Tarantula S2'],BAD(2,'tur',U,105)],[8,3528,1029,0]),
X('hur','Hurricane','heavy',2,24,18.5,6.5,18266,11979,89,52,.75,.6,10138,2607.8,214,480,1125,46,37,10.81,[RH(2),seat(PAN(4,'tur',U,105),2)],[4,3528,1029,0]),
X('com','Sabre Comet','medium',1,24.5,24.5,5,25013,3354,33,29,.75,.6,5250,1107.6,223,480,1235,62,48,10.8,[OM9(2,'fix',F,5),[2,E,121.3,560,1000,1200,.92,'fix',F,5,'PyroBurst S3']],[4,7472,1000,0]),
X('haw','Hawk','light',1,23,17,8,16600,3036,20,11,.75,.6,7414,1565.2,225,490,1217,63,52,13.72,[BAD(4,'fix',F,5)],[0,1,1000,0]),
X('def','Banu Defender','medium',1,24.5,24.5,5,13800,6534,33,29,.75,.6,7373,1896.7,222,480,1175,61,61,12.44,[[4,E,2480.6,24,3595,1036,.86,'fix',F,5,'Singe S3']],[6,3528,1029,0]),
X('gua','Guardian','heavy',1,24.3,16.3,9.1,69200,20700,89,72,.75,.6,10138,2607.8,213,465,1125,45,45,5.31,[[2,E,2258.4,100,4003,1112,.605,'fix',F,5,'M7A S5']],[16,3528,1029,0]),
X('ave','Avenger Titan','light',1,20,15,6.5,11900,2429,18,16,.8,.65,5054,1066,262,610,1425,53,48,10.51,[REV(1,'fix',F,5),OM9(2,'fix',F,5)],[4,3528,1029,0])];
const EVERY=[...SHIPS,...EXTRA];
const ENG={bla:[8.6,16.1,46.54,5.89,195,1.2,20,.2,260,16,9,1,6,5.4,4],pit:[7.5,14,53.58,5.86,220,1.2,20,.2,270,14,6,1,2,3,4],sky:[8.6,16.1,47.18,5.46,212,1.2,20,.2,255,14,8,1,4,1.8,4],met:[8.6,16.1,9.05,3.15,155,1.2,20,.4,235,16,11,1,6,4,4],
bas:[7.5,14,49.7,6.4,205,1.2,20,.2,240,14,8,1,2,3.4,4],x85:[5.8,10.8,30,4,220,1.2,20,.2,265,15,9,1,2,2,4],fur:[5.8,10.8,39.67,0,215,1.2,20,.2,260,15,11,1,1,2.4,4],m60:[5.8,10.8,17.9,4.92,200,1.2,25,.2,295,16,6,1,2,4,4],
f8c:[9.5,17.8,15.13,3.7,150,1.2,20,.7,218,20,11,1,4,3.6,6],hur:[9.5,17.8,12.91,3.93,130,1.2,20,.7,225,18,11,1,4,5.8,4],com:[5.25,9.8,7.03,2.21,160,1.2,20,.5,230,16,11,1,2,4,4],haw:[8.6,16.1,25.92,4.4,190,1.2,20,.2,250,16,10,1,6,4,4],
def:[9.5,17.8,32.68,4.4,170,1.2,20,.5,255,16,11,1,4,6,4],gua:[9.5,17.8,29.51,4.65,130,1.2,20,.7,225,18,12,1,4,3.8,10],ave:[7.5,14,16.9,.09,190,1.2,20,.2,280,15,11,1,6,3.1,4],
wlf:[6.8,12.7,54.77,7.35,210,1.2,20,.2,250,14,9,1,4,.2,4],o25:[8.6,16.1,24.54,4.43,180,1.2,20,.2,270,16,11,1,6,1.8,4],m80:[8.3,15.4,19.34,3.88,150,1.2,20,.6,250,22,9,1,6,3.9,4],sco:[9.5,17.8,11.15,4.46,145,1.2,20,.6,235,18,9,1,4,6,4],
buc:[7.5,14,25.1,4.09,155,1.2,25,.4,260,17,11,1,2,2.3,4],arw:[8.6,16.1,11.86,5.08,205,1.2,20,.2,265,16,11,1,3,2.2,4],gla:[8.6,16.1,22.05,.4,200,1.2,20,.2,268,16,11,1,6,2.1,4],
sab:[5.25,9.8,7.03,2.21,160,1.2,20,.5,230,16,11,1,2,4,4],f7a:[8.6,16.1,17.82,5.01,143,1.2,20,.5,249,20,11,1,6,6,4],war:[9.5,17.8,14.43,3.54,124,1.2,20,.7,220,20,14,1,8,6,6],cut:[8.3,15.4,29.21,1.23,110,1.2,20,.7,230,18,12,2,3,4.2,6],
ecl:[4.8,8.9,12.35,.45,115,1.2,20,.6,215,13,7,1,2,1.2,4],red:[9.5,17.8,11,3.87,115,1.2,20,1,215,30,13,2,8,5.8,8],per:[10.4,19.5,8.59,1.97,25,1.5,20,1.1,160,30,20,3,10,3.3,10],mar:[7.5,14,30.7,4.73,160,1.2,20,.5,250,16,8,1,4,4,4],ion:[9.5,17.8,10.53,3.32,105,1.2,20,.7,210,24,20,1,8,2.93,6],inf:[9.5,17.8,10.53,3.32,105,1.2,20,.7,210,24,20,1,8,.1,6],
msr:[9.1,16.9,4.61,3.35,53,1.2,20,.9,218,24,13,2,5,6,6],cor:[9.1,16.9,10.76,2.48,44,1.2,20,.9,205,22,12,2,4,10,6],and:[9.1,16.9,5.98,3,45,1.2,20,.9,200,22,12,2,4,8,6],pal:[9.1,16.9,9.81,2.52,45,1.2,20,.9,200,33,16,2,5,7.8,6],
cen:[9.1,16.9,12.79,2.61,35,1.5,20,1.1,191,24,16,2,8,4,6],s6i:[9.1,16.9,10.38,2.19,30,1.5,20,1.1,185,24,16,3,10,8,8],gal:[9.1,16.9,10.3,1.8,23,1.5,20,1.1,160,28,16,3,8,4,10],j89:[9.2,17.1,4.72,1.52,15,1.5,20,4,115,27,18,4,12,10,10],idr:[9.5,17.8,6.58,1.52,11,1.5,1500,1.3,125,38,22,5,12,10,10],idm:[9.5,17.8,6.58,1.52,11,1.5,1500,1.3,125,38,22,5,12,10,10],idk:[9.5,17.8,6.58,1.52,11,1.5,1500,1.3,125,38,22,5,12,10,10],tal:[9.5,17.8,12.16,2.87,55,1.5,20,.9,206,24,14,2,8,8,6],
ham:[10.4,19.5,10.91,2.05,30,1.5,20,1.1,170,30,20,3,10,10,8],pol:[10.4,19.5,3.26,1.62,14,1.5,20,1.3,155,27,15,5,6,10,10]};
EVERY.forEach(s=>{const e=ENG[s.id];[s.dh,s.dd,s.mg,s.rg,s.rol,s.bt,s.bc,s.bd,s.bb,s.pg,s.pr,s.pl,s.ps,s.pw,s.pe]=e});
// ---- hit zones: boxes in shares of real width, height and length [cx,cy,cz, hx,hy,hz]; both sides where cx>0
const SL={wlf:[.2,.26,.04],o25:[.15,.3,-.02],m80:[.16,.34,-.12],sco:[.13,.2,0],bla:[.13,.4,-.2],pit:[.26,.3,-.05],sky:[.22,.28,-.05],met:[.16,.26,-.04],bas:[.2,.32,-.08],x85:[.16,.34,-.15],fur:[.26,.25,.05],m60:[.17,.36,-.12],f8c:[.17,.34,-.06],hur:[.2,.3,0],com:[.17,.2,.02],haw:[.16,.3,.02],def:[.12,.26,.12],gua:[.24,.3,0],ave:[.17,.34,-.1],buc:[.13,.3,-.12],arw:[.15,.42,-.2],gla:[.12,.32,-.1],sab:[.17,.2,.02],f7a:[.17,.36,-.06],war:[.12,.28,-.02],cut:[.2,.34,-.05],ecl:[.13,.12,-.22],red:[.17,.3,0],mar:[.2,.34,-.04],ion:[.16,.34,-.06],inf:[.16,.34,-.06],msr:[.2,.3,.02],cor:[.17,.34,-.05],and:[.22,.2,-.1],pal:[.2,.26,0]};
// large ships: hull half-width, then extra blocks [cx,cy,cz, hx,hy,hz] used for both the hit boxes and the drawn hull
const isBig=s=>s.crew>=6||s.L>=75,BW={per:.2,ham:.17,pol:.2,cen:.17,s6i:.16,gal:.2,j89:.19,idr:.17,idm:.17,idk:.17,tal:.13},PODS={cen:[[.33,.05,-.2,.1,.2,.2],[.2,-.02,.04,.1,.1,.12]],s6i:[[.27,-.04,-.24,.15,.09,.18],[.42,-.04,-.33,.06,.06,.11]],gal:[[.33,-.05,-.14,.12,.22,.28],[.28,.05,.24,.05,.12,.12]],j89:[[.29,-.05,-.22,.14,.1,.2],[.42,-.05,-.32,.06,.06,.12]],idr:[[.29,0,-.22,.13,.16,.17],[.44,0,-.24,.04,.1,.12],[.24,0,.18,.06,.1,.1]],idm:[[.29,0,-.22,.13,.16,.17],[.44,0,-.24,.04,.1,.12],[.24,0,.18,.06,.1,.1]],idk:[[.29,0,-.22,.13,.16,.17],[.44,0,-.24,.04,.1,.12],[.24,0,.18,.06,.1,.1]],tal:[[.3,0,-.12,.18,.09,.11],[.2,0,-.34,.06,.2,.13]]};
const BX={};EVERY.forEach(s=>{const f=s.id,o=[];const add=(x,y,z,a,b,c)=>{o.push([x,y,z,a,b,c]);if(x>0)o.push([-x,y,z,a,b,c])};
 if(!isBig(s)){const[w,ch,sw]=SL[f];
  add(0,0,-.17,w,.33,.25);add(0,0,.29,w*.62,.22,.21);const c=ch*1.25;add(.21,0,-.34+sw*.3+c*.45,.1,.07,c*.42);add(.4,.02,-.34+sw*.8+c*.3,.1,.06,c*.26);
  if(/war|red|cut|msr|cor|and|pal/.test(f))add(.3,0,-.19,.07,.29,.21)}
 else{const w=BW[f];for(const b of PODS[f]||[])add(...b);add(0,0,-.17,w*.97,.29,.27);add(0,0,.3,w*.62,.18,.2);add(0,.36,-.2,w*.45,.1,.14);
  if(f==='ham'){add(0,0,.265,.48,.075,.065);add(.42,0,.265,.06,.17,.095);add(.28,0,-.24,.095,.14,.16)}
  if(f==='per')add(.315,-.05,-.12,.1,.2,.33);if(f==='pol'){add(.31,.02,-.16,.12,.18,.25);add(.42,0,.05,.04,.085,.15)}}
 BX[f]=o.map(b=>[b[0]*s.B,b[1]*s.H,b[2]*s.L,b[3]*s.B,b[4]*s.H,b[5]*s.L])});
const BY={};EVERY.forEach((s,i)=>{s.i=i;s.base=s.id;s.full=s.crew;s.rad=Math.max(s.L,s.B)/2;s.big=isBig(s);s.nose=s.big&&s.guns.some(g=>g[7]==='fix');s.ra=s.big?s.nose?2:1:s.cls==='light'?7:s.cls==='medium'?5:3;s.tag='';BY[s.id]=s});
const ALL=[...SHIPS];for(const b in SHORT)SHORT[b].forEach(n=>{const f=BY[b],v={...f,id:b+n,crew:n,guns:f.guns.map(g=>b==='pal'&&g[11]>2&&g[11]>n?[...g.slice(0,7),'fix',F,5,g[10]]:g).filter(g=>(g[11]||0)<=n)};BY[v.id]=v;ALL.push(v)});
{const f=BY.hur,v={...f,id:'hur1',crew:1,guns:f.guns.slice(0,1)};BY.hur1=v;EXTRA.push(v)}
[...ALL,...EXTRA].forEach((s,i)=>{s.n=i;const need=Math.max(1,...s.guns.map(g=>g[11]||0));s.spare=s.crew-need;s.engs=Math.sqrt(s.spare);s.extra=need-1+s.engs;s.label=s.full>1?s.name+' ('+s.crew+(s.crew===s.full?' crew, full)':' of '+s.full+' crew)'):s.name;s.short=s.full>1?s.name+' '+s.crew+'/'+s.full:s.name});
const DEF={mm:1,e:1,p:1,m:1,sh:1,reg:1,ar:1,def:1,abs:.8,kill:.4,delay:1,mhp:1,mcp:0,rep:0,srs:0,pw:1,hk:.5,man:1,tur:60,dec:.3,trk:2,ant:.4,f6:1,lrn:1};
// Best tactic each non-capital pilot found, [combat speed m/s, share of gun range], per flight model
// Trained pilots have twelve habits instead of two: [speed, range, break off below this shield, return above it, distance to run to (m),
// longest attack (s), boost kept in reserve (s), weaving, seconds between direction changes, decoupled share, chance to chase the tail, press home when the enemy is this much weaker,
// only leave once the enemy's nose is this many degrees off, share of attacks flown on boost]
{const keys=[...new Set([...ALL,...EXTRA].flatMap(Object.keys))].sort(),C=new Map(),cn=s=>{if(!C.has(s)){const o={};for(const k of keys)o[k]=s[k]===undefined?0:s[k];C.set(s,o)}return C.get(s)};for(const A of[SHIPS,EXTRA,EVERY,ALL])A.forEach((s,i)=>A[i]=cn(s));for(const k in BY)BY[k]=cn(BY[k])}
let TAC={cap:{},free:{},team:{},old:{cap:{},free:{}}};
const G=9.81,DT=1/30;
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const len=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const add3=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const nrm=a=>{const l=len(a)||1e-9;return[a[0]/l,a[1]/l,a[2]/l]};
const lead=(from,vf,to,vt,sp)=>{const r=sub(to,from),v=sub(vt,vf);const a=dot(v,v)-sp*sp,b=2*dot(r,v),c=dot(r,r);let t;
 if(Math.abs(a)<1e-3)t=-c/b;else{const d=b*b-4*a*c;if(d<0)return null;const q=Math.sqrt(d),t1=(-b-q)/(2*a),t2=(-b+q)/(2*a);t=t1>0&&t2>0?Math.min(t1,t2):Math.max(t1,t2)}
 if(!(t>0))return null;return{t,d:nrm([r[0]+v[0]*t,r[1]+v[1]*t,r[2]+v[2]*t])}};

function create(A,B,tune,seed,live){
 const T={...DEF,...tune},R=rng(seed),gs=()=>{const u=1-R();return Math.sqrt(-2*Math.log(u))*Math.cos(6.2831853*R())};
 const nf=d=>d.fc===4?(T.f6?6:4):T.f6===2?6:1;
 const S={t:0,ships:[],shots:[],mis:[],ev:[],done:0,win:-1,T,seed,st:[{fired:0,hit:0,defl:0},{fired:0,hit:0,defl:0}],kills:[]};
 const big=[...A,...B].some(id=>BY[id].big),sep=big?7000:4500;
 [A,B].forEach((L,k)=>L.forEach((id,j)=>{const d=BY[id],n=L.length,sg=k?1:-1,a=j*2.399+k,q=Math.sqrt(j)*(d.rad*2.2+70);
  const pos=[Math.cos(a)*q+(k?300:-300),Math.sin(a)*q*.6,sg*(sep/2+R()*200)],f=[0,0,-sg];
  const tt=T.lrn===2?(k?TAC.old:TAC):T.lrn===3?(k?TAC:TAC.old):T.lrn?TAC:TAC.old,tac=T['tac'+k]||n>1&&T.mm&&tt===TAC&&TAC.team[d.base]||(T.mm?tt.cap:tt.free)[d.base]||[T.mm?1:230,.4];
  S.ships.push({d,k,id:S.ships.length,p:pos,v:[0,0,-sg*d.scm*.8],a:[0,0,0],f,u:[0,1,0],w:0,pp:pos.slice(),pf:f.slice(),pu:[0,1,0],
   fc:nf(d),px:1+T.mcp*d.extra,sh:Array(nf(d)).fill(d.sh*T.sh/nf(d)*(1+T.mcp*d.extra)),sm:d.sh*T.sh/nf(d)*(1+T.mcp*d.extra),shT:Array(nf(d)).fill(-99),pS:1,pW:1,pE:1,pt:R(),bw:0,ar:d.ar*T.ar*(1+T.mcp*d.extra),am:d.ar*T.ar*(1+T.mcp*d.extra),hd:0,hm:d.hull*(d.kf||1)*(d.kf?T.kill/.4:T.kill)*(1+T.mcp*d.extra),dead:0,
   tg:null,tt:0,orb:nrm([R()-.5,R()-.5,.1]),ot:0,ext:0,boost:d.bc>100?d.bc:20,bo:0,mis:d.mis[0],mt:2+R()*3,aim:null,first:-1,upT:0,tac,dmg:0,kl:0,
   maxA:Math.max(...d.guns.map(g=>g[2]*(g[1]===E?T.e:T.p))),
   g:d.guns.map(g=>({g,c:6,acc:0,tg:null,tt:R(),dir:null,cone:Math.cos(g[9]*Math.PI/180),rng:g[4]}))})}));
 const gunR=s=>{let r=0,w=0;for(const g of s.d.guns)if(g[7]!=='pdc'){const p=g[0]*g[2]*g[3];r+=p*Math.min(g[4],s.d.big?5000:2600);w+=p}return r/w};
 S.ships.forEach(s=>s.R=gunR(s)*(s.d.big?.6:s.tac[1]));
 const local=(s,v)=>{const r=cross(s.u,s.f);return[dot(v,r),dot(v,s.u),dot(v,s.f)]};
 const world=(s,l)=>{const r=cross(s.u,s.f),u=s.u,f=s.f;return[r[0]*l[0]+u[0]*l[1]+f[0]*l[2],r[1]*l[0]+u[1]*l[1]+f[1]*l[2],r[2]*l[0]+u[2]*l[1]+f[2]*l[2]]};
 const shf=s=>{let a=0;for(const x of s.sh)a+=x;return a/(s.sm*s.fc)};
 // shield part that takes a hit: 0 front, 1 back, 2 left, 3 right, 4 top, 5 bottom
 const face=(s,h)=>{if(s.fc===1)return 0;const x=Math.abs(h[0]/s.d.B),y=s.fc===6?Math.abs(h[1]/s.d.H):0,z=Math.abs(h[2]/s.d.L);return z>=x&&z>=y?(h[2]>0?0:1):x>=y?(h[0]>0?2:3):h[1]>0?4:5};
 function damage(s,alpha,n,ty,ld,by){ // ty 'e' | 'p'
  if(s.dead)return 0;
  if(s.first<0)s.first=S.t;
  const k=face(s,ld);
  const tot=alpha*n;let pass=tot,sh=s.sh[k];s.shT[k]=Math.max(s.shT[k],S.t+s.d.dh*T.delay);
  if(sh>0){const fr=sh/s.sm,r=ty===E?.35+.1*fr:.4+.1*fr,ab=ty===E?1:T.abs*fr;let want=tot*ab,took=want*(1-r);
   if(took>sh){want*=sh/took;took=sh}
   s.sh[k]=sh-took;if(s.sh[k]<1){s.sh[k]=0;s.shT[k]=S.t+s.d.dd*T.delay}pass=tot-want;if(took>0)by.dmg+=took}
  if(pass<=tot*.001)return 1;
  let hu=pass;
  if(s.ar>0){const af=s.ar/s.am,per=alpha*pass/tot;
   if(per<(ty===E?s.d.de:s.d.dp)*T.def*af)return 2;
   const m=ty===E?s.d.me:s.d.mp,ef=pass*m;if(ef>s.ar){hu=(ef-s.ar)/m+s.ar*(1-af);s.ar=0}else{s.ar-=ef;hu=ef*(1-af)}
   by.dmg+=ef}
  s.hd+=hu;by.dmg+=hu;
  if(s.hd>=s.hm){s.dead=S.t;by.kl++;S.kills.push({id:s.d.id,by:by.d.id,k:s.k,ttk:S.t-s.first,up:s.upT/Math.max(S.t-s.first,DT)});if(live)S.ev.push({y:'kill',s,by})}
  return 3}
 const foes=k=>S.ships.filter(s=>s.k!==k&&!s.dead);
 function pick(s){let b=null,bs=-1e9;for(const o of S.ships)if(o.k!==s.k&&!o.dead){const d=len(sub(o.p,s.p));
   let v=-d/1500-(o.hd/o.hm<1?0:0)+(1-shf(o))*.8+o.hd/o.hm*1.2+(o.tg===s?.4:0)+(o===s.tg?.6:0);
   if(s.d.mis[3]&&s.mis>0&&o.d.big)v+=5;if(!o.d.big&&s.maxA*.9<Math.min(o.d.dp,o.d.de))v-=3;if(o.d.big&&s.maxA*.9<Math.min(o.d.dp,o.d.de)*T.def)v-=4;
   for(const m of S.ships)if(m!==s&&m.k===s.k&&!m.dead&&m.tg===o)v-=.25;
   if(v>bs){bs=v;b=o}}return b}
 // ---- power: what is left after life support and the radar and cooler share goes to shields, weapons and engines
 function power(s){const d=s.d,av=Math.max(3,d.pg-d.pl-d.pr*T.hk),mx=[d.ps,d.pw,d.pe],tot=mx[0]+mx[1]+mx[2],a=[0,0,0];
  if(av>=tot){s.pS=s.pW=s.pE=1;return}
  if(!(T.pw===1||(T.pw===2&&s.k===0||T.pw===3&&s.k===1))){s.pS=s.pW=s.pE=av/tot;return} // fixed balance
  const f=shf(s),rec=S.t>Math.min(...s.shT)&&f<.97,dry=s.g.some(m=>m.g[1]===E&&m.c<4);
  const o=s.ext>0?[2,0,1]:rec&&(f<.6||!dry)?[0,1,2]:!s.d.big&&s.boost<6&&!dry?[2,1,0]:[1,0,2];
  let l=av;for(const i of o){a[i]=Math.min(mx[i],1,l);l-=a[i]}for(const i of o){const q=Math.min(mx[i]-a[i],l);a[i]+=q;l-=q}
  s.pS=a[0]/mx[0];s.pW=a[1]/mx[1];s.pE=a[2]/mx[2]}
 function step(){
  const ships=S.ships;S.t+=DT;
  for(const s of ships){s.sa=s.sa?s.sa.map((x,i)=>x+(s.a[i]-x)*DT/.3):s.a.slice();s.pp=s.p;s.pf=s.f;s.pu=s.u;const d=s.d;
   if(s.dead){s.p=[s.p[0]+s.v[0]*DT,s.p[1]+s.v[1]*DT,s.p[2]+s.v[2]*DT];const ax=nrm([.3,1,.2]),w=(d.big?.03:.5)*DT;s.f=nrm(sub(s.f,cross(s.f,ax).map(x=>x*w)));s.u=nrm(sub(s.u,s.f.map(x=>x*dot(s.u,s.f))));s.a=[0,0,0];continue}
   if(s.first>=0&&shf(s)>.05)s.upT+=DT;
   if((s.pt-=DT)<0){s.pt=.8;power(s)}
   const rq=s.pS<.12?0:Math.min(1,.7+.3*Math.max(0,(s.pS-.333)/.667));
   for(let k=0;k<s.fc;k++)if(S.t>s.shT[k])s.sh[k]=Math.min(s.sm,s.sh[k]+d.reg*T.reg*s.px*rq/s.fc*DT);
   // engineers (crew without a gun; each further one adds less): patch armor and hull, and put strength back into the weakest shield part, also under fire
   if(T.rep&&d.engs&&s.first>=0){const q=T.rep*d.engs/60*DT;s.ar=Math.min(s.am,s.ar+s.am*q);s.hd=Math.max(0,s.hd-s.hm*q)}
   if(T.srs&&d.engs){let k=0;for(let i=1;i<s.fc;i++)if(s.sh[i]<s.sh[k])k=i;s.sh[k]=Math.min(s.sm,s.sh[k]+T.srs*d.engs/60*DT*s.sm*s.fc)}
   if(!s.tg||s.tg.dead||(s.tt-=DT)<0){s.tg=pick(s);s.tt=2+R()*2}
   const o=s.tg;if(!o)continue;
   const rel=sub(o.p,s.p),dist=len(rel),dir=[rel[0]/dist,rel[1]/dist,rel[2]/dist];
   // ---- where the pilot wants to go
   const th=s.tac,LP=!d.big&&th.length>2;
   if((s.ot-=DT)<0){s.ot=d.big?9+R()*9:LP?th[8]*(.6+R()*.8):d.cls==='light'?.6+R()*1.2:1.2+R()*2.2;const q=[gs(),gs()*.7,gs()];s.orb=nrm(sub(q,dir.map(x=>x*dot(q,dir))));s.dc=R()<(LP?th[9]*T.dec/.3:T.dec);s.tl=!LP||R()<th[10];s.ab=LP&&R()<th[13];s.jk=[gs()*.35,gs()*.35,gs()*.35]}
   // An agile ship works round behind a slower-turning one: slide away from where its nose is pointing
   const tail=!d.big&&d.pit>o.d.pit*1.15&&dist<3500&&s.tl;
   if(tail){let q=sub(o.f.map(x=>-x),dir.map(x=>-x*dot(o.f,dir)));const l=len(q);q=l>.08?q.map(x=>x/l):s.orb;q=add3(q,s.jk);s.orb=nrm(add3(s.orb.map(x=>x*(1-DT*3)),nrm(sub(q,dir.map(x=>x*dot(q,dir)))).map(x=>x*DT*3)))}
   let cap=T.mm?d.scm:d.max,boost=0,want=T.mm?d.scm*s.tac[0]:Math.min(d.max,s.tac[0]);
   let rg=Math.max(s.R,o.d.rad*1.6+150);
   if(d.mis[3]&&!d.big&&s.mis>0&&o.d.big)rg=6000;
   const sf=shf(s);
   if(LP){ // hit and run: when to leave, how far to go, when to come back
    const hp=q=>(q.sm*shf(q)+q.ar+q.hm-q.hd)/(q.sm*q.fc+q.am+q.hm);
    if(s.ext<=0){if(dist<d.guns[0][4])s.at=(s.at||0)+DT;if((sf<th[2]||s.at>th[5])&&sf<.98&&hp(o)>=hp(s)*th[11]&&-dot(o.f,dir)<Math.cos(th[12]*Math.PI/180)){s.ext=1;s.xt=0;s.at=0;s.sorties=(s.sorties|0)+1}}
    else{s.xt+=DT;if(sf>th[3]&&s.xt>1||s.xt>45)s.ext=0}
    s.hold=s.ext>0&&dist>th[4]}
   if(!LP&&!d.big&&s.ext<=0&&sf<.12&&s.hd/s.hm>.12&&s.hd/s.hm<.9&&(s.exn|0)<4){s.ext=14;s.exn=(s.exn|0)+1}
   let vd,face;
   if(LP&&s.hold){const c=T.mm?d.scm:want;vd=[0,1,2].map(i=>(-dir[i]*.6+s.orb[i]*.5)*c);face=null}
   else if(s.ext>0){if(!LP){s.ext-=DT;if(sf>.75)s.ext=0}vd=[0,1,2].map(i=>(-dir[i]+s.orb[i]*(LP?th[7]:.55)));vd=nrm(vd);const sp=T.mm?d.bst:d.max;vd=vd.map(x=>x*sp);boost=1;face=vd}
   else{const er=dist-rg,cl=Math.max(-1,Math.min(1,er/(d.big?1500:450)));
    if(er>(d.big?2500:1200)&&(!LP||s.boost>th[6])){boost=1}
    const sp=er>1200?(T.mm?(boost?d.bst:d.scm):Math.min(d.max,Math.max(want,Math.sqrt(2*d.g*G*.5*er)))):want;
    const tn=Math.sqrt(Math.max(0,1-cl*cl*.85));vd=[0,1,2].map(i=>(dir[i]*cl+s.orb[i]*tn)*sp+(T.mm?0:o.v[i]*.35));
    face=null;
    if(!d.big){
     // Coupled: the ship goes where the nose points, the pilot has throttle plus strafe. Decoupled: free drift, used for some moves and just after a pass.
     const nose=dot(s.f,dir),pass=dist<rg*.8&&nose<.5;if(pass&&s.pz!==1){s.pz=1;if(R()<Math.min(1,(LP?th[9]*T.dec/.3:T.dec)*2)){s.dc=1;s.ot=2.5}}if(!pass)s.pz=0;
     if(LP&&s.ab&&s.boost>th[6]&&!s.bw){boost=1;if(T.mm)want=d.bst*Math.min(1,s.tac[0]*1.1)}
     if(!s.dc){const near=Math.max(0,Math.min(1,(dist-rg*.35)/(rg*.9))),thr=er>1200?sp:want*(.5+.5*near);
      const sv=s.orb.map((x,i)=>x-s.f[i]*dot(s.orb,s.f)),sl=len(sv)||1,str=want*(LP?th[7]:tail?.65:.45)*(er>1200?(dist<3500?.7:.2):1);
      vd=[0,1,2].map(i=>s.f[i]*thr+sv[i]/sl*str)}}}
   for(const q of ships)if(q!==s){const r=sub(s.p,q.p),l=len(r),m=d.rad+q.d.rad+60;if(l<m*2){const w=(m*2-l)/m*180;vd=[vd[0]+r[0]/l*w,vd[1]+r[1]/l*w,vd[2]+r[2]/l*w]}}
   // ---- thrusters: main engine along the nose, manoeuvring at 55% in every other direction
   const bm=d.bc*(.5+.5*s.pE);if(boost&&s.boost>0&&!s.bw){s.boost-=DT;s.bl=S.t;if(s.boost<=0)s.bw=1}else{boost=0;if(S.t-(s.bl||-9)>d.bd)s.boost=Math.min(bm,s.boost+DT*.75*s.pE);if(s.boost>4)s.bw=0}
   s.bo=boost;if(T.mm&&boost){const c=dot(nrm(s.v),s.f);cap=d.scm+(c>0?(d.bst-d.scm)*c:Math.max(0,d.bb-d.scm)*-c)}
   const vl=len(vd);if(vl>cap){const q=cap/vl;vd=vd.map(x=>x*q)}
   let ac=[0,1,2].map(i=>(vd[i]-s.v[i])*1.6);const la=local(s,ac),mn=d.mg/3*G*T.man*(boost?1.2:1),fr=la[2]>0?Math.max(mn,d.g*G*(boost?1.2:1)):d.rg*G+mn,ov=Math.hypot(la[0]/mn,la[1]/mn,la[2]/fr);
   if(ov>1)ac=ac.map(x=>x/ov);
   const kA=Math.min(1,DT*(d.big?1.5:6));s.a=[0,1,2].map(i=>s.a[i]+(ac[i]-s.a[i])*kA);
   s.v=[0,1,2].map(i=>s.v[i]+s.a[i]*DT);
   s.p=[0,1,2].map(i=>s.p[i]+s.v[i]*DT);
   // ---- nose
   const g0=d.guns[0],lt=Math.min(3,dist/g0[5]),lh=.5*T.ant*lt*lt,oa=o.sa||o.a,ld=lead(s.p,s.v,[o.p[0]+oa[0]*lh,o.p[1]+oa[1]*lh,o.p[2]+oa[2]*lh],o.v,g0[5]);s.aim=ld?ld.d:dir;s.aimT=ld?ld.t:1;
   if(!face){if(dist>g0[4]*1.4&&!d.big)face=nrm(sub(vd,s.v)).map((x,i)=>x*.3+dir[i]);
    else if(d.base==='ham'){const sd=nrm(cross(dir,[0,1,0])),sg=dot(sd,s.f)>0?1:-1;face=sd.map((x,i)=>x*sg*.8+dir[i]*.6)}else face=s.aim}
   face=nrm(face);
   const cs=Math.max(-1,Math.min(1,dot(s.f,face))),an=Math.acos(cs),lf=local(s,face),lh2=Math.hypot(lf[0],lf[1])||1,qm=boost?d.bt:1,mr=Math.PI/180*qm/Math.hypot(lf[0]/lh2/d.yaw,lf[1]/lh2/d.pit),des=Math.min(mr,an*(d.big&&!d.nose?1:5));
   s.w+=(des-s.w)*Math.min(1,DT*d.ra);s.w=Math.min(s.w,mr);const st=Math.min(an,s.w*DT);
   if(an>1e-4){const pr=nrm(sub(face,s.f.map(x=>x*cs))),c=Math.cos(st),q=Math.sin(st);s.f=nrm([0,1,2].map(i=>s.f[i]*c+pr[i]*q))}
   s.u=nrm(sub(s.u,s.f.map(x=>x*dot(s.u,s.f))));
   // roll so the faster pitch axis does the turning, limited by the ship's roll rate
   let uw=[0,1,0];if(!d.big){uw=an>.2?sub(face,s.f.map(x=>x*cs)):[s.a[0]*.012,1+s.a[1]*.012,s.a[2]*.012];if(an>.2&&dot(uw,s.u)<0)uw=uw.map(x=>-x)}
   uw=sub(uw,s.f.map(x=>x*dot(uw,s.f)));if(len(uw)>1e-3){uw=nrm(uw);const cr=Math.max(-1,Math.min(1,dot(s.u,uw))),ra=Math.acos(cr),rs=Math.min(ra*DT*(d.big?.5:4),d.rol*qm*Math.PI/180*DT);if(ra>1e-3){const pr=nrm(sub(uw,s.u.map(x=>x*cr)));if(len(pr)>.5)s.u=nrm([0,1,2].map(i=>s.u[i]*Math.cos(rs)+pr[i]*Math.sin(rs)))}}
   // ---- missiles
   if(s.mis>0&&(s.mt-=DT)<0){const tor=d.mis[3],ok=tor?(o.d.big&&dist<9000):(dist<5500&&dist>500);
    if(ok&&(d.big||dot(s.f,dir)>.85)){const n=Math.min(s.mis,tor?(d.big?2:1):(d.big?4:2));s.mis-=n;s.mt=tor?6:9+R()*5;
     for(let i=0;i<n;i++){const up=world(s,[i%2?1:-1,d.big?1:-.4,.3]);S.mis.push({p:s.p.slice(),v:[0,1,2].map(j=>s.v[j]+up[j]*60+s.f[j]*40),o,by:s,k:s.k,dm:d.mis[1]*T.m*s.px,sp:d.mis[2],tor,t:0,hp:(tor?2500:500)*T.mhp,fl:0,pr:s.p.slice()})}}
    else s.mt=1}
  }
  // ---- shots
  let w=0;for(const b of S.shots){const nx=b.x+b.vx*DT,ny=b.y+b.vy*DT,nz=b.z+b.vz*DT;let hit=0;
   if(b.mi){if(b.mi.hp>0){const m=b.mi,rx=m.p[0]-b.x,ry=m.p[1]-b.y,rz=m.p[2]-b.z,vv=(b.vx-m.v[0]),vy=(b.vy-m.v[1]),vz=(b.vz-m.v[2]),q=vv*vv+vy*vy+vz*vz,t=Math.max(0,Math.min(DT,(rx*vv+ry*vy+rz*vz)/q)),ex=rx-vv*t,ey=ry-vy*t,ez=rz-vz*t;if(ex*ex+ey*ey+ez*ez<49){m.hp-=b.al*b.n;hit=1;if(live)S.ev.push({y:'imp',p:[nx,ny,nz],c:2})}}}
   else for(const s of ships){if(s.k===b.k)continue;const rx=b.x-s.pp[0],ry=b.y-s.pp[1],rz=b.z-s.pp[2],rr=s.d.rad+b.far;if(rx*rx+ry*ry+rz*rz>rr*rr)continue;
    const dx=(b.vx-s.v[0])*DT,dy=(b.vy-s.v[1])*DT,dz=(b.vz-s.v[2])*DT,o=local(s,[rx,ry,rz]),q=local(s,[dx,dy,dz]);let t=2;for(const c of BX[s.d.base]){let a=0,z=1;for(let i=0;i<3;i++){const p=o[i]-c[i],h=c[i+3];if(Math.abs(q[i])<1e-6){if(Math.abs(p)>h){z=-1;break}}else{let u=(-h-p)/q[i],v=(h-p)/q[i];if(u>v){const w=u;u=v;v=w}if(u>a)a=u;if(v<z)z=v;if(a>z)break}}if(a<=z&&a<t)t=a}
    if(t<=1){const h=[o[0]+q[0]*t,o[1]+q[1]*t,o[2]+q[2]*t];hit=1;if(s.dead)break;const r=damage(s,b.al,b.n,b.ty,h,b.by);S.st[b.k].hit+=b.n;if(r===2)S.st[b.k].defl+=b.n;if(live)S.ev.push({y:'hit',s,h,r,p:[b.x+b.vx*DT*t,b.y+b.vy*DT*t,b.z+b.vz*DT*t],big:b.al>1000});break}}
   b.x=nx;b.y=ny;b.z=nz;b.l-=DT;if(!hit&&b.l>0)S.shots[w++]=b}S.shots.length=w;
  // ---- missiles
  w=0;for(const m of S.mis){m.t+=DT;m.pr=m.p;let gone=0;const o=m.o,r=sub(o.pp,m.p),l=len(r);
   if(m.hp<=0){gone=1;if(live)S.ev.push({y:'pop',p:m.p})}
   else if(o.dead){const n=pickM(m);if(n)m.o=n;else gone=1}
   else{if(!m.fl&&l<1400){m.fl=1;if(live)S.ev.push({y:'flare',s:o});if(R()<(m.tor?.1:o.d.big?.25:.5))m.lost=1}
    const sp=len(m.v),L=lead(m.p,[0,0,0],o.p,o.v,Math.max(sp,200)),wd=L?L.d:nrm(r),tv=wd.map(x=>x*m.sp),dv=sub(tv,m.v),dl=len(dv),am=(m.tor?14:32)*G*DT;
    if(m.t>.5){if(!m.lost){const q=Math.min(1,am/dl);m.v=[0,1,2].map(i=>m.v[i]+dv[i]*q)}}
    const rv=sub(m.v,o.v),q=dot(rv,rv),t=Math.max(0,Math.min(DT,dot(r,rv)/q)),c=[0,1,2].map(i=>r[i]-rv[i]*t);
    if(len(c)<Math.min(o.d.rad*.75,40)+4){gone=1;const h=local(o,sub(m.p,o.p));damage(o,m.dm,1,P,h,m.by);if(live)S.ev.push({y:'boom',p:m.p,tor:m.tor,s:o,h})}
    m.p=[0,1,2].map(i=>m.p[i]+m.v[i]*DT)}
   if(!gone&&m.t<(m.tor?22:12))S.mis[w++]=m}S.mis.length=w;
  for(const s of ships){if(s.dead||!s.tg)continue;const d=s.d,o=s.tg;
   // ---- guns
   for(const m of s.g){const g=m.g,ty=g[1],al=g[2]*(ty===E?T.e:T.p);const rf=6/Math.max(.4,6*(1-g[6])/g[6]-.8);if(S.t-(m.ls||-9)>.8)m.c=Math.min(6,m.c+DT*rf*(ty===E?Math.max(.1,s.pW):1));m.dir=null;let tp,tv,tr,mi=null;
    if(g[7]==='fix'){tp=o.p;tv=o.v;m.tg=o}
    else{if((m.tt-=DT)<0){m.tt=.6+R()*.5;let b=null,bs=1e9;
      if(g[7]==='pdc'||(d.big&&al<300))for(const x of S.mis)if(x.k!==s.k&&x.hp>0){const l=len(sub(x.p,s.p));if(l<g[4]*1.15&&l<bs){const w=world(s,g[8]);if(dot(w,sub(x.p,s.p))/l>m.cone){bs=l-(x.tor?400:0);b=x}}}
      if(!b){bs=1e9;for(const x of ships)if(x.k!==s.k&&!x.dead){const r=sub(x.p,s.p),l=len(r);if(l<g[4]*1.1){const w=world(s,g[8]);if(dot(w,r)/l>m.cone){let q=l+(al<(ty===E?x.d.de:x.d.dp)*T.def*(x.ar/x.am)?3000:0)-(al>3000&&x.d.big?6000:0);if(q<bs){bs=q;b=x}}}}}
      m.tg=b}
     if(!m.tg||m.tg.dead||m.tg.hp<=0){m.tg=null;m.acc=0;continue}tp=m.tg.p;tv=m.tg.v;mi=m.tg.o?m.tg:null}
    let L=lead(s.p,s.v,tp,tv,g[5]);if(!L){continue}
    const ta=m.tg.sa;if(ta&&!mi&&L.t<4){const h=.5*L.t*L.t*T.ant;L=lead(s.p,s.v,[tp[0]+ta[0]*h,tp[1]+ta[1]*h,tp[2]+ta[2]*h],tv,g[5])||L}
    if(L.t*g[5]>g[4]*1.02){m.acc=Math.min(m.acc,.5);continue}
    const md=g[7]==='fix'?s.f:world(s,g[8]);if(dot(md,L.d)<m.cone)continue;
    if(!m.at||dot(m.at,md)<m.cone-.15)m.at=md;
    {const cs=Math.max(-1,Math.min(1,dot(m.at,L.d))),an=Math.acos(cs),mxs=(g[7]==='fix'?80:g[7]==='pdc'?180:T.tur)*Math.PI/180*DT;if(an<=mxs)m.at=L.d;else{const pr=nrm(sub(L.d,m.at.map(x=>x*cs))),c=Math.cos(mxs),q=Math.sin(mxs);m.at=nrm([0,1,2].map(i=>m.at[i]*c+pr[i]*q));if(an-mxs>.012)continue}}
    m.dir=m.at;if(s.ext>0&&!s.hold&&g[7]==='fix')continue;if(m.c<=0){m.cool=1}if(m.cool){if(m.c>4.8)m.cool=0;else continue}
    m.c-=DT;m.ls=S.t;m.acc+=g[0]*g[3]/60*DT*s.px;
    const grp=Math.max(1,Math.min(g[0]*2,Math.round(g[0]*g[3]/60/8)));
    if(m.acc>=grp){const n=Math.floor(m.acc);m.acc-=n;
     const rl=sub(tp,s.p),rd=len(rl),rv=sub(tv,s.v),om=len(cross(rl,rv))/(rd*rd),lm=(g[7]==='fix'?(d.pit+d.yaw)/2:g[7]==='pdc'?180:T.tur)*Math.PI/180,sg=(g[7]==='fix'?.0058:g[7]==='pdc'?.006:.0075)*(1+T.trk*Math.min(2,om/lm)),x=gs()*sg,y=gs()*sg,rr=nrm(cross(m.at,[.13,.98,.11])),uu=cross(rr,m.at);
     let dv=[0,1,2].map(i=>m.at[i]+rr[i]*x+uu[i]*y);S.st[s.k].fired+=n;
     const of=live?world(s,[(R()-.5)*d.B*.6,g[8][1]*d.H*.5,d.big?g[7]==='fix'?d.L*.45:(R()-.5)*d.L*.5:d.L*.4]):[0,0,0];
     if(live){const D=Math.max(60,L.t*g[5]);dv=nrm(dv.map((x,i)=>x*D-of[i]))} // guns converge on the aim point instead of firing parallel
     S.shots.push({x:s.p[0]+of[0],y:s.p[1]+of[1],z:s.p[2]+of[2],vx:s.v[0]+dv[0]*g[5],vy:s.v[1]+dv[1]*g[5],vz:s.v[2]+dv[2]*g[5],l:g[4]/g[5],far:g[5]>1700?g[5]*DT+60:60,n,al,ty,by:s,k:s.k,mi})}}
  }
  const a=ships.some(s=>!s.k&&!s.dead),b=ships.some(s=>s.k&&!s.dead);
  if(!S.done&&(!a||!b)){S.done=S.t;S.win=a?0:b?1:2}
 }
 function pickM(m){let b=null,bs=4000;for(const s of S.ships)if(s.k!==m.k&&!s.dead){const l=len(sub(s.p,m.p));if(l<bs&&(!m.tor||s.d.big)){bs=l;b=s}}return b}
 S.step=step;S.shf=shf;S.face=face;S.world=world;return S}
// Equal crew: smallest line-up where both sides put the same number of people in the fight, up to 12 hulls
function line(a,b,rule){const x=BY[a],y=BY[b];if(rule==='duel')return[[a],[b]];let best=[1,1],bs=1e9;
 for(let i=1;i<=12;i++)for(let j=1;j<=12;j++){const p=i*x.crew,q=j*y.crew,e=Math.abs(Math.log(p/q))*30+(i+j)*.15+(rule==='crew'&&i+j<4?.0:0);if(e<bs){bs=e;best=[i,j]}}
 return[Array(best[0]).fill(a),Array(best[1]).fill(b)]}
function run(A,B,tune,seed,lim){const S=create(A,B,tune,seed,false);const L=lim||180;while(!S.done&&S.t<L)S.step();const hh=k=>{let a=0,b=0;for(const q of S.ships)if(q.k===k){b+=q.sm*q.fc+q.am+q.hm;if(!q.dead)a+=q.sm*S.shf(q)+q.ar+Math.max(0,q.hm-q.hd)}return a/b};return{win:S.done?S.win:2,hp:[hh(0),hh(1)],srt:S.ships.map(q=>q.sorties|0),t:S.t,kills:S.kills,st:S.st}}
return{SL,BX,PODS,BW,EXTRA,EVERY,SHIPS,ALL,SHORT,BY,DEF,TAC,DT,create,run,line,lead,len,sub,dot,nrm,cross}}
if(typeof module!=='undefined')module.exports=makeSim;

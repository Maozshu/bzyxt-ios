StatusEffectFactory: [ function(t, e) {
"use strict";
cc._RF.push(e, "53958R0umdBNo7yVoZQ51y1", "StatusEffectFactory");
var o = {};
e.exports = o;
var i = t("../ConfigMgr"), n = t("./SEBase"), r = t("./DamageOverTimeEffect"), a = t("./AttrMultEffect"), s = t("./SealEffect"), l = t("./ShortSightedEffect"), c = t("./ManaShield"), p = t("./FrozenEffect"), h = t("./FlyingState"), u = t("./HgThComsumeReduce"), f = t("./InitOpponentDebuff"), d = t("./HasteEffect"), g = t("./RageEffect"), m = t("./Immunity"), y = t("./HpVampire"), v = t("./MpVampire"), _ = t("./GenderAttackBuff"), S = t("./UnarmedEffect"), M = t("./BlindEffect"), I = t("./ParryChIncrease"), E = t("./CounterAtkIncrease"), T = t("./AttrAddEffect"), b = t("./RetaliationEffect"), C = t("./StateVampiricEf"), A = t("./TrainingBonusPassive"), k = t("./FinalAtkBonusEf"), N = t("./FinalDmgRdEf"), R = t("./EvilMpEf"), D = t("./SkillDmgByC"), P = t("./SkillDmgByCForKl"), O = t("./Hp2MpBonusEf"), B = t("./UltSkillMpRdEf"), w = t("./MpSkillImmunityEf"), L = t("./PoisonA"), U = t("./PoisonB"), x = t("./UltComplication"), F = t("./DeathRuneState"), H = t("./DOTEffectB"), j = t("./DOTEffectC"), G = t("./RebirthState"), q = t("./NormalAtkIncrEf"), V = t("./StateTrigState"), W = t("./CaWOParryEf"), K = t("./SpecificSkillAtkBuff"), Y = t("./SpecificSkillVampBuff"), Q = t("./AttackTriggerEf"), J = t("./HitTriggerEf"), z = t("./RunawayState"), X = t("./InvisibleEffect"), Z = t("./Atker2VictimTrigEf"), $ = t("./Victim2AtkerTrigEf"), tt = t("./Victim2CloseAtkerTrigEf"), et = t("./MpSkillDmgBufEf"), ot = t("./MpRecoverOverTimeEf"), it = t("./HealOverTimeEf"), nt = t("./SpecificSkillBonusEf"), rt = t("./MpHitTriggerEf"), at = t("./MpDmgReflectEf"), st = t("./ChaosAtkEf"), lt = t("./MotherStateEf"), ct = t("./Victim2CloseAEf2"), pt = t("./CopyEf"), ht = t("./AttrCopyEf"), ut = t("./SkillLvBonusEf"), ft = t("./SkillHitBonusEf"), dt = t("./FriendHit2OverlapEf"), gt = t("./SummonCreatureEf"), mt = t("./OneOnOneEf"), yt = t("./DmgAddBySEEf"), vt = t("./Add2TriggerEf"), _t = t("./FistParryWeaponEf"), St = t("./AlwaysHitEf"), Mt = t("./N70Ef"), It = t("./N71StatusEf"), Et = t("./NerfImmunityEf"), Tt = t("./MissTrigEf"), bt = t("./CDStepEf"), Ct = t("./StateTrigRandState"), At = t("./DispersableNfChBonusEf"), kt = t("./ImmuneByTypeEf"), Nt = t("./ShipoEf"), Rt = t("./ShipoActionEf"), Dt = t("./ShipoImmuneEf"), Pt = t("./AttrConvertEf"), Ot = t("./ChNAtkDisplayEf"), Bt = t("./HealResistEf"), wt = t("./TOAParrier"), Lt = t("./HitTrigExtraDmgEf"), Ut = t("./AttrPoison"), xt = t("./ExtraDmgA"), Ft = t("./ExtrDmgB"), Ht = t("./AntiRetaEffect"), jt = t("./TargetEquipDmgEf"), Gt = t("./EquipDmgRdEf"), qt = t("./DoubleNAtkEf"), Vt = t("./DisableResolveEf"), Wt = t("./Ef90"), Kt = t("./Ef92"), Yt = t("./Ef91"), Qt = t("./Ef93"), Jt = t("./Ef95"), zt = t("./Ef100"), Xt = t("./Ef101"), Zt = t("./Ef102"), $t = t("./Ef103"), te = t("./Ef105"), ee = t("./Ef110"), oe = t("./Ef111"), ie = t("./Ef112"), ne = t("./Ef113"), re = t("./Ef114"), ae = t("./Ef117"), se = t("./Ef118"), le = t("./Ef119"), ce = t("./Ef120"), pe = t("./Ef121"), he = t("./Ef122"), ue = t("./Ef123"), fe = t("./Ef124"), de = t("./Ef125"), ge = t("./Ef126"), me = t("./Ef127"), ye = t("./Ef128"), ve = t("./Ef129"), _e = t("./Ef130"), Se = t("./Ef132"), Me = t("./Ef133"), Ie = t("./Ef134"), Ee = t("./Ef135"), Te = t("./Ef136"), be = t("./Ef137"), Ce = t("./Ef138"), Ae = t("./Ef139"), ke = t("./Ef140"), Ne = t("./Ef141"), Re = t("./Ef142"), De = t("./Ef143"), Pe = t("./Ef144"), Oe = t("./Ef145"), Be = t("./Ef146"), we = t("./Ef147"), Le = t("./Ef148"), Ue = t("./Ef149"), xe = t("./Ef150"), Fe = t("./Ef151"), He = t("./Ef152"), je = t("./Ef153"), Ge = t("./Ef154"), qe = t("./Ef155"), Ve = t("./Ef156"), We = t("./Ef157"), Ke = t("./Ef158"), Ye = t("./Ef159"), Qe = t("./Ef160"), Je = t("./Ef161"), ze = t("./Ef163"), Xe = t("./Ef164"), Ze = t("./Ef165"), $e = t("./Ef166"), to = t("./Ef167"), eo = t("./Ef168"), oo = t("./Ef169"), io = t("./Ef170"), no = t("./Ef171"), ro = t("./Ef172"), ao = t("./Ef173"), so = t("./Ef174"), lo = t("./Ef175"), co = t("./Ef176"), po = t("./Ef177"), ho = t("./Ef178"), uo = t("./Ef179"), fo = t("./Ef180"), go = t("./Ef181"), mo = t("./Ef182"), yo = t("./Ef183"), vo = t("./Ef184"), _o = t("./Ef185"), So = t("./Ef186"), Mo = t("./Ef187"), Io = t("./Ef188"), Eo = t("./Ef189"), To = t("./Ef190"), bo = t("./Ef191"), Co = t("./Ef192"), Ao = t("./Ef193"), ko = t("./Ef194"), No = t("./Ef195"), Ro = t("./Ef196"), Do = t("./Ef197"), Po = t("./Ef198"), Oo = t("./Ef199"), Bo = t("./Ef200"), wo = t("./Ef201"), Lo = t("./Ef202"), Uo = t("./Ef203"), xo = t("./Ef205"), Fo = t("./Ef206"), Ho = t("./Ef207"), jo = t("./Ef208"), Go = t("./Ef209"), qo = t("./Ef210"), Vo = t("./Ef211"), Wo = t("./Ef212"), Ko = t("./Ef213"), Yo = t("./Ef214"), Qo = t("./Ef215"), Jo = t("./Ef216"), zo = t("./Ef217"), Xo = t("./Ef218"), Zo = t("./Ef219"), $o = t("./Ef220"), ti = t("./Ef221"), ei = t("./Ef222"), oi = t("./Ef223"), ii = t("./Ef224"), ni = t("./Ef225"), ri = t("./Ef226"), ai = t("./Ef227"), si = t("./Ef228"), li = t("./Ef229"), ci = t("./Ef230"), pi = t("./Ef231"), hi = t("./Ef232"), ui = t("./Ef233"), fi = t("./Ef234"), di = t("./Ef235"), gi = t("./Ef237"), mi = t("./Ef238"), yi = t("./Ef239"), vi = t("./Ef240"), _i = t("./Ef241"), Si = t("./Ef242"), Mi = t("./Ef243"), Ii = t("./Ef244"), Ei = t("./Ef245"), Ti = t("./Ef246"), bi = t("./Ef248"), Ci = t("./Ef249"), Ai = t("./Ef250"), ki = t("./Ef252"), Ni = t("./Ef253"), Ri = t("./Ef256"), Di = t("./Ef261"), Pi = t("./Ef262"), Oi = t("./Ef263"), Bi = t("./Ef264"), wi = t("./Ef265"), Li = t("./Ef266"), Ui = t("./Ef267"), xi = t("./Ef268"), Fi = t("./Ef269"), Hi = t("./Ef271"), ji = t("./Ef272"), Gi = t("./Ef273"), qi = t("./Ef275"), Vi = t("./Ef277"), Wi = t("./Ef278"), Ki = t("./Ef280"), Yi = t("./Ef281"), Qi = t("./Ef282"), Ji = t("./Ef283"), zi = t("./Ef284"), Xi = t("./Ef285"), Zi = t("./Ef286"), $i = t("./Ef287"), tn = t("./Ef288"), en = t("./Ef289"), on = t("./Ef290"), nn = t("./Ef291"), rn = t("./Ef292"), an = t("./Ef294"), sn = t("./Ef295"), ln = t("./Ef296"), cn = t("./Ef297"), pn = t("./Ef298"), hn = t("./Ef299"), un = t("./Ef300"), fn = t("./Ef304");
o.createStatusEffect = function(t, e, o, dn) {
void 0 === dn && (dn = 0);
var gn, mn = i.getItem(t, "buff");
switch (mn.Effect) {
case 1:
gn = new r();
break;

case 2:
gn = new a();
break;

case 3:
gn = new s();
break;

case 4:
gn = new l();
break;

case 5:
gn = new c();
break;

case 6:
gn = new p();
break;

case 7:
gn = new h();
break;

case 8:
gn = new u();
break;

case 9:
gn = new f();
break;

case 10:
gn = new d();
break;

case 11:
gn = new g();
break;

case 12:
gn = new m();
break;

case 13:
gn = new y();
break;

case 14:
gn = new v();
break;

case 15:
gn = new _();
break;

case 16:
gn = new S();
break;

case 17:
gn = new M();
break;

case 18:
gn = new I();
break;

case 19:
gn = new E();
break;

case 20:
gn = new T();
break;

case 21:
gn = new b();
break;

case 22:
gn = new C();
break;

case 23:
gn = new A();
break;

case 24:
gn = new k();
break;

case 25:
gn = new N();
break;

case 26:
gn = new R();
break;

case 27:
gn = 1094 == t ? new P() : new D();
break;

case 28:
gn = new O();
break;

case 29:
gn = new B();
break;

case 30:
gn = new w();
break;

case 31:
gn = new L();
break;

case 32:
gn = new U();
break;

case 33:
gn = new x();
break;

case 34:
gn = 1076 == t ? new F() : new H();
break;

case 35:
gn = new G();
break;

case 36:
gn = new q();
break;

case 37:
gn = new V();
break;

case 38:
gn = new W();
break;

case 39:
gn = new K();
break;

case 40:
gn = new Y();
break;

case 41:
gn = new Q();
break;

case 42:
gn = new J();
break;

case 43:
gn = new z();
break;

case 44:
gn = new X();
break;

case 45:
gn = new Z();
break;

case 46:
gn = new $();
break;

case 47:
gn = new et();
break;

case 48:
gn = new ot();
break;

case 49:
gn = new j();
break;

case 50:
gn = new tt();
break;

case 51:
gn = new it();
break;

case 52:
gn = new nt();
break;

case 53:
gn = new rt();
break;

case 54:
gn = new at();
break;

case 55:
gn = new st();
break;

case 56:
gn = new lt();
break;

case 57:
gn = new ct();
break;

case 58:
gn = new pt();
break;

case 59:
gn = new ht();
break;

case 60:
gn = new ut();
break;

case 61:
gn = new ft();
break;

case 62:
gn = new gt();
break;

case 63:
gn = new dt();
break;

case 64:
gn = new mt();
break;

case 65:
gn = new yt();
break;

case 66:
gn = new vt();
break;

case 67:
gn = new _t();
break;

case 68:
gn = new Ot();
break;

case 69:
gn = new St();
break;

case 70:
gn = new Mt();
break;

case 71:
gn = new It();
break;

case 72:
gn = new Et();
break;

case 74:
gn = new Tt();
break;

case 75:
gn = new bt();
break;

case 76:
gn = new Ct();
break;

case 78:
gn = new At();
break;

case 79:
gn = new kt();
break;

case 82:
gn = new Bt();
break;

case 83:
gn = new Nt();
break;

case 84:
gn = new Rt();
break;

case 85:
gn = new Dt();
break;

case 86:
gn = new Pt();
break;

case 87:
(gn = new J()).triggerMode = 1;
break;

case 88:
gn = new wt();
break;

case 89:
gn = new qt();
break;

case 90:
gn = new Wt();
break;

case 91:
gn = new Yt();
break;

case 92:
gn = new Kt();
break;

case 93:
gn = new Qt();
break;

case 94:
gn = new Ut();
break;

case 95:
gn = new Jt();
break;

case 97:
gn = new xt();
break;

case 98:
gn = new Ft();
break;

case 99:
gn = new Lt();
break;

case 100:
gn = new zt();
break;

case 101:
gn = new Xt();
break;

case 102:
gn = new Zt();
break;

case 103:
gn = new $t();
break;

case 105:
gn = new te();
break;

case 106:
gn = new Ht();
break;

case 107:
gn = new jt();
break;

case 108:
gn = new Gt();
break;

case 109:
gn = new Vt();
break;

case 110:
gn = new ee();
break;

case 111:
gn = new oe();
break;

case 112:
gn = new ie();
break;

case 113:
gn = new ne();
break;

case 114:
gn = new re();
break;

case 117:
gn = new ae();
break;

case 118:
gn = new se();
break;

case 119:
gn = new le();
break;

case 120:
gn = new ce();
break;

case 121:
gn = new pe();
break;

case 122:
gn = new he();
break;

case 123:
gn = new ue();
break;

case 124:
gn = new fe();
break;

case 125:
gn = new de();
break;

case 126:
gn = new ge();
break;

case 127:
gn = new me();
break;

case 128:
gn = new ye();
break;

case 129:
gn = new ve();
break;

case 130:
gn = new _e();
break;

case 132:
gn = new Se();
break;

case 133:
gn = new Me();
break;

case 134:
gn = new Ie();
break;

case 135:
gn = new Ee();
break;

case 136:
gn = new Te();
break;

case 137:
gn = new be();
break;

case 138:
gn = new Ce();
break;

case 139:
gn = new Ae();
break;

case 140:
gn = new ke();
break;

case 141:
gn = new Ne();
break;

case 142:
gn = new Re();
break;

case 143:
gn = new De();
break;

case 144:
gn = new Pe();
break;

case 145:
gn = new Oe();
break;

case 146:
gn = new Be();
break;

case 147:
gn = new we();
break;

case 148:
gn = new Le();
break;

case 149:
gn = new Ue();
break;

case 150:
gn = new xe();
break;

case 151:
gn = new Fe();
break;

case 152:
gn = new He();
break;

case 153:
gn = new je();
break;

case 154:
gn = new Ge();
break;

case 155:
gn = new qe();
break;

case 156:
gn = new Ve();
break;

case 157:
gn = new We();
break;

case 158:
gn = new Ke();
break;

case 159:
gn = new Ye();
break;

case 160:
gn = new Qe();
break;

case 161:
gn = new Je();
break;

case 163:
gn = new ze();
break;

case 164:
gn = new Xe();
break;

case 165:
gn = new Ze();
break;

case 166:
gn = new $e();
break;

case 167:
gn = new to();
break;

case 168:
gn = new eo();
break;

case 169:
gn = new oo();
break;

case 170:
gn = new io();
break;

case 171:
gn = new no();
break;

case 172:
gn = new ro();
break;

case 173:
gn = new ao();
break;

case 174:
gn = new so();
break;

case 175:
gn = new lo();
break;

case 176:
gn = new co();
break;

case 177:
gn = new po();
break;

case 178:
gn = new ho();
break;

case 179:
gn = new uo();
break;

case 180:
gn = new fo();
break;

case 181:
gn = new go();
break;

case 182:
gn = new mo();
break;

case 183:
gn = new yo();
break;

case 184:
gn = new vo();
break;

case 185:
gn = new _o();
break;

case 186:
gn = new So();
break;

case 187:
gn = new Mo();
break;

case 188:
gn = new Io();
break;

case 189:
gn = new Eo();
break;

case 190:
gn = new To();
break;

case 191:
gn = new bo();
break;

case 192:
gn = new Co();
break;

case 193:
gn = new Ao();
break;

case 194:
gn = new ko();
break;

case 195:
gn = new No();
break;

case 196:
gn = new Ro();
break;

case 197:
gn = new Do();
break;

case 198:
gn = new Po();
break;

case 199:
gn = new Oo();
break;

case 200:
gn = new Bo();
break;

case 201:
gn = new wo();
break;

case 202:
gn = new Lo();
break;

case 203:
gn = new Uo();
break;

case 205:
gn = new xo();
break;

case 206:
gn = new Fo();
break;

case 207:
gn = new Ho();
break;

case 208:
gn = new jo();
break;

case 209:
gn = new Go();
break;

case 210:
gn = new qo();
break;

case 211:
gn = new Vo();
break;

case 212:
gn = new Wo();
break;

case 213:
gn = new Ko();
break;

case 214:
gn = new Yo();
break;

case 215:
gn = new Qo();
break;

case 216:
gn = new Jo();
break;

case 217:
gn = new zo();
break;

case 218:
gn = new Xo();
break;

case 219:
gn = new Zo();
break;

case 220:
gn = new $o();
break;

case 221:
gn = new ti();
break;

case 222:
gn = new ei();
break;

case 223:
gn = new oi();
break;

case 224:
gn = new ii();
break;

case 225:
gn = new ni();
break;

case 226:
gn = new ri();
break;

case 227:
gn = new ai();
break;

case 228:
gn = new si();
break;

case 229:
gn = new li();
break;

case 230:
gn = new ci();
break;

case 231:
gn = new pi();
break;

case 232:
gn = new hi();
break;

case 233:
gn = new ui();
break;

case 234:
gn = new fi();
break;

case 235:
gn = new di();
break;

case 237:
gn = new gi();
break;

case 238:
gn = new mi();
break;

case 239:
gn = new yi();
break;

case 240:
gn = new vi();
break;

case 241:
gn = new _i();
break;

case 242:
gn = new Si();
break;

case 243:
gn = new Mi();
break;

case 244:
gn = new Ii();
break;

case 245:
gn = new Ei();
break;

case 246:
gn = new Ti();
break;

case 248:
gn = new bi();
break;

case 249:
gn = new Ci();
break;

case 250:
gn = new Ai();
break;

case 252:
gn = new ki();
break;

case 253:
gn = new Ni();
break;

case 256:
gn = new Ri();
break;

case 261:
gn = new Di();
break;

case 262:
gn = new Pi();
break;

case 263:
gn = new Oi();
break;

case 264:
gn = new Bi();
break;

case 265:
gn = new wi();
break;

case 266:
gn = new Li();
break;

case 267:
gn = new Ui();
break;

case 268:
gn = new xi();
break;

case 269:
gn = new Fi();
break;

case 271:
gn = new Hi();
break;

case 272:
gn = new ji();
break;

case 273:
gn = new Gi();
break;

case 275:
gn = new qi();
break;

case 277:
gn = new Vi();
break;

case 278:
gn = new Wi();
break;

case 280:
gn = new Ki();
break;

case 281:
gn = new Yi();
break;

case 282:
gn = new Qi();
break;

case 283:
gn = new Ji();
break;

case 284:
gn = new zi();
break;

case 285:
gn = new Xi();
break;

case 286:
gn = new Zi();
break;

case 287:
gn = new $i();
break;

case 288:
gn = new tn();
break;

case 289:
gn = new en();
break;

case 290:
gn = new on();
break;

case 291:
gn = new nn();
break;

case 292:
gn = new rn();
break;

case 294:
gn = new an();
break;

case 295:
gn = new sn();
break;

case 296:
gn = new ln();
break;

case 297:
gn = new cn();
break;

case 298:
gn = new pn();
break;

case 299:
gn = new hn();
break;

case 300:
gn = new un();
break;

case 304:
gn = new fn();
break;

default:
gn = new n();
}
gn.pSkillID = dn;
gn.target = o;
o.buffIdNums.hasOwnProperty(t) || (o.buffIdNums[t] = 0);
o.buffIdNums[t]++;
gn.caster = e;
gn.id = t;
gn.Type = mn.Type;
gn.TypeTag = mn.TypeTag;
gn.Effect = mn.Effect;
var yn = e.seDecDic[gn.id];
if (yn) for (var vn = 0; vn < yn.length; ++vn) yn[vn](gn);
o.maxNumOverlapBuffIds[t] && (gn.maxNumOverlap = o.maxNumOverlapBuffIds[t]);
return gn;
};
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./Add2TriggerEf": "Add2TriggerEf",
"./AlwaysHitEf": "AlwaysHitEf",
"./AntiRetaEffect": "AntiRetaEffect",
"./Atker2VictimTrigEf": "Atker2VictimTrigEf",
"./AttackTriggerEf": "AttackTriggerEf",
"./AttrAddEffect": "AttrAddEffect",
"./AttrConvertEf": "AttrConvertEf",
"./AttrCopyEf": "AttrCopyEf",
"./AttrMultEffect": "AttrMultEffect",
"./AttrPoison": "AttrPoison",
"./BlindEffect": "BlindEffect",
"./CDStepEf": "CDStepEf",
"./CaWOParryEf": "CaWOParryEf",
"./ChNAtkDisplayEf": "ChNAtkDisplayEf",
"./ChaosAtkEf": "ChaosAtkEf",
"./CopyEf": "CopyEf",
"./CounterAtkIncrease": "CounterAtkIncrease",
"./DOTEffectB": "DOTEffectB",
"./DOTEffectC": "DOTEffectC",
"./DamageOverTimeEffect": "DamageOverTimeEffect",
"./DeathRuneState": "DeathRuneState",
"./DisableResolveEf": "DisableResolveEf",
"./DispersableNfChBonusEf": "DispersableNfChBonusEf",
"./DmgAddBySEEf": "DmgAddBySEEf",
"./DoubleNAtkEf": "DoubleNAtkEf",
"./Ef100": "Ef100",
"./Ef101": "Ef101",
"./Ef102": "Ef102",
"./Ef103": "Ef103",
"./Ef105": "Ef105",
"./Ef110": "Ef110",
"./Ef111": "Ef111",
"./Ef112": "Ef112",
"./Ef113": "Ef113",
"./Ef114": "Ef114",
"./Ef117": "Ef117",
"./Ef118": "Ef118",
"./Ef119": "Ef119",
"./Ef120": "Ef120",
"./Ef121": "Ef121",
"./Ef122": "Ef122",
"./Ef123": "Ef123",
"./Ef124": "Ef124",
"./Ef125": "Ef125",
"./Ef126": "Ef126",
"./Ef127": "Ef127",
"./Ef128": "Ef128",
"./Ef129": "Ef129",
"./Ef130": "Ef130",
"./Ef132": "Ef132",
"./Ef133": "Ef133",
"./Ef134": "Ef134",
"./Ef135": "Ef135",
"./Ef136": "Ef136",
"./Ef137": "Ef137",
"./Ef138": "Ef138",
"./Ef139": "Ef139",
"./Ef140": "Ef140",
"./Ef141": "Ef141",
"./Ef142": "Ef142",
"./Ef143": "Ef143",
"./Ef144": "Ef144",
"./Ef145": "Ef145",
"./Ef146": "Ef146",
"./Ef147": "Ef147",
"./Ef148": "Ef148",
"./Ef149": "Ef149",
"./Ef150": "Ef150",
"./Ef151": "Ef151",
"./Ef152": "Ef152",
"./Ef153": "Ef153",
"./Ef154": "Ef154",
"./Ef155": "Ef155",
"./Ef156": "Ef156",
"./Ef157": "Ef157",
"./Ef158": "Ef158",
"./Ef159": "Ef159",
"./Ef160": "Ef160",
"./Ef161": "Ef161",
"./Ef163": "Ef163",
"./Ef164": "Ef164",
"./Ef165": "Ef165",
"./Ef166": "Ef166",
"./Ef167": "Ef167",
"./Ef168": "Ef168",
"./Ef169": "Ef169",
"./Ef170": "Ef170",
"./Ef171": "Ef171",
"./Ef172": "Ef172",
"./Ef173": "Ef173",
"./Ef174": "Ef174",
"./Ef175": "Ef175",
"./Ef176": "Ef176",
"./Ef177": "Ef177",
"./Ef178": "Ef178",
"./Ef179": "Ef179",
"./Ef180": "Ef180",
"./Ef181": "Ef181",
"./Ef182": "Ef182",
"./Ef183": "Ef183",
"./Ef184": "Ef184",
"./Ef185": "Ef185",
"./Ef186": "Ef186",
"./Ef187": "Ef187",
"./Ef188": "Ef188",
"./Ef189": "Ef189",
"./Ef190": "Ef190",
"./Ef191": "Ef191",
"./Ef192": "Ef192",
"./Ef193": "Ef193",
"./Ef194": "Ef194",
"./Ef195": "Ef195",
"./Ef196": "Ef196",
"./Ef197": "Ef197",
"./Ef198": "Ef198",
"./Ef199": "Ef199",
"./Ef200": "Ef200",
"./Ef201": "Ef201",
"./Ef202": "Ef202",
"./Ef203": "Ef203",
"./Ef205": "Ef205",
"./Ef206": "Ef206",
"./Ef207": "Ef207",
"./Ef208": "Ef208",
"./Ef209": "Ef209",
"./Ef210": "Ef210",
"./Ef211": "Ef211",
"./Ef212": "Ef212",
"./Ef213": "Ef213",
"./Ef214": "Ef214",
"./Ef215": "Ef215",
"./Ef216": "Ef216",
"./Ef217": "Ef217",
"./Ef218": "Ef218",
"./Ef219": "Ef219",
"./Ef220": "Ef220",
"./Ef221": "Ef221",
"./Ef222": "Ef222",
"./Ef223": "Ef223",
"./Ef224": "Ef224",
"./Ef225": "Ef225",
"./Ef226": "Ef226",
"./Ef227": "Ef227",
"./Ef228": "Ef228",
"./Ef229": "Ef229",
"./Ef230": "Ef230",
"./Ef231": "Ef231",
"./Ef232": "Ef232",
"./Ef233": "Ef233",
"./Ef234": "Ef234",
"./Ef235": "Ef235",
"./Ef237": "Ef237",
"./Ef238": "Ef238",
"./Ef239": "Ef239",
"./Ef240": "Ef240",
"./Ef241": "Ef241",
"./Ef242": "Ef242",
"./Ef243": "Ef243",
"./Ef244": "Ef244",
"./Ef245": "Ef245",
"./Ef246": "Ef246",
"./Ef248": "Ef248",
"./Ef249": "Ef249",
"./Ef250": "Ef250",
"./Ef252": "Ef252",
"./Ef253": "Ef253",
"./Ef256": "Ef256",
"./Ef261": "Ef261",
"./Ef262": "Ef262",
"./Ef263": "Ef263",
"./Ef264": "Ef264",
"./Ef265": "Ef265",
"./Ef266": "Ef266",
"./Ef267": "Ef267",
"./Ef268": "Ef268",
"./Ef269": "Ef269",
"./Ef271": "Ef271",
"./Ef272": "Ef272",
"./Ef273": "Ef273",
"./Ef275": "Ef275",
"./Ef277": "Ef277",
"./Ef278": "Ef278",
"./Ef280": "Ef280",
"./Ef281": "Ef281",
"./Ef282": "Ef282",
"./Ef283": "Ef283",
"./Ef284": "Ef284",
"./Ef285": "Ef285",
"./Ef286": "Ef286",
"./Ef287": "Ef287",
"./Ef288": "Ef288",
"./Ef289": "Ef289",
"./Ef290": "Ef290",
"./Ef291": "Ef291",
"./Ef292": "Ef292",
"./Ef294": "Ef294",
"./Ef295": "Ef295",
"./Ef296": "Ef296",
"./Ef297": "Ef297",
"./Ef298": "Ef298",
"./Ef299": "Ef299",
"./Ef300": "Ef300",
"./Ef304": "Ef304",
"./Ef90": "Ef90",
"./Ef91": "Ef91",
"./Ef92": "Ef92",
"./Ef93": "Ef93",
"./Ef95": "Ef95",
"./EquipDmgRdEf": "EquipDmgRdEf",
"./EvilMpEf": "EvilMpEf",
"./ExtrDmgB": "ExtrDmgB",
"./ExtraDmgA": "ExtraDmgA",
"./FinalAtkBonusEf": "FinalAtkBonusEf",
"./FinalDmgRdEf": "FinalDmgRdEf",
"./FistParryWeaponEf": "FistParryWeaponEf",
"./FlyingState": "FlyingState",
"./FriendHit2OverlapEf": "FriendHit2OverlapEf",
"./FrozenEffect": "FrozenEffect",
"./GenderAttackBuff": "GenderAttackBuff",
"./HasteEffect": "HasteEffect",
"./HealOverTimeEf": "HealOverTimeEf",
"./HealResistEf": "HealResistEf",
"./HgThComsumeReduce": "HgThComsumeReduce",
"./HitTrigExtraDmgEf": "HitTrigExtraDmgEf",
"./HitTriggerEf": "HitTriggerEf",
"./Hp2MpBonusEf": "Hp2MpBonusEf",
"./HpVampire": "HpVampire",
"./ImmuneByTypeEf": "ImmuneByTypeEf",
"./Immunity": "Immunity",
"./InitOpponentDebuff": "InitOpponentDebuff",
"./InvisibleEffect": "InvisibleEffect",
"./ManaShield": "ManaShield",
"./MissTrigEf": "MissTrigEf",
"./MotherStateEf": "MotherStateEf",
"./MpDmgReflectEf": "MpDmgReflectEf",
"./MpHitTriggerEf": "MpHitTriggerEf",
"./MpRecoverOverTimeEf": "MpRecoverOverTimeEf",
"./MpSkillDmgBufEf": "MpSkillDmgBufEf",
"./MpSkillImmunityEf": "MpSkillImmunityEf",
"./MpVampire": "MpVampire",
"./N70Ef": "N70Ef",
"./N71StatusEf": "N71StatusEf",
"./NerfImmunityEf": "NerfImmunityEf",
"./NormalAtkIncrEf": "NormalAtkIncrEf",
"./OneOnOneEf": "OneOnOneEf",
"./ParryChIncrease": "ParryChIncrease",
"./PoisonA": "PoisonA",
"./PoisonB": "PoisonB",
"./RageEffect": "RageEffect",
"./RebirthState": "RebirthState",
"./RetaliationEffect": "RetaliationEffect",
"./RunawayState": "RunawayState",
"./SEBase": "SEBase",
"./SealEffect": "SealEffect",
"./ShipoActionEf": "ShipoActionEf",
"./ShipoEf": "ShipoEf",
"./ShipoImmuneEf": "ShipoImmuneEf",
"./ShortSightedEffect": "ShortSightedEffect",
"./SkillDmgByC": "SkillDmgByC",
"./SkillDmgByCForKl": "SkillDmgByCForKl",
"./SkillHitBonusEf": "SkillHitBonusEf",
"./SkillLvBonusEf": "SkillLvBonusEf",
"./SpecificSkillAtkBuff": "SpecificSkillAtkBuff",
"./SpecificSkillBonusEf": "SpecificSkillBonusEf",
"./SpecificSkillVampBuff": "SpecificSkillVampBuff",
"./StateTrigRandState": "StateTrigRandState",
"./StateTrigState": "StateTrigState",
"./StateVampiricEf": "StateVampiricEf",
"./SummonCreatureEf": "SummonCreatureEf",
"./TOAParrier": "TOAParrier",
"./TargetEquipDmgEf": "TargetEquipDmgEf",
"./TrainingBonusPassive": "TrainingBonusPassive",
"./UltComplication": "UltComplication",
"./UltSkillMpRdEf": "UltSkillMpRdEf",
"./UnarmedEffect": "UnarmedEffect",
"./Victim2AtkerTrigEf": "Victim2AtkerTrigEf",
"./Victim2CloseAEf2": "Victim2CloseAEf2",
"./Victim2CloseAtkerTrigEf": "Victim2CloseAtkerTrigEf"
} ],
ShowSkillUI1: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eff49LYSWxEX7zVY+e540ye", "ShowSkillUI1");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
}, r = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(s, n) {
function r(t) {
try {
c(i.next(t));
} catch (t) {
n(t);
}
}
function a(t) {
try {
c(i.throw(t));
} catch (t) {
n(t);
}
}
function c(t) {
t.done ? s(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(r, a);
var e;
}
c((i = i.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var o, i, s, n, r = {
label: 0,
sent: function() {
if (1 & s[0]) throw s[1];
return s[1];
},
trys: [],
ops: []
};
return n = {
next: a(0),
throw: a(1),
return: a(2)
}, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
return this;
}), n;
function a(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(n) {
if (o) throw new TypeError("Generator is already executing.");
for (;r; ) try {
if (o = 1, i && (s = 2 & n[0] ? i.return : n[0] ? i.throw || ((s = i.return) && s.call(i), 
0) : i.next) && !(s = s.call(i, n[1])).done) return s;
(i = 0, s) && (n = [ 2 & n[0], s.value ]);
switch (n[0]) {
case 0:
case 1:
s = n;
break;

case 4:
r.label++;
return {
value: n[1],
done: !1
};

case 5:
r.label++;
i = n[1];
n = [ 0 ];
continue;

case 7:
n = r.ops.pop();
r.trys.pop();
continue;

default:
if (!(s = r.trys, s = s.length > 0 && s[s.length - 1]) && (6 === n[0] || 2 === n[0])) {
r = 0;
continue;
}
if (3 === n[0] && (!s || n[1] > s[0] && n[1] < s[3])) {
r.label = n[1];
break;
}
if (6 === n[0] && r.label < s[1]) {
r.label = s[1];
s = n;
break;
}
if (s && r.label < s[2]) {
r.label = s[2];
r.ops.push(n);
break;
}
s[2] && r.ops.pop();
r.trys.pop();
continue;
}
n = e.call(t, r);
} catch (t) {
n = [ 6, t ];
i = 0;
} finally {
o = s = 0;
}
if (5 & n[0]) throw n[1];
return {
value: n[0] ? n[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ShowSkillUI1 = void 0;
var c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../model3/SkillKnackModel"), u = t("../../../scripts/models/SkillTable"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/mgrs/LayerMgr"), m = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../model3/SkinModel"), y = t("../../utils3/RogueUtils"), v = cc._decorator, _ = v.ccclass, M = v.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameTxt = null;
e.bgNode = null;
e.picNode = null;
e.itemTemplate1 = null;
e.uniqueNode = null;
e.desLabel = null;
e.learnLabel = null;
e.itemTemplate = null;
e.content = null;
e.content1 = null;
e.knackBtn = null;
e.getTipBtn = null;
e.schoolIcon = null;
e.schoolIconFrames = [];
e.artAy = null;
e.skillData = null;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/ShowSkillUI1"
};
e.learnStr = "";
e.tempStr = "";
e.initSkill = null;
e.bookMark = null;
e.playAnim = null;
e.NameLabel = null;
e.isFirstClick = !0;
e.selectIndex = -1;
e.supSkill = null;
e.available = null;
e.scrollow = null;
e.bookBg = null;
e.backBtn = null;
e.content1Arr = [];
e.rogueState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameTxt = this.getPathByNode("Bg/Name").getComponent(cc.Label);
this.bookMark = this.getPathByNode("Bg/bookSprite/bookMark");
this.addButtonListen(this.bookMark, this, this.onClickBookMark);
this.bookBg = this.getPathByNode("Bg/bookSprite");
this.bookBg.opacity = 0;
this.bookMark.getComponent(cc.Button).interactable = !1;
this.playAnim = this.getPathByNode("Bg/playAnim");
this.addButtonListen(this.playAnim, this, this.onClickPlayAnim, 0, .5);
this.NameLabel = this.getPathByNode("Bg/NameLabel");
this.scrollow = this.getPathByNode("Bg/ScrollView");
this.backBtn = this.getPathByNode("Bg/closeBtn");
};
e.prototype.setData = function(t, e) {
return r(this, void 0, void 0, function() {
var o, i, s, n, r, l, d, g, m, f, v, _, M, C, I, b, N, T, R, P, S, E, L, k, B = this;
return a(this, function() {
this.rogueState = e;
I = p.getItem(t.skillid.toString(), "skill");
this.skillData = t;
this.initSkill = t.skillid;
this.node.active = !1;
this.nameTxt.string = c.getText(this.rogueState ? y.RogueUtils.getSkillName(t.skillid) : u.SkillTable.getSkillName(t.skillid, 1));
this.schoolIcon.getComponent(cc.Sprite).spriteFrame = this.schoolIconFrames[t.Sect];
this.artAy = this.skillData.bigskill.concat();
this.supSkill = t.hidebutton;
this.available = t.available;
cc.sys.platform == cc.sys.BYTEDANCE_GAME ? this.playAnim.active = !1 : 1 != this.supSkill && 1 == this.available || (this.playAnim.active = !1);
o = p.getItem(this.skillData.skillid.toString(), "skill_condition");
i = [];
if (o) for (N = 1; N <= 5; N++) o["Condition" + N].length > 0 && i.push(o["Condition" + N]);
s = c.getText(I.Description);
n = s.split("\n");
this.desLabel.string = n[0];
this.content.removeAllChildren();
this.content1.removeAllChildren();
this.content1Arr = [];
r = [];
if (0 == (l = this.rogueState ? 0 : h.SkillKnackModel.getSkillQuality(t.skillid))) r = n[1].split(","); else {
d = h.SkillKnackModel.getQualitySkill(t.skillid, l);
r = [];
g = d.skill_quality_LvUP_des.split(",");
for (m = 0; m < g.length; m++) if ("0" !== g[m] && "" !== g[m]) {
f = c.getText(h.SkillKnackModel.getAttriName(m));
v = h.SkillKnackModel.checkAttriNumber(g[m]) ? c.getText(g[m]) : g[m];
r.push(f + v);
}
}
for (_ = 0; _ < Math.round(r.length / 2); _++) {
M = cc.instantiate(this.itemTemplate1);
s = r[2 * _].replace(/^\s*/, "");
M.getChildByName("Label1").getComponent(cc.Label).string = s;
M.getChildByName("Label1").active = !0;
if (2 * _ + 1 < r.length) {
s = r[2 * _ + 1].replace(/^\s*/, "");
M.getChildByName("Label2").getComponent(cc.Label).string = s;
M.getChildByName("Label2").active = !0;
}
M.active = !0;
this.content1.addChild(M);
this.content1Arr.push(M);
}
s = "";
s += c.getText(8154) + c.getText(this.skillData.getskill);
if (i.length > 0 && 5834 != this.skillData.getskill) {
s += "\n" + c.getText(8155);
for (C = 0; C < i.length; C++) {
I = p.getItem(i[C][1], "skill");
s += "\n";
b = (b = c.getText(411).replace(/\[1\]/g, c.getText(I.Name))).replace(/\[2\]/g, i[C][2]);
s += b;
}
}
this.learnStr = s;
this.desLabel._forceUpdateRenderData();
this.desLabel.node.height;
this.content.removeAllChildren();
if (this.artAy.length <= 0) this.uniqueNode.active = !1; else for (N = 0; N < this.artAy.length; N++) {
T = p.getItem(this.artAy[N].toString(), "skill");
(R = cc.instantiate(this.itemTemplate)).active = !0;
R.flag = N;
R.getChildByName("label1").getComponent(cc.Label).string = c.getText(T.Name);
this.content.addChild(R);
}
P = {
2: "qinggong",
3: "neigong",
4: "quanjiao",
5: "dao",
6: "gun",
7: "jian",
8: "bian",
9: "anqi"
};
4 == this.skillData.rare && this.bgNode.setContentSize(674, 895);
S = cc.assetManager.getBundle("common_s");
E = "page" + String(this.skillData.rare);
L = P[this.skillData.type] + "/" + this.skillData.picture;
cc.sys.platform == cc.sys.BYTEDANCE_GAME && S && S.getInfoWithPath("illustrate/" + L, cc.Texture2D) ? L = "illustrate/" + L : S = cc.assetManager.getBundle("illustrate");
if (k = cc.assetManager.getBundle("illustrate").get(E + "", cc.SpriteFrame)) {
this.bgNode.getComponent(cc.Sprite).spriteFrame = k;
this.node.active = !0;
} else this.setSpriteFrame(this.bgNode, E, !0, function() {
B.node.active = !0;
}, cc.assetManager.getBundle("illustrate"));
this.setSpriteFrame(this.picNode, L, !0, null, S);
this.knackBtn.active = !this.rogueState && u.SkillTable.isSkillLearned(t.skillid);
return [ 2 ];
});
});
};
e.prototype.onSelected = function(t) {
var e = this;
cc.tween(this.bookBg).to(.2, {
opacity: 255
}).call(function() {
e.bookMark.getComponent(cc.Button).interactable = !0;
}).start();
var o = !1, i = t.target;
cc.sys.platform == cc.sys.BYTEDANCE_GAME ? o = !1 : 1 == this.available && (o = !0);
if (this.selectIndex != i.flag) {
this.showTextureUI();
this.selectIndex = i.flag;
this.isFirstClick = !1;
this.isExcludeSkill() && (o = !1);
this.playAnim.active = o;
var s = p.getItem(this.artAy[i.flag].toString(), "skill_condition"), n = this.artAy[i.flag], r = s.getultimate;
this.tempStr = c.getText(r);
var a = p.getItem(n.toString(), "skill");
this.labelAnim(c.getText(a.Name), n);
}
};
e.prototype.onBackBtn = function() {
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipBtn = function() {
m.default.show(this.tempStr.length > 0 ? this.tempStr : this.learnStr);
};
e.prototype.onGrasp = function() {
if (h.SkillKnackModel.isOpenKnack(this.skillData.skillid)) {
var t = this;
cc.assetManager.getBundle("skillGrasp").load("prefabs/SkillGraspUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
d.PopUpMgr.removePopUp(t.node);
var s = i.getComponent("SkillGraspUI");
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
s.setData(t.skillData);
});
}
};
e.prototype.showTextureUI = function() {
cc.tween(this.picNode).to(.2, {
opacity: 255
}).start();
};
e.prototype.onClickBookMark = function() {
var t = this;
this.tempStr = "";
if (-1 != this.selectIndex) {
this.selectIndex = -1;
cc.sys.platform == cc.sys.BYTEDANCE_GAME ? this.playAnim.active = !1 : 1 == this.supSkill && (this.playAnim.active = !1);
cc.tween(this.bookBg).to(.2, {
opacity: 0
}).call(function() {
t.bookMark.getComponent(cc.Button).interactable = !1;
}).start();
this.labelAnim("", this.skillData.skillid);
this.isFirstClick = !0;
this.showTextureUI();
}
};
e.prototype.onClickPlayAnim = function() {
1 == this.isFirstClick ? f.SkinModel.showSkillAnimation(this.initSkill) : f.SkinModel.showBigSkillAnimation(this.artAy[this.selectIndex]);
};
e.prototype.isExcludeSkill = function() {
var t = this.isFirstClick ? this.initSkill : this.artAy[this.selectIndex];
return [ 1986 ].includes(t);
};
e.prototype.labelAnim = function(t, e) {
var o = this, i = p.getItem(e, "skill"), s = c.getText(i.Description), n = s.split("\n"), r = n[0], a = [];
cc.tween(this.NameLabel).to(.2, {
opacity: 0
}).call(function() {
cc.tween(o.NameLabel).to(.2, {
opacity: 255
}).start();
}).start();
cc.tween(this.scrollow).to(.2, {
opacity: 0
}).call(function() {
o.NameLabel.getComponent(cc.Label).string = t;
o.desLabel.string = r;
cc.tween(o.scrollow).to(.2, {
opacity: 255
}).start();
}).start();
cc.tween(this.content1).to(.2, {
opacity: 0
}).call(function() {
if (n[1]) {
var t = o.rogueState ? 0 : h.SkillKnackModel.getSkillQuality(o.skillData.skillid);
if (0 == t) a = n[1].split(","); else {
var i = h.SkillKnackModel.getQualitySkill(e, t);
a = [];
if (i) {
for (var r = i.skill_quality_LvUP_des.split(","), p = 0; p < r.length; p++) if ("0" !== r[p] && "" !== r[p]) {
var l = c.getText(h.SkillKnackModel.getAttriName(p)), u = h.SkillKnackModel.checkAttriNumber(r[p]) ? c.getText(r[p]) : r[p];
a.push(l + u);
}
} else a = n[1].split(",");
}
for (p = 0; p < o.content1Arr.length; p++) if (p < a.length / 2) {
s = a[2 * p].replace(/^\s*/, "");
o.content1Arr[p].getChildByName("Label1").getComponent(cc.Label).string = s;
o.content1Arr[p].getChildByName("Label1").active = !0;
if (2 * p + 1 < a.length) {
s = a[2 * p + 1].replace(/^\s*/, "");
o.content1Arr[p].getChildByName("Label2").getComponent(cc.Label).string = s;
o.content1Arr[p].getChildByName("Label2").active = !0;
} else o.content1Arr[p].getChildByName("Label2").active = !1;
o.content1Arr[p].active = !0;
} else o.content1Arr[p].active = !1;
if (o.content1Arr.length <= a.length / 2) for (p = o.content1Arr.length; p < Math.round(a.length / 2); p++) {
var d = cc.instantiate(o.itemTemplate1);
s = a[2 * p].replace(/^\s*/, "");
d.getChildByName("Label1").getComponent(cc.Label).string = s;
d.getChildByName("Label1").active = !0;
if (2 * p + 1 < a.length) {
s = a[2 * p + 1].replace(/^\s*/, "");
d.getChildByName("Label2").getComponent(cc.Label).string = s;
d.getChildByName("Label2").active = !0;
}
d.active = !0;
o.content1.addChild(d);
o.content1Arr.push(d);
}
} else for (p = 0; p < o.content1Arr.length; p++) o.content1Arr[p].active = !1;
cc.tween(o.content1).to(.2, {
opacity: 255
}).start();
}).start();
};
n([ M(cc.Label) ], e.prototype, "nameTxt", void 0);
n([ M(cc.Node) ], e.prototype, "bgNode", void 0);
n([ M(cc.Node) ], e.prototype, "picNode", void 0);
n([ M(cc.Node) ], e.prototype, "itemTemplate1", void 0);
n([ M(cc.Node) ], e.prototype, "uniqueNode", void 0);
n([ M(cc.Label) ], e.prototype, "desLabel", void 0);
n([ M(cc.Label) ], e.prototype, "learnLabel", void 0);
n([ M(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ M(cc.Node) ], e.prototype, "content", void 0);
n([ M(cc.Node) ], e.prototype, "content1", void 0);
n([ M(cc.Node) ], e.prototype, "knackBtn", void 0);
n([ M(cc.Node) ], e.prototype, "getTipBtn", void 0);
n([ M(cc.Node) ], e.prototype, "schoolIcon", void 0);
n([ M({
type: cc.SpriteFrame
}) ], e.prototype, "schoolIconFrames", void 0);
return n([ _ ], e);
}(l.UIComponent);
o.ShowSkillUI1 = C;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../model3/SkillKnackModel": "SkillKnackModel",
"../../model3/SkinModel": "SkinModel",
"../../utils3/RogueUtils": "RogueUtils"
} ],
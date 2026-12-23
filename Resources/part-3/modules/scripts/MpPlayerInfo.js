MpPlayerInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7dd42PchutOkLNSGVakP6Gk", "MpPlayerInfo");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MpPlayerInfo = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../gameconfigs/LangMgr"), l = t("../../mgrs/BundleMgr"), c = cc._decorator, p = c.ccclass, h = c.property, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.titleLabel = null;
e.healthLabel = null;
e.nlLabel = null;
e.effectLabel = null;
e.figureContainer = null;
e.content = null;
e.itemNode = null;
e.playerInfo = null;
e.npcFrame = null;
return e;
}
e.prototype.onLoad = function() {
this.itemNode = this.content.getChildByName("ItemNode");
this.itemNode.removeFromParent(!1);
};
e.prototype.setStatus = function(t, e, o, i, n, r, l) {
var c = l.se;
e = Math.floor(e);
o = Math.floor(o);
n = Math.floor(n);
var p = Math.floor(o / i * 100);
this.healthLabel.string += ":" + e + "/" + o + "(" + p + "%)";
this.nlLabel.string += ":" + n + "/" + r;
c.sort(function(t, e) {
return t.length > e.length ? -1 : t.length < e.length ? 1 : 0;
});
for (var h = "", u = {
2657: "#FFEC17",
2658: "#FF8417",
2659: "#E01919",
2696: "#FFEC17",
2697: "#FF8417",
2698: "#E01919"
}, f = [], d = [], g = 0; g < c.length; g++) (I = c[g])[1] > 0 && (1 == (E = a.getItem(I[0], "buff")).Type ? d.push(I) : f.push(I));
for (var m = "#FFFFFF", y = 0; y < f.length; ++y) if ((I = f[y])[1] > 0) {
if (169 == (E = a.getItem(I[0], "buff")).Effect) {
h = s.getText(E.Name);
m = u[I[0]];
continue;
}
var v = "【", _ = "】", S = [ 2364, 2420, 2370, 2424 ], M = "";
(b = (T = cc.instantiate(this.itemNode)).getChildByName("item").getComponent(cc.Label)).node.color = cc.color().fromHEX("#24FF00");
if (270 == E.Effect || 247 == E.Effect) {
I[3] ? M += v + s.getText(E.Name) + Math.floor(I[3]) + _ : M += v + s.getText(E.Name) + _;
b.string = M;
this.content.addChild(T);
continue;
}
if (9999 == E.round) M += v + s.getText(E.Name) + _; else if (99999 == E.round) M += v + s.getText(E.Name) + (E.diejia ? "*" + I[1] : "") + _; else if (S.indexOf(I[0]) >= 0) M += v + s.getText(E.Name) + _; else {
S = [ 2376, 2363 ];
89 == E.Effect || S.indexOf(I[0]) >= 0 ? M += v + s.getText(E.Name) + (E.diejia ? "*" + I[1] : "") + _ : M += v + s.getText(E.Name) + I[2] + _ + (E.diejia ? "*" + I[1] : "");
}
b.string = M;
this.content.addChild(T);
}
for (y = 0; y < d.length; ++y) {
var I;
if ((I = d[y])[1] > 0) {
var E, T, b;
if (169 == (E = a.getItem(I[0], "buff")).Effect) {
h = s.getText(E.Name);
m = u[I[0]];
continue;
}
v = "【", _ = "】", M = "";
(b = (T = cc.instantiate(this.itemNode)).getChildByName("item").getComponent(cc.Label)).node.color = cc.color().fromHEX("#FF0000");
S = [ 2364, 2420, 2370, 2424 ];
if (270 == E.Effect || 247 == E.Effect) {
I[3] ? M += v + s.getText(E.Name) + Math.floor(I[3]) + _ : M += v + s.getText(E.Name) + _;
b.string = M;
this.content.addChild(T);
continue;
}
if (9999 == E.round) M += v + s.getText(E.Name) + _; else if (99999 == E.round) M += v + s.getText(E.Name) + (E.diejia ? "*" + I[1] : "") + _; else if (S.indexOf(I[0]) >= 0) M += v + s.getText(E.Name) + _; else {
S = [ 2376, 2363 ];
89 == E.Effect || S.indexOf(I[0]) >= 0 ? M += v + s.getText(E.Name) + (E.diejia ? "*" + I[1] : "") + _ : M += v + s.getText(E.Name) + I[2] + _ + (E.diejia ? "*" + I[1] : "");
}
b.string = M;
this.content.addChild(T);
}
}
l.emo && l.emo > 0 && (t += " [" + h + l.emo + "]");
this.nameLabel.string = t;
this.nameLabel.node.getComponent(cc.LabelOutline).color = cc.color().fromHEX(m);
};
e.prototype.setPlayer = function(t) {
this.playerInfo = t;
if (t) {
var e = this;
l.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
n.setScale(.6, .6);
n.setPosition(-100, -80);
e.figureContainer.addChild(n);
n.addComponent("CheckOtherDressUI").setDressData(t);
});
}
};
e.prototype.setNpcFigure = function(t, e) {
var o = this, i = "";
if (e) {
var n = a.getItem(t, "Friend");
t = n.content;
i = "ui/FriendNpc/" + n.content;
l.default.common.load(i, cc.SpriteFrame, function(t, e) {
e.addRef();
if (cc.isValid(o.node, !0)) {
o.npcFrame = e;
var i = new cc.Node();
i.addComponent(cc.Sprite).spriteFrame = e;
o.figureContainer.addChild(i);
} else e.decRef();
});
} else {
var r = a.getItem(t, "npc");
if (r && r.speciallook) {
this.titleLabel.string = "";
var c = r.speciallook.split("|");
if (c.length >= 1) for (var p = 0; p < c.length; p++) {
var h = c[p].split(",");
if (h && h.length > 1) if (1 == h[0]) {
this.nameLabel.fontSize = Number(h[1]);
this.nameLabel.lineHeight = Number(h[1]) + 5;
} else if (2 == h[0]) this.nameLabel.node.color = cc.color().fromHEX(h[1]); else if (3 == h[0]) {
this.titleLabel.string = "【" + s.getText(h[1]) + "】";
this.titleLabel.node.color = cc.color().fromHEX(h[2]);
}
}
}
i = "npcs/" + r.ModelID;
l.default.colorBd.load(i, cc.SpriteFrame, function(t, e) {
e.addRef();
if (cc.isValid(o.node, !0)) {
o.npcFrame = e;
var i = new cc.Node();
i.addComponent(cc.Sprite).spriteFrame = e;
o.figureContainer.addChild(i);
} else e.decRef();
});
}
};
e.prototype.onDestroy = function() {
this.npcFrame && this.npcFrame.decRef();
this.itemNode.destroy();
};
r([ h(cc.Label) ], e.prototype, "nameLabel", void 0);
r([ h(cc.Label) ], e.prototype, "titleLabel", void 0);
r([ h(cc.Label) ], e.prototype, "healthLabel", void 0);
r([ h(cc.Label) ], e.prototype, "nlLabel", void 0);
r([ h(cc.Label) ], e.prototype, "effectLabel", void 0);
r([ h(cc.Node) ], e.prototype, "figureContainer", void 0);
r([ h(cc.Node) ], e.prototype, "content", void 0);
return r([ p ], e);
}(cc.Component);
o.MpPlayerInfo = u;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BundleMgr": "BundleMgr"
} ],
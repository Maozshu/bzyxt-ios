NewGFRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a5a7amNc3VFUpiCbb681zVa", "NewGFRender");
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
}, r = this && this.__generator || function(t, e) {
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
o.NewGFRender = void 0;
var a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/mgrs/LayerMgr"), u = t("../../../scripts/models/GrowthModel"), g = t("../activeSystem/CheckItem"), f = t("../../../scripts/mgrs/LoginMgr"), m = cc._decorator, v = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.data = null;
e.tag = -1;
e.content = null;
e.moreIcon = null;
e.btnBg = null;
e.btn = null;
e.btnLabel = null;
e.icons = [];
e.rewards = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
cc.assetManager.getBundle("store").get("precious", cc.SpriteAtlas);
this.content = this.getPathByNode("view/content");
this.moreIcon = this.getPathByNode("more");
this.btnBg = this.getPathByNode("btnBg");
this.btn = this.getPathByNode("btnBg/btn");
this.addButtonListen(this.btn, this, this.onGetEvt);
this.btnLabel = this.getPathByNode("btnBg/title").getComponent(cc.Label);
this.node.show = this.show.bind(this);
this.node.on("scrolling", this.onScrollingEvent, this);
};
e.prototype.onScrollingEvent = function() {
var t = this.content.parent;
this.moreIcon.active = this.content.width > t.width && t.width - this.content.x < this.content.width;
};
e.prototype.setSelectBtn = function() {
var t = this.data[1], e = l.getSkillLvData(t);
if (1 == this.data[0] && u.GrowthModel.payStates[u.GrowthModel.curIndex]) {
this.btn.active = !0;
this.btn.getComponent(cc.Button).interactable = !0;
this.btnLabel.string = c.getText("593");
} else if (2 == this.data[0]) {
this.btn.active = !0;
this.btn.getComponent(cc.Button).interactable = !1;
this.btnLabel.string = c.getText("791");
} else {
this.btn.active = !1;
this.btnLabel.string = c.getText(e.SkillEvaluate) + "\nLv" + t.toString();
}
};
e.prototype.show = function(t, e, o) {
var i = this, s = this.node.getComponent(cc.ScrollView);
s.stopAutoScroll();
s.scrollToLeft();
this.data = t;
this.tag = e;
this.setSelectBtn();
this.content.destroyAllChildren();
this.icons = [];
this.rewards = [];
for (var n = 0; n < 4 && t[3 + n].length > 0; n++) this.rewards.push(t[3 + n]);
for (n = 0; n < this.icons.length; n++) n < this.rewards.length ? this.changeCellData(this.icons[n], n, !1) : this.icons[n].active = !1;
this.icons.length < this.rewards.length ? this.doLoadCells(o, this.icons.length).then(function() {
i.moreIcon.active = i.content.width > i.content.parent.width;
}) : this.moreIcon.active = this.content.width > this.content.parent.width;
};
e.prototype.doLoadCells = function(t, e) {
var o = this;
return new Promise(function(i) {
var s = o.loadCells(t, e), n = function() {
for (var t = Date.now(), e = s.next(); ;e = s.next()) {
if (null == e || e.done) {
cc.log("Load over.");
i();
return;
}
if (Date.now() - t > 2) {
o.scheduleOnce(function() {
n();
});
return;
}
}
};
n();
});
};
e.prototype.loadCells = function(t, e) {
return r(this, function(o) {
switch (o.label) {
case 0:
return e < this.rewards.length ? [ 4, this.loadCell(t, e) ] : [ 3, 3 ];

case 1:
o.sent();
o.label = 2;

case 2:
e++;
return [ 3, 0 ];

case 3:
return [ 2 ];
}
});
};
e.prototype.loadCell = function(t, e) {
if (this.node && cc.isValid(this.node)) {
var o = cc.instantiate(t);
this.changeCellData(o, e, !0);
this.icons.push(o);
o.y = 0;
this.content.addChild(o);
}
};
e.prototype.changeCellData = function(t, e) {
var o = l.getItem(this.rewards[e][0], "item"), i = cc.assetManager.getBundle("store");
this.setSpriteFrameName(t.getChildByName("Icon"), "precious", "precious" + this.rewards[e][0], null, i);
t.getChildByName("Name").getComponent(cc.Label).string = c.getText(o.Name);
t.getChildByName("Amount").getComponent(cc.Label).string = String(this.rewards[e][1]);
if (f.LoginMgr.checkMiniGame()) {
t.getChildByName("Name").getComponent(cc.LabelOutline).width = 0;
t.getChildByName("Amount").getComponent(cc.LabelOutline).width = 0;
}
this.addButtonListen(t, this, this.onSelected, e);
t.active = !0;
};
e.prototype.onSelected = function(t) {
var e = t.node.tag1, o = this.rewards[e][0], i = l.getItem(o, "item"), s = this;
i && p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, o) {
var n = cc.instantiate(o);
n.getComponent(g.CheckItem).showDetail(i, s.icons[e].getChildByName("Icon").getComponent(cc.Sprite).spriteFrame);
h.PopUpMgr.addPopUp(n, d.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.checkGet = function(t) {
if (this.data[7] == t) {
this.data[0] = 2;
this.setSelectBtn();
}
};
e.prototype.onGetEvt = function() {
1 == this.data[0] && u.GrowthModel.payStates[u.GrowthModel.curIndex] && (0 == u.GrowthModel.curIndex ? u.GrowthModel.reqGrowReward(this.data[7]) : u.GrowthModel.reqBigGrowReward(this.data[7]));
};
return n([ v ], e);
}(a.UIComponent));
o.NewGFRender = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/GrowthModel": void 0,
"../activeSystem/CheckItem": "CheckItem"
} ],
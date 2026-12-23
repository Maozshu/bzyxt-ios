MarryPlayAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "83478TxAmBC6qIjYY1/xPDz", "MarryPlayAction");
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
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MarryPlayAction = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/models/MarryModel"), h = t("../../../scripts/mgrs/GSceneMgr"), d = cc._decorator, u = d.ccclass, g = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.bg1 = null;
e.bg2 = null;
e.des = null;
e.inforole = null;
e.masterSpr = null;
e.resKeyAy = [];
e.currentIndex = 0;
e.callBack = null;
e.playText = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("Bg");
this.addButtonListen(e, this, this.clickEvent);
};
e.prototype.start = function() {
this.resKeyAy = this.setMarryBgAy();
this.setSpriteFrame(this.bg1, "ui/marry/" + this.resKeyAy[this.currentIndex]);
this.startPlay();
};
e.prototype.startPlay = function() {
var t = this;
this.bg1.opacity = 255;
cc.tween(this.bg1).delay(2).to(1, {
opacity: 0
}).call(function() {
t.clickEvent1();
}).start();
this.bg2.opacity = 255;
cc.tween(this.bg2).delay(2).to(1, {
opacity: 0
}).start();
};
e.prototype.setCallBack = function(t) {
this.callBack = t;
};
e.prototype.clickEvent1 = function() {
if (12 == this.currentIndex) {
if (!this.playText) {
this.bg1.active = !1;
this.bg2.active = !1;
this.AddBubbleWord();
this.playText = !0;
return;
}
if (0 != this.inforole.node.position.y) return;
}
this.currentIndex += 1;
this.inforole.node.active = !1;
if (this.currentIndex < this.resKeyAy.length) {
var t = this;
this.setSpriteFrame(this.bg1, "ui/marry/" + this.resKeyAy[this.currentIndex], !0, function() {
t.addEndWordUI();
t.setCurrentShowPic();
t.startPlay();
});
} else {
l.PopUpMgr.removePopUp(this.node);
p.MarryModel.reqStartWedding();
var e = this.getHouseMapId();
h.GSceneMgr.go2Scene(e);
}
};
e.prototype.clickEvent = function() {
if (12 == this.currentIndex) {
if (!this.playText) {
this.bg1.active = !1;
this.bg2.active = !1;
this.AddBubbleWord();
this.playText = !0;
return;
}
if (0 != this.inforole.node.position.y) return;
this.clickEvent1();
}
};
e.prototype.getHouseMapId = function() {
var t = p.MarryModel.houseMap, e = 1004;
for (var o in t) if (1 == t[o]) {
e = o + t[o];
break;
}
if (1004 == e) for (var i in t) if (2 == t[i]) {
e = i + t[i];
break;
}
if (1004 == e) for (var s in t) if (3 == t[s]) {
e = s + t[s];
break;
}
return e;
};
e.prototype.addEndWordUI = function() {
if (13 == this.currentIndex) {
this.des.node.active = !0;
this.des.string = c.getText(2076);
} else this.des.node.active = !1;
};
e.prototype.AddBubbleWord = function() {
this.inforole.node.active = !0;
this.inforole.string = c.getText("2075");
this.inforole.node.setPosition(cc.v3(this.inforole.node.position.x, -1280, 0));
this.schedule(this.updateWord, .6);
};
e.prototype.setCurrentShowPic = function() {
var t = this.currentIndex + 1, e = a.RoleBaseInfo.sexId;
if (5 == t || 6 == t || 7 == t || 9 == t || 12 == t) {
this.bg2.active = !0;
this.masterSpr.active = !1;
var o = "marry" + t.toString() + "_" + e.toString();
this.setSpriteFrame(this.bg2, "ui/marry/" + o);
} else if (11 == t) {
this.bg2.active = !0;
this.masterSpr.active = !0;
var i = "marry" + t.toString() + "_" + e.toString();
this.setSpriteFrame(this.bg2, "ui/marry/" + i);
this.setColorSpriteFrame(this.masterSpr, "npcs/" + this.getMasterPng());
} else {
this.bg2.active = !1;
this.masterSpr.active = !1;
}
};
e.prototype.getMasterPng = function() {
return [ 1016, 1084, 1049, 1165, 1135, 1149, 1100, 1068, 1120, 1047 ][a.RoleBaseInfo.school].toString();
};
e.prototype.setMarryBgAy = function() {
var t = [], e = a.RoleBaseInfo.sexId;
t.push("marry1");
t.push("marry2");
t.push("marry3");
t.push(e > 0 ? "marry4_1" : "marry4_0");
t.push("marry5");
t.push("marry6");
t.push("marry7");
t.push("marry8");
t.push("marry9");
t.push("marry10");
t.push("marry11");
t.push("marry12");
t.push("marry13");
t.push(e > 0 ? "marry14_1" : "marry14_0");
return t;
};
e.prototype.updateWord = function() {
if (this.inforole.node.position.y >= 0) {
this.inforole.node.position.y = 0;
this.unschedule(this.updateWord);
} else this.inforole.node.position.y + 35 > 0 ? this.inforole.node.setPosition(cc.v3(this.inforole.node.position.x, 0, 0)) : this.inforole.node.setPosition(cc.v3(this.inforole.node.position.x, this.inforole.node.position.y + 35, 0));
};
n([ g(cc.Sprite) ], e.prototype, "bg", void 0);
n([ g(cc.Node) ], e.prototype, "bg1", void 0);
n([ g(cc.Node) ], e.prototype, "bg2", void 0);
n([ g(cc.Label) ], e.prototype, "des", void 0);
n([ g(cc.Label) ], e.prototype, "inforole", void 0);
n([ g(cc.Node) ], e.prototype, "masterSpr", void 0);
return n([ u ], e);
}(r.UIComponent);
o.MarryPlayAction = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],
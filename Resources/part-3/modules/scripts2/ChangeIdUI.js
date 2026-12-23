ChangeIdUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bca84BAvSBFcaJdavO2UM4N", "ChangeIdUI");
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
o.ChangeIdUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/mgrs/BundleMgr"), p = t("../../../../scripts/mgrs/TimeMgr"), h = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../../scripts/gameconfigs/CFMgr"), g = t("../../../../scripts/mgrs/LayerMgr"), f = t("../../../../scripts/mgrs/SoundMgr"), m = t("../../../../scripts/models/ChangeBirthModel"), v = cc._decorator, y = v.ccclass, I = v.property, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.page_0 = null;
e.page_1 = null;
e.btnTitle = null;
e.context_0 = null;
e.batLabel = null;
e.nextBtn = null;
e.quitBtn = null;
e.bar = null;
e.redImage = null;
e.anim = null;
e.title = null;
e.worldIndex = 0;
e.loadFinish = !0;
e.timeIdAy = [];
e.index = 0;
e.txtArr = [];
e.titleArr = [];
e.aTxtArr = [];
e.isRed = !1;
e.prefabName = "Login/ChangeIdUI";
return e;
}
e.prototype.start = function() {
this.isRed = !1;
this.txtArr = [ 7211, 7213, 0, 7221, 7223 ];
this.titleArr = [ 7212, 13, 0, 7222, 7224 ];
this.aTxtArr = [ 7213, 7215, 7217, 7219 ];
this.title.active = !0;
this.context_0.node.active = !1;
this.btnTitle.string = c.getText(7212);
this.quitBtn.active = !1;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.EvName.RESET_ROLE, this.onResetRole, this);
r.MessageCenter.on(h.EvName.QUIT_CHANGE_BIRTH, this.onQuitChangeBirth, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.EvName.RESET_ROLE, this.onResetRole, this);
r.MessageCenter.off(h.EvName.QUIT_CHANGE_BIRTH, this.onQuitChangeBirth, this);
};
e.prototype.onQuitChangeBirth = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onResetRole = function() {
this.page_0.active = !0;
this.page_1.active = !1;
this.nextBtn.active = !1;
this.quitBtn.active = !1;
this.worldIndex = 0;
this.loadFinish = !1;
this.typeEffect(this.context_0, c.getText(7226), 100);
this.node.on(cc.Node.EventType.TOUCH_END, this.endEnding, this);
};
e.prototype.endEnding = function() {
var t = this;
if (this.loadFinish) {
if (this.anim.node.active) return;
this.page_0.active = !1;
this.anim.node.active = !0;
this.anim.setAnimation(1, "chuangjiao", !1);
f.SoundMgr.playEffect("turnoff");
this.anim.setCompleteListener(function() {
a.PopUpMgr.removePopUp(t.node);
});
} else {
this.loadFinish = !0;
for (var e = 0; e < this.timeIdAy.length; e++) clearTimeout(this.timeIdAy[e]);
this.context_0.string = c.getText(7226);
}
};
e.prototype.onBtnClick = function(t, e) {
var o = Number(e);
if (0 == o) {
this.index++;
this.title.active = !1;
this.context_0.node.active = !0;
this.page_0.active = 2 != this.index;
this.page_1.active = 2 == this.index;
this.quitBtn.active = 4 == this.index;
this.nextBtn.active = 5 != this.index;
switch (this.index) {
case 2:
this.index--;
break;

case 5:
this.loadFinish = !1;
this.node.on(cc.Node.EventType.TOUCH_END, this.endLoading, this);
this.nextBtn.active = !1;
this.typeEffect(this.context_0, c.getText(7225), 100);
break;

default:
this.context_0.string = c.getText(this.txtArr[this.index]);
this.btnTitle.string = c.getText(this.titleArr[this.index]);
}
} else {
this.page_0.active = !0;
this.page_1.active = !1;
if (1 == this.index && 5 == o) {
this.index++;
this.onBtnClick(null, "0");
} else this.context_0.string = c.getText(this.aTxtArr[o - 1]);
}
};
e.prototype.endLoading = function() {
if (this.loadFinish) {
var t = m.ChangeBirthModel.checkJumpTo(0, 1);
l.default.prefabs.load("Login/" + t, cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
"SelectAppearanceUI" == t && (i.getComponent("SelectAppearanceUI").type = 1);
a.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer, 0);
});
this.page_0.active = !1;
this.page_1.active = !1;
this.bar.node.active = !1;
this.node.off(cc.Node.EventType.TOUCH_END, this.endLoading, this);
} else {
this.loadFinish = !0;
for (var e = 0; e < this.timeIdAy.length; e++) clearTimeout(this.timeIdAy[e]);
this.context_0.string = c.getText(7225);
}
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.typeEffect = function(t, e, o) {
t.string = "";
for (var i = e.split(""), s = i.length, n = this, r = 0; r < s; r++) {
var a = setTimeout(function() {
t.string = t.string + i[n.worldIndex++];
n.worldIndex > s - 1 && (n.loadFinish = !0);
}, o * r);
n.timeIdAy.push(a);
}
};
e.prototype.update = function() {
var t = 864e5 * u.getConstByID(269) - (p.TimeMgr.getSTimestamp() - this.data);
t < 0 && (t = 0);
var e = Math.floor(t / 864e5), o = Math.floor((t - 864e5 * e) / 36e5), i = Math.floor((t - 864e5 * e - 36e5 * o) / 6e4), s = Math.floor((t - 864e5 * e - 36e5 * o - 6e4 * i) / 1e3), n = e + c.getText(3784);
n += (o >= 10 ? o : "0" + o) + ":";
n += (i >= 10 ? i : "0" + i) + ":";
n += s >= 10 ? s : "0" + s;
this.batLabel.string = n;
var r = t / (864e5 * u.getConstByID(269));
this.bar.progress = r;
r < .5 && !this.isRed && (this.bar.barSprite.spriteFrame = this.redImage);
};
n([ I(cc.Node) ], e.prototype, "page_0", void 0);
n([ I(cc.Node) ], e.prototype, "page_1", void 0);
n([ I(cc.Label) ], e.prototype, "btnTitle", void 0);
n([ I(cc.Label) ], e.prototype, "context_0", void 0);
n([ I(cc.Label) ], e.prototype, "batLabel", void 0);
n([ I(cc.Node) ], e.prototype, "nextBtn", void 0);
n([ I(cc.Node) ], e.prototype, "quitBtn", void 0);
n([ I(cc.ProgressBar) ], e.prototype, "bar", void 0);
n([ I(cc.SpriteFrame) ], e.prototype, "redImage", void 0);
n([ I(sp.Skeleton) ], e.prototype, "anim", void 0);
n([ I(cc.Node) ], e.prototype, "title", void 0);
return n([ y ], e);
}(d.UIComponent);
o.ChangeIdUI = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/ChangeBirthModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],
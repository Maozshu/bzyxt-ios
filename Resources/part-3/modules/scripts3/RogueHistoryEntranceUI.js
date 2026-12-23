RogueHistoryEntranceUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8ee00D+1S5H/Igdkivd2c42", "RogueHistoryEntranceUI");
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
o.RogueHistoryEntranceUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../model3/RogueModel"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../mgrs3/RogueMgr"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/entrance/RogueHistoryEntranceUI";
e.title = null;
e.trunk = null;
e.difficulty = null;
e.btnContinue = null;
e.btnRestart = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.trunk = this.getPathByNode("bg/trunk").getComponent(cc.Label);
this.difficulty = this.getPathByNode("bg/difficulty").getComponent(cc.Label);
this.addButtonListen(this.btnContinue, this, this.onClickContinue);
this.addButtonListen(this.btnRestart, this, this.onClickRestart);
this.title.string = p.getText(h.RogueMgr.isTeachDifficulty() ? 6003815 : 6001904);
var e = p.getText("6001905"), o = l.getItem(c.RogueModel.difficulty, "rogue_level");
if (c.RogueModel.pointId > 0) {
var i = l.getItem(c.RogueModel.pointId, "rogue_point");
e = (e = e.replace(/\[1\]/, i.floor.toString())).replace(/\[2\]/, i.num.toString());
} else {
var s = l.getItem(o.prepare, "map");
e = p.getText(s.Name);
}
this.trunk.string = e;
this.difficulty.string = p.getText(6001906).replace(/\[1\]/g, p.getText(o.chapter));
};
e.prototype.onClickRestart = function() {
var t = this;
u.default.show(p.getText(6003769), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
if (0 == e) {
c.RogueModel.leaveNet();
r.PopUpMgr.removePopUp(t.node);
}
});
};
e.prototype.onClickContinue = function() {
c.RogueModel.historyEnter();
r.PopUpMgr.removePopUp(this.node);
};
n([ m(cc.Node) ], e.prototype, "btnContinue", void 0);
n([ m(cc.Node) ], e.prototype, "btnRestart", void 0);
return n([ g ], e);
}(a.UIComponent);
o.RogueHistoryEntranceUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../mgrs3/RogueMgr": "RogueMgr",
"../../../model3/RogueModel": "RogueModel"
} ],
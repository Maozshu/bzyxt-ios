RogueInvestTreasureUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "357f0stSqJDBppVZ3IhjG7R", "RogueInvestTreasureUI");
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
o.RogueInvestTreasureUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../mgrs3/RogueMgr"), d = t("../../../../scripts/gui/uicomponents/UISuperLayout"), g = t("../../../model3/vos/RogueRoleInfo"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/cast/RogueInvestTreasureUI";
e.btnClose = null;
e.content = null;
e.num = null;
e.btnConfirm = null;
e.ids = [];
e.total = 0;
e.selectArr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.num = this.getPathByNode("bg/num").getComponent(cc.Label);
this.addButtonListen(this.btnClose, this, this.onClickClose);
this.addButtonListen(this.btnConfirm, this, this.onClickConfirm);
this.setIds();
this.content.getComponent(d.default).total(this.ids.length);
this.setNum();
};
e.prototype.setIds = function() {
var t = this;
Object.keys(g.RogueRoleInfo.precious).forEach(function(e) {
var o = parseInt(e), i = a.getItem(o, "rogue_item");
u.RogueMgr.investTreasureArr.includes(o) || 0 == i.value || t.ids.push(o);
});
};
e.prototype.setNum = function() {
this.num.string = c.getText(6003443).replace(/\[1\]/g, this.total.toString());
};
e.prototype.refreshItemEvent = function(t, e) {
var o = parseInt(this.ids[e]);
t.active = !0;
var i = a.getItem(o, "rogue_item");
t.getChildByName("name").getComponent(cc.Label).string = c.getText(i.name);
this.addButtonListen(t.getChildByName("name"), this, this.onClickItemName, o);
t.getChildByName("num").getComponent(cc.Label).string = i.value.toString();
t.getChildByName("toggle").getComponent(cc.Toggle).isChecked = this.selectArr.includes(o);
t.getChildByName("toggle").getComponent(cc.Toggle).checkEvents[0].customEventData = o.toString();
};
e.prototype.onClickItemName = function(t) {
var e = a.getItem(t.node.tag1, "rogue_item");
m.default.show(c.getText(e.description));
};
e.prototype.onToggle = function(t, e) {
var o = parseInt(e), i = a.getItem(o, "rogue_item");
if (t.isChecked) {
this.selectArr.push(o);
this.total += i.value;
} else {
this.selectArr.splice(this.selectArr.indexOf(o), 1);
this.total -= i.value;
}
this.setNum();
};
e.prototype.onClickConfirm = function() {
u.RogueMgr.investTreasureNum += this.total;
u.RogueMgr.investTreasureArr = u.RogueMgr.investTreasureArr.concat(this.selectArr);
l.MessageCenter.dispatch(h.EvName.ROGUE_INVEST);
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickClose = function() {
p.PopUpMgr.removePopUp(this.node);
};
n([ v(cc.Node) ], e.prototype, "btnClose", void 0);
n([ v(cc.Node) ], e.prototype, "content", void 0);
n([ v(cc.Node) ], e.prototype, "btnConfirm", void 0);
return n([ y ], e);
}(r.UIComponent);
o.RogueInvestTreasureUI = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../mgrs3/RogueMgr": "RogueMgr",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],
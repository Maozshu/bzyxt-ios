ShibeiExchangeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "42a76tkKK5JPKsNzvKt7Q4G", "ShibeiExchangeUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/CopyTeamModel"), l = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/gameconfigs/CFMgr"), u = t("../../model3/CopyModelEx"), d = t("../../../scripts/core/events/MessageCenter"), g = t("../../utils3/EvName3"), m = t("../../../scripts/models/vos/RoleBaseInfo"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcID = 0;
e.exId = 0;
e.itemId = 0;
e.prefabName = "fuben/shibei";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("bg/confirmButton"), o = this.getPathByNode("bg/backButton");
this.addButtonListen(e, this, this.onClickExchange);
this.addButtonListen(o, this, this.onClickClose);
var i = this.getPathByNode("bg/reset");
if (p.CopyTeamModel.getIsOrCaption()) {
i.active = !0;
this.addButtonListen(i, this, this.onClickLeader);
} else i.active = !1;
};
e.prototype.start = function() {
var t = h.getItem(this.npcID, "npc");
this.getPathByNode("bg/title").getComponent(cc.Label).string = l.getText(t.NpcName);
this.getPathByNode("bg/des").getComponent(cc.RichText).string = l.getText(t.Description);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName3.FUBEN_EXCHANGE_SUCCESS, this.onExchangeSuccess, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName3.FUBEN_EXCHANGE_SUCCESS, this.onExchangeSuccess, this);
};
e.prototype.onExchangeSuccess = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.setData = function(t) {
this.npcID = t.npcId;
this.exId = t.exchangeId;
this.itemId = t.itemId;
};
e.prototype.onClickLeader = function() {
a.default.show1({
msg: l.getText(6015542),
btns: [ {
flag: 0,
name: l.getText(634)
}, {
flag: 1,
name: l.getText(333)
} ],
onClick: function(t) {
0 == t && u.CopyModelEx.reqFubenExReset();
}
});
};
e.prototype.onClickExchange = function() {
var t = this;
if (u.CopyModelEx.getExNum(this.exId) <= 0) a.default.show(l.getText(6015541)); else if (m.RoleBaseInfo.existEffectItem(75)) a.default.show(l.getText(6015541)); else {
var e = h.getItem(this.itemId, "item");
a.default.show1({
msg: l.getText(6015544).replace(/\[1\]/, l.getText(e.Name)),
btns: [ {
flag: 0,
name: l.getText(634)
}, {
flag: 1,
name: l.getText(333)
} ],
onClick: function(e) {
0 == e && u.CopyModelEx.reqFubenExchange(t.exId);
}
});
}
};
e.prototype.onClickClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
return n([ y ], e);
}(c.UIComponent));
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../model3/CopyModelEx": "CopyModelEx",
"../../utils3/EvName3": "EvName3"
} ],
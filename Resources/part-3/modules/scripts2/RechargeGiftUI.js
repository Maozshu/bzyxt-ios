RechargeGiftUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ebeb611E+VMupWQdRwsvwhG", "RechargeGiftUI");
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
o.RechargeGiftUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/mgrs/TimeMgr"), l = t("../../../scripts/models/InventoryDB"), p = t("../../../scripts/models/StoreModel"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/dailygift";
e.info = null;
e.countdown = null;
e.title = null;
e.endtime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("Bg/title");
this.info = this.getPathByNode("Bg/info");
this.countdown = this.getPathByNode("Bg/countdown");
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("Bg/Sprite/button" + (e + 1));
this.addButtonListen(o, this, this.onClick, e);
}
};
e.prototype.start = function() {
this.endtime = this.data.time;
this.info.getComponent(cc.Label).string = r.getText(r.getText(this.data.des));
this.countdown.getComponent(cc.Label).string = r.getText(4183) + "00:00:00";
};
e.prototype.onClick = function(t) {
0 == t.node.tag1 && p.StoreModel.buyItem(this.data.ID, this.data.nameID, this.data.getGold, this.data.money);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.update = function() {
var t = c.TimeMgr.getSTimestamp();
if (this.endtime >= t) {
var e = (this.endtime - t) / 1e3;
this.countdown.getComponent(cc.Label).string = e > 0 ? r.getText(4183) + l.InventoryDB.getDayDurationTime(e) : r.getText(4183) + "00:00:00";
}
};
return n([ d ], e);
}(h.UIComponent);
o.RechargeGiftUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/StoreModel": void 0
} ],
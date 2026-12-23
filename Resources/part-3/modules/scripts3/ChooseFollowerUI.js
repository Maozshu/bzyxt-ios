ChooseFollowerUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "29a7dGEKIJN5b4Pdj0x1WA7", "ChooseFollowerUI");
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
o.ChooseFollowerUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/utils/EvName"), h = t("../../model3/DelegateModel"), u = t("./FollowerItem"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "delegateBundle",
prefab: "prefabs/ChooseFollowerUI"
};
e.itemTemplate = null;
e.content = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate = this.getPathByNode("box/item");
this.content = this.getPathByNode("scrollview/view/content");
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.CALL_HELPER_EVENT, this.onCallHelper, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.CALL_HELPER_EVENT, this.onCallHelper, this);
};
e.prototype.onCallHelper = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.start = function() {
var t = this.data.callData;
for (var e in t) {
var o = c.getItem(e, "helper");
if (o.price <= 0 || h.DelegateModel.checkBought(o.id)) {
var i = cc.instantiate(this.itemTemplate), s = i.addComponent(u.FollowerItem);
this.content.addChild(i);
s.setData(o, t[e]);
}
}
var n = this.content.parent.parent, r = n.getComponent(cc.Widget);
r.updateAlignment();
this.content.getComponent(cc.Layout).updateLayout();
if (this.content.width < n.width) {
r.enabled = !1;
n.width = this.content.width + 1;
}
};
return n([ g ], e);
}(p.UIComponent));
o.ChooseFollowerUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/DelegateModel": "DelegateModel",
"./FollowerItem": "FollowerItem"
} ],
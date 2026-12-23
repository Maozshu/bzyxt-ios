SowingRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cf313+IODpGtYZ8B6AFU9U/", "SowingRender");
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
o.SowingRender = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/HomePlantModel"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn1 = null;
e.bg = null;
e.nameLabel = null;
e.amountLabel = null;
e.markLabel = null;
e.tag1 = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tag1 = 0;
this.btn1 = this.getPathByNode("button_c_1");
this.btn1.active = !1;
this.addButtonListen(this.btn1, this, this.onClick);
this.bg = this.getPathByNode("button_b_2");
this.bg.active = !1;
this.addButtonListen(this.node, this, this.onSelectEvent);
this.nameLabel = this.getPathByNode("name");
this.amountLabel = this.getPathByNode("amount");
this.markLabel = this.getPathByNode("markLabel");
};
e.prototype.start = function() {
var t = a.getItem(this.data.itemId, "item");
this.nameLabel.getComponent(cc.Label).string = c.getText(t.Name);
this.amountLabel.getComponent(cc.Label).string = this.data.num;
var e = h.HomePlantModel.recentSs;
this.markLabel.active = e.includes(this.data.itemId);
};
e.prototype.onClick = function() {
r.MessageCenter.dispatch(l.EvName.PLANT_SOWING_EVENT, this.data.itemId);
};
e.prototype.onSelectEvent = function() {
r.MessageCenter.dispatch(l.EvName.SOWING_SELECT_ITEM_EVENT, {
tag: this.tag1,
itemId: this.data.itemId
});
};
e.prototype.setData = function(t) {
this.data = t.datas;
this.tag1 = t.tag;
};
e.prototype.selectItem = function(t) {
this.bg.active = t;
this.btn1.active = t;
};
return n([ d ], e);
}(p.UIComponent);
o.SowingRender = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
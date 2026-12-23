FilterUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "608d4b6GJtMUZ0RggK6PmjM", "FilterUI");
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
o.FilterUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/HomePlantModel"), p = t("../../../scripts/utils/EvName"), l = t("../../model3/DelegateModel"), h = t("./FilterNode"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "cultivationUI/FilterUI";
e.cropBtn = null;
e.itemNode = null;
e.content = null;
e.closeBtn = null;
e.cropArr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.cropBtn = this.getPathByNode("bg/cropBtn");
this.addButtonListen(this.cropBtn, this, this.onCropBtn);
this.closeBtn = this.getPathByNode("closeBtn");
this.addButtonListen(this.closeBtn, this, this.onCloseBtn);
this.content = this.getPathByNode("bg/scrollowView/view/content");
this.itemNode = this.getPathByNode("bg/scrollowView/view/item");
this.cropArr = l.DelegateModel.matureArr;
this.cropArr || (this.cropArr = []);
this.sortCropArr();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.CHANGE_SEED_CROP, this.changeSeedCrop, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.CHANGE_SEED_CROP, this.changeSeedCrop, this);
};
e.prototype.start = function() {
this.itemNode.removeFromParent();
for (var t = !1, e = 4; e < 8; e++) {
var o = cc.instantiate(this.itemNode);
this.content.addChild(o);
t = this.cropArr.indexOf(e) > -1;
o.addComponent(h.FitlerNode).setData(e, t);
}
};
e.prototype.sortCropArr = function() {
for (var t = this.cropArr, e = [], o = 0; o < t.length; o++) -1 == e.indexOf(t[o]) && e.push(t[o]);
e.length > 0 && (this.cropArr = e);
};
e.prototype.changeSeedCrop = function(t, e) {
var o = e.state, i = e.id;
if (o) this.cropArr.push(i); else {
var s = this.cropArr.indexOf(i);
s > -1 && this.cropArr.splice(s, 1);
}
};
e.prototype.onCloseBtn = function() {
r.MessageCenter.dispatch(p.EvName.REMOVE_PLANT_FITLER_UI);
};
e.prototype.onCropBtn = function() {
this.cropArr && this.cropArr.length > 0 && c.HomePlantModel.reqObtainAllCrop(this.cropArr);
};
return n([ d ], e);
}(a.UIComponent));
o.FilterUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/DelegateModel": "DelegateModel",
"./FilterNode": "FilterNode"
} ],
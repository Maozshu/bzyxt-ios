JigsawSubmitUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "23e5f+ftk9HkJDmCgwCoX3J", "JigsawSubmitUI");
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
o.JigsawSubmitUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/models/InventoryModel"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../model3/JigsawModel"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/jigsaw/JigsawSubmitUI";
e.des = null;
e.content = null;
e.item = null;
e.numLabel = null;
e.btnCancel = null;
e.btnSubmit = null;
e.index = 1;
e.arr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.des = this.getPathByNode("bg/scrollview/view/content/des").getComponent(cc.RichText);
this.numLabel = this.getPathByNode("bg/num").getComponent(cc.Label);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.addButtonListen(this.btnSubmit, this, this.onClickSubmit);
this.cf = p.getItem(this.data, "anniversary_jigsaw_task");
this.loadItems();
this.refreshNumLabel();
};
e.prototype.refreshNumLabel = function() {
var t = this.arr[this.index].split(","), e = a.getText(6010841);
e = e.replace(/\[1\]/g, t[1].toString());
this.numLabel.string = e;
};
e.prototype.onClickSubmit = function() {
var t = this.arr[this.index].split(",");
if (h.RoleBaseInfo.getItemNum(t[0]) < t[1]) u.default.show(a.getText(7863)); else {
var e = {};
e[t[0].toString()] = parseInt(t[1]);
d.JigsawModel.submitItem(this.data, e);
c.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onToggle = function(t, e) {
if (t.isChecked) {
this.index = parseInt(e);
var o = this.arr[this.index].split(","), i = p.getItem(o[0], "item");
this.des.string = a.getText(i.Description) + l.InventoryModel.getCycleNotRemainDes(i);
this.refreshNumLabel();
}
};
e.prototype.loadItems = function() {
var t = p.getItem(this.data, "anniversary_jigsaw_task");
this.arr = t.num.split("|");
for (var e = 1; e < this.arr.length; e++) {
var o = cc.instantiate(this.item);
o.getComponent(cc.Toggle).checkEvents[0].customEventData = e.toString();
var i = this.arr[e].split(","), s = p.getItem(i[0], "item");
o.getChildByName("name").getComponent(cc.Label).string = a.getText(s.Name);
o.getChildByName("num").getComponent(cc.Label).string = h.RoleBaseInfo.getItemNum(i[0]).toString();
this.content.addChild(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.onClickCancel = function() {
c.PopUpMgr.removePopUp(this.node);
};
n([ f(cc.Node) ], e.prototype, "content", void 0);
n([ f(cc.Node) ], e.prototype, "item", void 0);
n([ f(cc.Node) ], e.prototype, "btnCancel", void 0);
n([ f(cc.Node) ], e.prototype, "btnSubmit", void 0);
return n([ m ], e);
}(r.UIComponent);
o.JigsawSubmitUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/JigsawModel": "JigsawModel"
} ],
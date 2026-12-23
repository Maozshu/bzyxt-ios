BaguaChooseUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7cef8pDZy5EipI57hUnZNuh", "BaguaChooseUI");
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
o.BaguaChooseUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../model3/BaguaModel"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/bagua/BaguaChooseUI";
e.des = null;
e.content = null;
e.item = null;
e.btnChoose = null;
e.btnCancel = null;
e.index = 0;
e.itemInfos = [];
e.showItemInfos = [];
e.selectIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.des = this.getPathByNode("bg/des").getComponent(cc.Label);
this.content = this.getPathByNode("bg/scrollview/view/content");
this.item = this.getPathByNode("bg/scrollview/view/content/item");
this.item.removeFromParent(!1);
this.btnChoose = this.getPathByNode("bg/btnChoose");
this.btnCancel = this.getPathByNode("bg/btnCancel");
this.addButtonListen(this.btnChoose, this, this.onClickChoose);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.index = this.data;
for (var e = a.getItem(u.BaguaModel.id, "eightdiagrams").item.split("|"), o = 0; o < e.length; o++) {
var i = e[o].split(","), s = parseInt(i[0]), n = [ s, parseInt(i[1]) ];
this.itemInfos.push(n);
p.RoleBaseInfo.getItemNum(s) > 0 && this.showItemInfos.push(n);
}
this.loadItems();
this.showItemInfos.length > 0 && this.refresh();
};
e.prototype.onClickChoose = function() {
var t = this.showItemInfos[this.selectIndex][0], e = this.itemInfos[this.index][0], o = this.itemInfos[this.index][1];
if (t == e && p.RoleBaseInfo.getItemNum(t) < o) h.default.show(c.getText(6013622)); else {
u.BaguaModel.active(this.index, t, this.showItemInfos[this.selectIndex][1]);
l.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onClickCancel = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.loadItems = function() {
for (var t = 0; t < this.showItemInfos.length; t++) {
var e = this.showItemInfos[t][0], o = cc.instantiate(this.item);
o.getChildByName("selectBg").active = !1;
var i = a.getItem(e, "item");
o.getChildByName("name").getComponent(cc.Label).string = c.getText(i.Name);
o.getChildByName("num").getComponent(cc.Label).string = p.RoleBaseInfo.getItemNum(e).toString();
this.addButtonListen(o, this, this.onClickItem, t);
this.content.addChild(o);
}
};
e.prototype.refresh = function() {
var t = this.showItemInfos[this.selectIndex][0], e = a.getItem(t, "item");
this.des.string = c.getText(e.Description);
for (var o = 0; o < this.content.children.length; o++) this.content.children[o].getChildByName("selectBg").active = o == this.selectIndex;
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1;
if (e != this.selectIndex) {
this.selectIndex = e;
this.refresh();
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
return n([ g ], e);
}(r.UIComponent));
o.BaguaChooseUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/BaguaModel": "BaguaModel"
} ],
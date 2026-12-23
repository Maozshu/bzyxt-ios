MakeUpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cdf18SS+HNDoKFpynnjACLN", "MakeUpUI");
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
o.MakeUpUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/models/MakeUpModel"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/gui/uicomponents/Alert"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/MakeUpUI";
e.mirrorSp = null;
e.sv = null;
e.container = null;
e.makeupBtn = null;
e.billTxt = null;
e.huadianToggle = null;
e.mingshunToggle = null;
e.yuanshanToggle = null;
e.yanzhiToggle = null;
e.roleSp = null;
e.tipBtn = null;
e.roleNode = null;
e.dressJs = null;
e.MakeupItem = null;
e.dataInfo = {};
e.makeupType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.mirrorSp = this.getPathByNode("Bg_1/spriteMirror");
this.sv = this.getPathByNode("Bg_2/ScrollView").getComponent(cc.ScrollView);
this.container = this.getPathByNode("Bg_2/ScrollView/view/content");
this.makeupBtn = this.getPathByNode("Bg_2/clearBtn");
this.billTxt = this.getPathByNode("Bg_2/goodsList").getComponent(cc.Label);
this.huadianToggle = this.getPathByNode("Bg_2/leftMenu/toggleContainer/toggle1");
this.mingshunToggle = this.getPathByNode("Bg_2/leftMenu/toggleContainer/toggle2");
this.yuanshanToggle = this.getPathByNode("Bg_2/leftMenu/toggleContainer/toggle3");
this.yanzhiToggle = this.getPathByNode("Bg_2/leftMenu/toggleContainer/toggle4");
this.roleSp = this.getPathByNode("Bg_1/roleSpr");
this.tipBtn = this.getPathByNode("Bg_1/sprite");
this.MakeupItem = this.getPathByNode("MakeupItem");
this.addButtonListen(this.huadianToggle, this, this.showHuadianList);
this.addButtonListen(this.mingshunToggle, this, this.showMingshunList);
this.addButtonListen(this.yuanshanToggle, this, this.showYuanshanList);
this.addButtonListen(this.yanzhiToggle, this, this.showYanzhiList);
this.addButtonListen(this.makeupBtn, this, this.onClickStartMakeup);
this.addButtonListen(this.tipBtn, this, this.onTipCallBack);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
e.prototype.start = function() {
var t = this;
c.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(e, o) {
t.roleNode = cc.instantiate(o);
t.dressJs = t.roleNode.addComponent("RoleDressUI");
t.dressJs.setDressData({}, 0, 0);
t.roleSp.addChild(t.roleNode);
});
l.MakeUpModel.clearMakeUp();
this.dataInfo = {
1: [],
2: [],
3: [],
4: []
};
var e = r.getTable("titivate");
for (var o in e) parseInt(e[o].class) <= 4 && this.dataInfo[parseInt(e[o].class)].push(e[o]);
this.showHuadianList({});
};
e.prototype.onTipCallBack = function() {
d.default.show(a.getText(966));
};
e.prototype.onClickStartMakeup = function() {
l.MakeUpModel.reqMakeUp();
};
e.prototype.showHuadianList = function() {
this.showTypeScrollListUI(1);
};
e.prototype.showMingshunList = function() {
this.showTypeScrollListUI(2);
};
e.prototype.showYuanshanList = function() {
this.showTypeScrollListUI(3);
};
e.prototype.showYanzhiList = function() {
this.showTypeScrollListUI(4);
};
e.prototype.showTypeScrollListUI = function(t) {
var e = this;
this.makeupType = t;
this.container.removeAllChildren();
this.getListData(t).forEach(function(o) {
var i = cc.instantiate(e.MakeupItem);
i.active = !0;
var s = i.addComponent("MakeUpCellRender");
e.container.addChild(i);
s.setData(o, function(o) {
if (e.makeupType == t) {
e.getListData(t).forEach(function(t) {
t.id == o.id ? t.on = !0 : t.on = !1;
});
console.log(JSON.stringify(o));
e.onListItemSelect(o, t);
}
});
});
this.sv.scrollToTop();
};
e.prototype.getListData = function(t) {
var e = [], o = l.MakeUpModel.getMakeId(), i = l.MakeUpModel.getRoleMakeInfo(), s = {
id: 0,
on: !1
};
o.hasOwnProperty(t) && 0 == o[t] ? s.on = !0 : !o.hasOwnProperty(t) && i.hasOwnProperty(t) && 0 == i[t] && (s.on = !0);
e.push(s);
return e.concat(this.checkTypeDatas(t));
};
e.prototype.checkTypeDatas = function(t) {
l.MakeUpModel.getMakeId();
for (var e = [], o = this.dataInfo[t], i = 0; i < o.length; i++) {
var s = o[i].id;
this.checkSpecialTypeState(s, t) ? o[i].on = !0 : o[i].on = !1;
e.push(o[i]);
}
return e;
};
e.prototype.checkSpecialTypeState = function(t, e) {
var o = l.MakeUpModel.getMakeId(), i = l.MakeUpModel.getRoleMakeInfo(), s = !1;
(o.hasOwnProperty(e) && t == o[e] || !o.hasOwnProperty(e) && t == i[e]) && (s = !0);
return s;
};
e.prototype.onListItemSelect = function(t, e) {
t.on = !0;
l.MakeUpModel.setMakeId(e, t.id);
this.showCostItem();
this.dressJs.setMakeUp(parseInt(e), t.id);
};
e.prototype.showCostItem = function() {
var t = l.MakeUpModel.getMakeId(), e = l.MakeUpModel.getRoleMakeInfo(), o = {};
for (var i in t) if (t[i] > 0 && e[i] != t[i]) {
var s = r.getTable("titivate")[t[i]];
o.hasOwnProperty(s.deduction[0]) ? o[s.deduction[0]] += parseInt(s.deduction[1]) : o[s.deduction[0]] = parseInt(s.deduction[1]);
}
var n = "";
for (var c in o) {
var h = r.getItem(c, "item");
h && (n = n + a.getText(h.Name) + "   " + o[c] + "/" + p.RoleBaseInfo.getItemNum(+c) + "\n");
}
this.billTxt.string = n;
};
return n([ u ], e);
}(h.UIComponent);
o.MakeUpUI = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/MakeUpModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],
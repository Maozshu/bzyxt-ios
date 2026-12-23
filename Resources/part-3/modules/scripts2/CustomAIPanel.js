CustomAIPanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b569bS2LUlFjYSztiVkCW2y", "CustomAIPanel");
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
o.CustomAIPanel = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/models/CustomAIModel"), u = t("./MenuNode"), g = t("../../../scripts/models/UserModel"), f = t("../../../scripts/mgrs/BundleMgr"), m = t("../../../scripts/core/ui/mgrs/PopUpMgr"), v = t("../../../scripts/mgrs/LayerMgr"), y = cc._decorator, I = y.ccclass, b = y.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.listView = null;
e.item = null;
e.selectListNode = null;
e.optionTog = null;
e.btnOption = null;
e.flags = {
chatPkAiStatus: !1,
rankStatus: !1,
singleStatus: !1
};
e.dataArr = [];
e.maxNumItems = 50;
e.conditionTree = null;
e.actionTree = null;
e.listAllItem = [];
e.lastSelectedIndex = -1;
e.curSelectNode = null;
e.curSelectIndex = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.addButtonListen(this.btnOption, this, this.onClickOption);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.start = function() {
this.listView.removeAllChildren();
this.genTree();
this.genActionTree();
d.CustomAIModel.getCustomAI();
};
e.prototype.onTipCallBack = function() {
l.default.show(r.getText(5065));
};
e.prototype.onClickOption = function() {
var t = this.optionTog.isChecked ? 0 : 1;
d.CustomAIModel.setOption(t);
};
e.prototype.onSelectTagCallBack = function() {
var t = this;
f.default.prefabs.load("chats/AIBattleSettingSave", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
m.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer, 1, !0);
i.getComponent("SaveAIPanel").setData(t.flags);
});
};
e.prototype.onSetAICallBack = function() {
var t = this.listView.children.length;
if (this.listAllItem[t - 1].getComponent("SingleAIItem").filled() && t < this.maxNumItems) {
var e = cc.instantiate(this.item);
e.active = !0;
this.listView.addChild(e);
e.getComponent("SingleAIItem").setData(this.conditionTree, this.actionTree, this.listView.children.length);
this.listAllItem.push(e);
}
};
e.prototype.onRemoveAICallBack = function(t, e) {
this.listAllItem[e].destroy();
this.listAllItem.splice(e, 1);
for (var o = 0; o < this.listAllItem.length; ++o) this.listAllItem[o].getComponent("SingleAIItem").setIndex(o + 1);
this.curSelectNode = null;
this.curSelectIndex = -1;
};
e.prototype.onGetAiCallBack = function(t, e) {
"string" == typeof e.aiSetData && (e.aiSetData = []);
var o = g.UserModel.entity;
if (e.aiSetData && e.aiSetData.length && o.spell93Data.length) for (var i = o.getCurrentUltimateSkills(), s = 0; s < e.aiSetData.length; s++) {
var n = e.aiSetData[s];
if (n && n.a) {
var r = n.a;
1 == r[0] && i.indexOf(r[1]) < 0 && (2555 == r[1] ? r[1] = o.spell93Data[0] : 2566 == r[1] && (r[1] = o.spell93Data[0]));
}
}
this.setData(e.aiSetData);
this.flags.chatPkAiStatus = e.chatPkAiStatus;
this.flags.rankStatus = e.rankStatus;
this.flags.singleStatus = e.singleStatus;
this.optionTog.isChecked = 1 == e.option;
};
e.prototype.genActionTree = function() {
var t = new u.MenuNode();
this.actionTree = t;
var e = g.UserModel.entity, o = e.ultimateSkills;
if (e.attackSkillEquipped != e.fistSkillEquipped) for (var i = e.fistUltimateSkills, s = 0; s < i.length; s++) o.indexOf(i[s]) < 0 && o.push(i[s]);
var n = [ 1993, 1986, 1988, 1921, 1922, 1923, 2082, 2124, 2165, 2177 ];
if (o.length > 0) {
var c = new u.MenuNode();
c.id = 1;
c.text = r.getText(11);
t.addSubNode(c);
for (var l = 0; l < o.length; ++l) if (!(n.indexOf(o[l]) >= 0)) {
var p = new u.MenuNode();
p.id = o[l];
var h = a.getItem(p.id, "skill");
p.text = r.getText(h.Name);
c.addSubNode(p);
}
}
var d = new u.MenuNode();
d.id = 2;
d.text = r.getText(5);
t.addSubNode(d);
for (var f = 0; f < 11; ++f) {
var m = new u.MenuNode();
m.id = f;
m.text = r.getText(5059).replace(/\[1\]/, f);
d.addSubNode(m);
}
if ((h = a.getItem(e.fistSkillEquipped, "skill")).Cost > 0) {
(b = new u.MenuNode()).id = 3;
b.text = r.getText(7081);
t.addSubNode(b);
} else {
h = a.getItem(e.attackSkillEquipped, "skill");
for (var v = 1; v < 11; v++) {
var y = h["ID" + v];
if (y) {
var I = a.getItem(y, "feat");
if (I && 8 == I.Special) {
var b;
(b = new u.MenuNode()).id = 3;
b.text = r.getText(7081);
t.addSubNode(b);
break;
}
}
}
}
};
e.prototype.setData = function(t) {
this.dataArr = t;
this.listAllItem = [];
for (var e = 0; e < t.length; ++e) {
var o = t[e];
if (o.a && o.c) {
var i = cc.instantiate(this.item);
i.active = !0;
this.listView.addChild(i);
i.getComponent("SingleAIItem").setData(this.conditionTree, this.actionTree, e + 1, o);
this.listAllItem.push(i);
}
}
if (this.dataArr.length < this.maxNumItems) {
var s = cc.instantiate(this.item);
s.active = !0;
this.listView.addChild(s);
s.getComponent("SingleAIItem").setData(this.conditionTree, this.actionTree, (this.dataArr.length ? this.dataArr.length : 0) + 1);
this.listAllItem.push(s);
}
};
e.prototype.genTree = function() {
var t = new u.MenuNode();
this.conditionTree = t;
var e = new u.MenuNode();
e.id = 0;
e.text = r.getText(5047);
var o = new u.MenuNode();
o.id = 1;
o.text = r.getText(5048);
t.addSubNode(e);
t.addSubNode(o);
this.genSubTree(e);
this.genSubTree(o);
};
e.prototype.genSubTree = function(t) {
for (var e = a.getTable("aiset"), o = 1; o <= 6; ++o) {
var i, s = new u.MenuNode();
s.id = o;
switch (o) {
case 1:
i = 5050;
break;

case 2:
i = 5051;
break;

case 3:
i = 5052;
break;

case 4:
i = 5053;
break;

case 5:
i = 5054;
break;

default:
i = 5055;
}
if (1 != t.id || 4 != o) {
s.text = r.getText(i);
t.addSubNode(s);
var n = e[o];
if ("0" != n.details) {
var c = n.details.split("|");
if (3 == o) {
var l = 0 == t.id ? 2 : 1, p = d.CustomAIModel.extractStatusEfs(l), h = [];
p.forEach(function(t) {
h.push(t);
});
h.sort(function(t, e) {
return t < e ? -1 : t > e ? 1 : 0;
});
if (h.length <= 0) {
t.removeSubNode(s);
continue;
}
for (var g = 0; g < h.length; ++g) {
var f = h[g], m = new u.MenuNode();
m.id = f;
var v = a.getItem(f, "buff");
if (0 != v.Name) {
m.text = r.getText(v.Name);
s.addSubNode(m);
for (var y = 0; y < c.length; ++y) {
var I = c[y].split(",");
(b = new u.MenuNode()).id = y;
switch (parseInt(I[0])) {
case 1:
C = ">";
break;

case 2:
C = "<";
break;

case 3:
C = "≥";
break;

default:
C = "≤";
}
b.text = r.getText(i) + C + I[1] + r.getText(3054);
m.addSubNode(b);
}
}
}
} else for (g = 0; g < c.length; ++g) {
var b, C;
I = c[g].split(",");
(b = new u.MenuNode()).id = g;
switch (parseInt(I[0])) {
case 1:
C = ">";
break;

case 2:
C = "<";
break;

case 3:
C = "≥";
break;

default:
C = "≤";
}
b.text = r.getText(i) + C + I[1] + (4 == o ? "" : "%");
s.addSubNode(b);
}
}
}
}
};
e.prototype.onStartAICallBack = function(t, e) {
if (0 == parseInt(e.tag)) this.selectListNode.active = !1; else {
this.resetSelectAiEvent();
this.selectListNode.active = !0;
this.selectListNode.getComponent("OptionPanel").setData(e.actionTree, e.fun);
}
};
e.prototype.onSaveAICallBack = function(t, e) {
for (var o = e, i = {}, s = [], n = this.listAllItem, r = 0; r < n.length; ++r) {
var a = n[r];
a.getComponent("SingleAIItem").filled() && s.push({
c: a.getComponent("SingleAIItem").conditionSelections,
a: a.getComponent("SingleAIItem").actionSelections
});
}
i.aiSetData = s;
i.chatPkAiStatus = o.chatPkAiStatus ? 1 : 0;
i.rankStatus = o.rankStatus ? 1 : 0;
i.singleStatus = o.singleStatus ? 1 : 0;
d.CustomAIModel.saveCustomAI(i);
};
e.prototype.onSelectAICallBack = function(t, e) {
if (this.selectListNode.active) this.listAllItem[e - 1].getComponent("SingleAIItem").setSelected(!1); else if (this.curSelectIndex != e) {
this.curSelectNode && this.curSelectNode.getComponent("SingleAIItem").setSelected(!1);
this.curSelectNode = this.listAllItem[e - 1];
this.curSelectIndex = e;
} else {
this.curSelectIndex = -1;
this.curSelectNode = null;
}
};
e.prototype.resetSelectAiEvent = function() {
this.curSelectNode && this.curSelectNode.getComponent("SingleAIItem").setSelected(!1);
this.curSelectIndex = -1;
this.curSelectNode = null;
};
e.prototype.onSetOption = function(t, e) {
this.optionTog.isChecked = 1 == e;
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.AI_SET_COMPLETE, this.onSetAICallBack, this);
p.MessageCenter.on(h.EvName.REMOVE_AI_ITEM, this.onRemoveAICallBack, this);
p.MessageCenter.on(h.EvName.ON_GET_AI_DATA, this.onGetAiCallBack, this);
p.MessageCenter.on(h.EvName.CLICK_AI_SET_DATA, this.onStartAICallBack, this);
p.MessageCenter.on(h.EvName.SAVE_AI_SET_DATA, this.onSaveAICallBack, this);
p.MessageCenter.on(h.EvName.SELECT_AI_DELETE, this.onSelectAICallBack, this);
p.MessageCenter.on(h.EvName.SET_CHAT_PK_OPTION, this.onSetOption, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.AI_SET_COMPLETE, this.onSetAICallBack, this);
p.MessageCenter.off(h.EvName.REMOVE_AI_ITEM, this.onRemoveAICallBack, this);
p.MessageCenter.off(h.EvName.ON_GET_AI_DATA, this.onGetAiCallBack, this);
p.MessageCenter.off(h.EvName.CLICK_AI_SET_DATA, this.onStartAICallBack, this);
p.MessageCenter.off(h.EvName.SAVE_AI_SET_DATA, this.onSaveAICallBack, this);
p.MessageCenter.off(h.EvName.SELECT_AI_DELETE, this.onSelectAICallBack, this);
p.MessageCenter.off(h.EvName.SET_CHAT_PK_OPTION, this.onSetOption, this);
};
n([ b(cc.Node) ], e.prototype, "listView", void 0);
n([ b(cc.Node) ], e.prototype, "item", void 0);
n([ b(cc.Node) ], e.prototype, "selectListNode", void 0);
n([ b(cc.Toggle) ], e.prototype, "optionTog", void 0);
n([ b(cc.Node) ], e.prototype, "btnOption", void 0);
return n([ I ], e);
}(c.UIComponent);
o.CustomAIPanel = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/CustomAIModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0,
"./MenuNode": "MenuNode"
} ],
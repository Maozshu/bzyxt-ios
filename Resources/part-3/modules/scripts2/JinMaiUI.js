JinMaiUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0d5e1nD91hD3bE/7dNFpwOf", "JinMaiUI");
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
o.JinMaiUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/models/JinmaiModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/gui/uicomponents/UIComponent"), f = t("./Meridian"), m = t("./XueWeiNode"), v = t("../../../scripts/mgrs/BundleMgr"), y = t("../../../scripts/mgrs/UIMgr"), I = t("../../../scripts/core/resmgr/ResMgr"), b = t("../../../scripts/mgrs/LoginMgr"), C = t("../../../scripts/models/CopyFightModel"), _ = cc._decorator.ccclass, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "zhenyuanUI/JinMaiUI";
e.backBtn = null;
e.label13 = null;
e.btn3 = null;
e.btn4 = null;
e.btn5 = null;
e.btn6 = null;
e.toggles = [];
e.normol = null;
e.moni = null;
e.label11 = null;
e.label12 = null;
e.clearBtn = null;
e.closeBtn = null;
e.label10 = null;
e.label2 = null;
e.label9 = null;
e.label16 = null;
e.jinMais = [];
e.selectedBtn = null;
e._mode = -1;
e.simCost = 0;
e.selectedMeridian = 1;
e.selectedAcupoint = 0;
e.maiNodes = {};
e.maiNodeTrees = {};
e.meridianDic = {};
e.simAcp2Lv = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
v.default.commonRes.preload("ui/zhenyuan/blackline", cc.SpriteFrame);
v.default.commonRes.preload("ui/zhenyuan/blackline", cc.SpriteFrame);
this.backBtn = this.getPathByNode("UINode1/bacbutton");
this.addButtonListen(this.backBtn, this, this.onClick);
this.btn3 = this.getPathByNode("UINode/button3");
this.addButtonListen(this.btn3, this, this.onClick);
this.btn4 = this.getPathByNode("UINode1/normol/button4");
this.addButtonListen(this.btn4, this, this.onClick);
this.btn5 = this.getPathByNode("UINode1/normol/button5");
this.addButtonListen(this.btn5, this, this.onClick);
this.btn6 = this.getPathByNode("UINode1/normol/button6");
this.addButtonListen(this.btn6, this, this.onClick);
this.label13 = this.getPathByNode("UINode1/normol/label13");
this.normol = this.getPathByNode("UINode1/normol");
this.moni = this.getPathByNode("UINode1/moni");
this.clearBtn = this.getPathByNode("UINode1/moni/clearbutton");
this.addButtonListen(this.clearBtn, this, this.onClick);
this.closeBtn = this.getPathByNode("UINode1/moni/closebutton");
this.addButtonListen(this.closeBtn, this, this.onClick);
this.label11 = this.getPathByNode("UINode1/moni/label11");
this.label12 = this.getPathByNode("UINode/label12");
this.label10 = this.getPathByNode("UINode/label10");
this.label2 = this.getPathByNode("UINode/label2");
this.label9 = this.getPathByNode("UINode/label9");
this.label16 = this.getPathByNode("UINode/txtbg/label16");
if (b.LoginMgr.checkMiniGame() || b.LoginMgr.checkMiniH5()) {
this.closeBtn.getComponent(cc.Widget).top = -16;
this.clearBtn.getComponent(cc.Widget).top = -16;
this.btn4.getComponent(cc.Widget).top = -16;
this.btn5.getComponent(cc.Widget).top = -16;
this.btn6.getComponent(cc.Widget).top = 0;
}
this.meridianDic = {};
this.meridianDic[1] = new f.Meridian(1);
this.meridianDic[2] = new f.Meridian(2);
this.meridianDic[3] = new f.Meridian(3);
this.meridianDic[4] = new f.Meridian(4);
this.simAcp2Lv = {};
for (var e in this.meridianDic) this.meridianDic[e].acupoint2Lv = this.simAcp2Lv;
this.label13.getComponent(cc.Label).string = a.getText(1310) + ":" + h.RoleBaseInfo.zhenyuan;
var o = r.getTable("meridians");
for (var i in o) {
var s = o[i], n = this.getPathByNode("UINode/ToggleGroup/Toggle" + i);
this.addButtonListen(n, this, this.onToggle, i);
this.toggles.push(n);
n.getChildByName("label").getComponent(cc.Label).string = a.getText(s.name);
var c = this.getPathByNode("UINode/L" + i);
this.maiNodes[i] = [];
this.maiNodeTrees[i] = [];
for (var l = 1; l < 3; l++) this.maiNodes[i].push(this.getPathByNode("UINode/L" + i + "/mai" + l));
for (var p = 1; ;p++) {
var d = "acupoint" + p;
if (!s.hasOwnProperty(d)) break;
for (var u = s[d], g = 1; g <= u.length; g++) {
var y = this.getPathByNode("UINode/L" + i + "/mai1/toggle" + p + g);
1 == parseInt(i) ? this.addButtonListen(y, this, this.onToggleRenMai, u[g - 1]) : 2 == parseInt(i) ? this.addButtonListen(y, this, this.onToggleDuMai, u[g - 1]) : 3 == parseInt(i) ? this.addButtonListen(y, this, this.onToggleChongMai, u[g - 1]) : 4 == parseInt(i) && this.addButtonListen(y, this, this.onToggleDaiMai, u[g - 1]);
var I = new m.XueWeiNode();
I.setToggle(y);
I.setLabel(y.getChildByName("Label"));
I.setLabelString("", !1);
I.setPs(y.getChildByName("particlesystem"));
I.setBackground(y.getChildByName("Background"), "inactpt");
I.setCheckmark(y.getChildByName("checkmark"), "inactpt");
I.setNameId(u[g - 1]);
if (p < 6) {
var C = s["acupoint" + (p + 1)].length + 1;
this.setTreeNode(I, "L" + i + "/mai2/blackline", p + "" + g, C);
}
I.setFlag(g - 1);
I.setTag(u[g - 1]);
this.maiNodeTrees[i].push(I);
}
}
c.active = !1;
this.jinMais.push(c);
}
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(d.EvName.UPDATE_ACPT_INFO, this.updataAcptInfoEvent, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(d.EvName.UPDATE_ACPT_INFO, this.updataAcptInfoEvent, this);
};
e.prototype.start = function() {
var t = this;
I.ResMgr.framingLoad(1, function() {
t.setMode(0);
}, 100);
var e = r.getItem(this.selectedMeridian, "meridians");
this.selectAcuBtn(e.acupoint1[0]);
};
e.prototype.synStart = function(t) {
y.uiMgr.networkUI && y.uiMgr.showNetworkUI();
return this.delay(.1).then(function() {
t && t();
});
};
e.prototype.updataAcptInfoEvent = function(t, e) {
if (e) {
for (var o = this.maiNodeTrees[this.selectedMeridian], i = o.length, s = 0; s < i; ++s) o[s].getToggle().scale = .7;
var n = r.getItem(this.selectedMeridian, "meridians");
this.selectedAcupoint = n.acupoint1[0];
}
this.updateInfo(this.selectedAcupoint);
this.label13.getComponent(cc.Label).string = a.getText(1310) + ":" + h.RoleBaseInfo.zhenyuan;
this.selectAcuBtn(this.selectedAcupoint);
this.rearrangeMeridianDisplay(this.selectedMeridian);
};
e.prototype.setTreeNode = function(t, e, o, i) {
for (var s = 1; s < i; s++) {
var n = this.getPathByNode("UINode/" + e + o + s);
t.setBlackLines(n);
}
};
e.prototype.onClick = function(t) {
switch (t.node.name) {
case "bacbutton":
l.PopUpMgr.removePopUp(this.node);
break;

case "button3":
this.onUpgradeClick();
break;

case "button4":
this.setMode(1);
break;

case "button5":
var e = a.getText("1322");
99 == C.CopyFightModel.copyType && (e = a.getText(6000628));
u.default.show(e, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(t) {
0 == t && p.JinmaiModel.resetAcupoint();
});
break;

case "button6":
u.default.show(a.getText(2137));
break;

case "clearbutton":
this.simCost = 0;
this.label12.getComponent(cc.Label).string = a.getText(1396) + ":0";
for (var o in this.meridianDic) this.meridianDic[o].reset();
for (var o in this.simAcp2Lv) delete this.simAcp2Lv[o];
var i = r.getItem(this.selectedMeridian, "meridians");
this.selectAcuBtn(i.acupoint1[0]);
this.rearrangeMeridianDisplay(this.selectedMeridian);
break;

case "closebutton":
i = r.getItem(this.selectedMeridian, "meridians");
this.selectAcuBtn(i.acupoint1[0]);
this.setMode(0);
}
};
e.prototype.onToggle = function(t) {
var e = this, o = t.node.tag1;
o != this.selectedMeridian && (4 != parseInt(o) || 99 != C.CopyFightModel.copyType ? I.ResMgr.framingLoad(1, function() {
e.onSelectionChange(o);
}, 10) : u.default.show(a.getText(6000627)));
};
e.prototype.onSelectionChange = function(t) {
this.selectedMeridian = t;
this.selectedBtn && cc.tween(this.selectedBtn.getToggle()).to(.1, {
scale: .7
}).start();
this.selectedBtn = null;
this.selectedAcupoint = 0;
var e = r.getItem(this.selectedMeridian, "meridians");
this.selectAcuBtn(e.acupoint1[0]);
this.rearrangeMeridianDisplay(t);
};
e.prototype.getTreeNode = function(t) {
for (var e = this.maiNodeTrees[this.selectedMeridian], o = 0; o < e.length; o++) {
var i = e[o];
if (t == i.getTag()) return i;
}
return null;
};
e.prototype.showJinMai = function(t) {
for (var e = 0; e < 4; e++) t != e && (this.jinMais[e].active = !1);
return this.jinMais[t].active = !0;
};
e.prototype.hasAcupoint = function(t) {
return 0 == this._mode ? p.JinmaiModel.hasAcupoint(t) : this.simAcp2Lv.hasOwnProperty(t) && this.simAcp2Lv[t] > 0;
};
e.prototype.getAcptLv = function(t) {
return 0 == this._mode ? p.JinmaiModel.getAcptLv(t) : this.simAcp2Lv.hasOwnProperty(t) ? this.simAcp2Lv[t] : 0;
};
e.prototype.getMeridianModel = function(t) {
return 0 == this._mode ? p.JinmaiModel.getMeridianModel(t) : this.meridianDic[t];
};
e.prototype.setMode = function(t) {
if (t != this._mode) {
this.backBtn.active = 0 == t;
this._mode = t;
this.normol.active = !t;
this.moni.active = t;
this.label12.active = t;
this.selectedMeridian > 0 && this.rearrangeMeridianDisplay(this.selectedMeridian);
}
};
e.prototype.updateInfo = function(t) {
if (t) {
var e = r.getItem(t, "acupoint"), o = r.getItem(e.meridians, "meridians"), i = this.getAcptLv(t);
this.label2.getComponent(cc.Label).string = 0 == i ? a.getText(1315) + ":" + a.getText(1316) : a.getText(1315) + ":" + a.getText(e.effect[0] + 1348).replace(/\[1\]/, e.effect[i]);
if (i >= o.maxlevel) {
this.label9.getComponent(cc.Label).string = a.getText(1317) + ":MAX";
this.label10.getComponent(cc.Label).string = a.getText(1318) + ":";
} else {
this.label9.getComponent(cc.Label).string = a.getText(1317) + ":" + a.getText(e.effect[0] + 1348).replace(/\[1\]/, e.effect[i + 1]);
this.label10.getComponent(cc.Label).string = a.getText(1318) + ":" + e.cost[i];
}
}
};
e.prototype.selectAcuBtn = function(t) {
this.selectedAcupoint = t;
this.updateInfo(t);
this.selectedBtn = this.getTreeNode(t);
cc.tween(this.selectedBtn.getToggle()).to(.1, {
scale: 1.1
}).start();
var e = r.getItem(t, "acupoint");
this.label16.getComponent(cc.Label).string = a.getText(e.name);
};
e.prototype.rearrangeMeridianDisplay = function(t) {
this.showJinMai(parseInt(t) - 1);
this.maiNodes[t][0].active = !0;
this.maiNodes[t][1].active = !0;
for (var e = this.getMeridianModel(t), o = e.getActiveAcupt(), i = e.acupointArr, s = e.activeLayer, n = this.maiNodeTrees[t], a = r.getItem(t, "meridians"), c = 1; c < e.numLayers; ++c) for (var l = a["acupoint" + c], p = 0; p < l.length; ++p) for (var h = l[p], d = (S = this.getTreeNode(h)).getBlackLines(), u = d.length, g = 0; g < u; g++) d[g].active = !1;
for (var f = n.length, m = 0, v = 0; v < f; ++v) {
var y = n[v];
y.getToggle().getComponent(cc.Toggle).isChecked = !1;
y.getToggle().scale = .7;
y.getPs(!1);
y.getBackground("inactpt");
y.getCheckmark("inactpt");
var I = parseInt(y.getTag()), b = this.getAcptLv(I);
b > m && (m = b);
y.setLabelString(0 == b ? "" : b, 0 != b);
y.setLv(b);
if (i.indexOf(I) >= 0) if (b >= m) {
y.getBackground("actpt_1");
y.getCheckmark("actpt_1");
y.setIsBlack(!1);
} else {
y.getBackground("actpt_2");
y.getCheckmark("actpt_2");
y.setIsBlack(!0);
}
o.indexOf(I) >= 0 && y.getPs(!0);
}
if (o.length > 0) if (6 == i.length) {
var C = i.indexOf(o[0]);
(M = this.getTreeNode(i[C])).getToggle().getComponent(cc.Toggle).isChecked = !0;
if (this.selectedBtn) {
this.selectedBtn.getToggle().scale = .7;
this.selectedBtn.getToggle().getComponent(cc.Toggle).isChecked = !1;
}
this.selectAcuBtn(i[C]);
} else if (i.indexOf(o[0]) >= 0) {
if ((C = i.indexOf(o[0]) - 1) > -1) {
(M = this.getTreeNode(i[C])).getToggle().getComponent(cc.Toggle).isChecked = !0;
if (M.getIsBlack()) {
M.getBackground("actpt_2");
M.getCheckmark("actpt_2");
} else {
M.getBackground("actpt_1");
M.getCheckmark("actpt_1");
}
}
} else {
var _ = i.length - 1;
if (_ > -1) {
(M = this.getTreeNode(i[_])).getToggle().getComponent(cc.Toggle).isChecked = !0;
if (M.getIsBlack()) {
M.getBackground("actpt_2");
M.getCheckmark("actpt_2");
} else {
M.getBackground("actpt_1");
M.getCheckmark("actpt_1");
}
}
} else {
var M;
(M = n[0]).getToggle().getComponent(cc.Toggle).isChecked = !0;
if (M.getIsBlack()) {
M.getBackground("actpt_2");
M.getCheckmark("actpt_2");
} else {
M.getBackground("actpt_1");
M.getCheckmark("actpt_1");
}
}
f = 0 == s && e.isclosed ? e.acupointArr.length - 1 : s - 1;
for (var B = 0; B < f; ++B) {
var N = e.acupointArr[B], S = this.getTreeNode(N), T = e.acupointArr[B + 1];
S.getIsBlack() ? S.getBlackLine(this.getTreeNode(T).getFlag(), !0, "blackline") : S.getBlackLine(this.getTreeNode(T).getFlag(), !0, "actline");
}
if (e.isclosed) for (var L = f; L < e.numLayers - 1; ++L) {
N = e.acupointArr[L], S = this.getTreeNode(N), T = e.acupointArr[L + 1];
S.getIsBlack() ? S.getBlackLine(this.getTreeNode(T).getFlag(), !0, "blackline") : S.getBlackLine(this.getTreeNode(T).getFlag(), !0, "actline");
} else if (e.acupointArr.length > 0) for (var P = e.acupointArr[s - 1], U = 0; U < o.length; ++U) {
I = o[U];
(S = this.getTreeNode(P)).getIsBlack() ? S.getBlackLine(this.getTreeNode(I).getFlag(), !0, "blackline") : S.getBlackLine(this.getTreeNode(I).getFlag(), !0, "actline");
}
};
e.prototype.onToggleRenMai = function(t) {
var e = t.node.tag1;
this.selectedBtn && (this.selectedBtn.getToggle().scale = .7);
this.selectedBtn = null;
this.selectAcuBtn(e);
};
e.prototype.onToggleDuMai = function(t) {
var e = t.node.tag1;
this.selectedBtn && (this.selectedBtn.getToggle().scale = .7);
this.selectedBtn = null;
this.selectAcuBtn(e);
};
e.prototype.onToggleChongMai = function(t) {
var e = t.node.tag1;
this.selectedBtn && (this.selectedBtn.getToggle().scale = .7);
this.selectedBtn = null;
this.selectAcuBtn(e);
};
e.prototype.onToggleDaiMai = function(t) {
var e = t.node.tag1;
this.selectedBtn && (this.selectedBtn.getToggle().scale = .7);
this.selectedBtn = null;
this.selectAcuBtn(e);
};
e.prototype.onUpgradeClick = function() {
if (this.selectedAcupoint > 0) {
for (var t = r.getItem(this.selectedAcupoint, "acupoint"), e = 0; e < t.mutex.length; ++e) {
var o = t.mutex[e];
if (this.hasAcupoint(o)) {
var i = r.getItem(o, "acupoint"), s = r.getItem(i.meridians, "meridians");
u.default.show(a.getText(1384).replace(/\[1\]/, a.getText(s.name)).replace(/\[2\]/, a.getText(i.name)));
return;
}
}
var n = this.getMeridianModel(this.selectedMeridian);
if (n.getActiveAcupt().indexOf(this.selectedAcupoint) < 0) {
u.default.show(a.getText(1383));
return;
}
if ((c = this.getAcptLv(this.selectedAcupoint)) >= r.getItem(this.selectedMeridian, "meridians").maxlevel) {
u.default.show(a.getText(1386));
return;
}
if (0 == this._mode) {
if (h.RoleBaseInfo.zhenyuan < t.cost[c]) {
u.default.show(a.getText(1385));
return;
}
p.JinmaiModel.reqUpgrdAcupoint(this.selectedAcupoint);
} else {
n.isclosed || n.addAcptID(this.selectedAcupoint);
t = r.getItem(this.selectedAcupoint, "acupoint");
var c = this.getAcptLv(this.selectedAcupoint), l = t.cost[c];
this.simCost += l;
this.label12.getComponent(cc.Label).string = a.getText(1396) + ":" + this.simCost;
this.simAcp2Lv[this.selectedAcupoint] = this.getAcptLv(this.selectedAcupoint) + 1;
this.updateInfo(this.selectedAcupoint);
this.rearrangeMeridianDisplay(this.selectedMeridian);
}
} else u.default.show(a.getText(1383));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.data.callBack && this.data.callBack();
};
return n([ _ ], e);
}(g.UIComponent);
o.JinMaiUI = M;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/mgrs/UIMgr": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/JinmaiModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"./Meridian": "Meridian",
"./XueWeiNode": "XueWeiNode"
} ],